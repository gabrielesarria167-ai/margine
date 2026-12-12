/* Margine landing page: the page's own code. The engine (scrollcraft.js) is
   untouched; this file adds the two things it does not do:
   1. the pixel trail on the ground (the signature move);
   2. the hand frame sequence, drawn on a transparent canvas from the hero
      act's progress (the engine's own sequence device paints an opaque,
      cover-fitted canvas, which would hide the headline and the trail). */
(() => {
  'use strict';
  ScrollCraft.mount(document.body);

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const handheld = matchMedia('(hover: none) and (pointer: coarse)');

  /* ------------------------------------------------ download buttons -- */
  // A phone cannot install either app: grey the buttons out and take them out of the tab order.
  function syncDownloads() {
    document.querySelectorAll('[data-get]').forEach((a) => {
      if (handheld.matches) {
        if (a.hasAttribute('href')) a.dataset.href = a.getAttribute('href');
        a.removeAttribute('href');
        a.setAttribute('aria-disabled', 'true');
      } else {
        if (a.dataset.href) a.setAttribute('href', a.dataset.href);
        a.removeAttribute('aria-disabled');
      }
    });
  }
  syncDownloads();
  handheld.addEventListener('change', syncDownloads);

  /* ----------------------------------------------------- pixel trail -- */
  const TRAIL = { accent: '#2BE37F', ground: '#0B0D0C', cell: 12, fade: 300, radius: 2 };
  const cv = document.getElementById('trail');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d');
    let W = 0, H = 0, cols = 0, rows = 0, life = new Float32Array(0), dpr = 1;
    const active = new Set();
    let running = false, prev = 0, last = null;

    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / TRAIL.cell); rows = Math.ceil(H / TRAIL.cell);
      life = new Float32Array(cols * rows); active.clear();
    };
    size();
    addEventListener('resize', size);

    const light = (x, y) => {
      const r = TRAIL.radius, cx = Math.floor(x / TRAIL.cell), cy = Math.floor(y / TRAIL.cell);
      for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
        const gx = cx + i, gy = cy + j;
        if (gx < 0 || gy < 0 || gx >= cols || gy >= rows) continue;
        const d = Math.hypot(i, j) / (r + 0.5);
        if (d > 1) continue;
        const k = gy * cols + gx, v = 1 - d * 0.55;
        if (v > life[k]) life[k] = v;
        active.add(k);
      }
      if (!running) { running = true; prev = performance.now(); requestAnimationFrame(frame); }
    };
    // Fill the gap between two events so a fast sweep leaves a continuous trail.
    const along = (x, y) => {
      if (last) {
        const n = Math.ceil(Math.hypot(x - last.x, y - last.y) / (TRAIL.cell * 0.5));
        for (let s = 1; s <= n; s++) light(last.x + (x - last.x) * s / n, last.y + (y - last.y) * s / n);
      } else light(x, y);
      last = { x, y };
    };

    addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.pointerType === 'pen') along(e.clientX, e.clientY); }, { passive: true });
    document.addEventListener('mouseleave', () => { last = null; });
    // Touch: the cells light up under the finger.
    addEventListener('touchstart', (e) => { last = null; const t = e.touches[0]; if (t) along(t.clientX, t.clientY); }, { passive: true });
    addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t) along(t.clientX, t.clientY); }, { passive: true });
    addEventListener('touchend', () => { last = null; }, { passive: true });

    function frame(now) {
      const dt = Math.min(now - prev, 64); prev = now;
      ctx.clearRect(0, 0, W, H);
      const c = TRAIL.cell;
      for (const k of active) {
        life[k] -= dt / TRAIL.fade;
        if (life[k] <= 0) { life[k] = 0; active.delete(k); continue; }
        const x = (k % cols) * c, y = Math.floor(k / cols) * c, a = life[k];
        ctx.globalAlpha = a * 0.9; ctx.fillStyle = TRAIL.accent; ctx.fillRect(x, y, c, c);
        // the faint grid line that shows each cell as a pixel
        ctx.globalAlpha = a * 0.55; ctx.fillStyle = TRAIL.ground; ctx.fillRect(x, y, c, 1); ctx.fillRect(x, y, 1, c);
      }
      ctx.globalAlpha = 1;
      if (active.size) requestAnimationFrame(frame); else { running = false; ctx.clearRect(0, 0, W, H); }
    }
  }

  /* ------------------------------------------------- hand sequence -- */
  const hero = document.getElementById('hero');
  const hc = document.getElementById('hand');
  if (hero && hc) {
    const COUNT = 72, RISE_END = 0.72; // the hand settles at 72% of the hero, then holds
    const hctx = hc.getContext('2d');
    const frames = new Array(COUNT);
    const src = (i) => `assets/img/hand/${String(i).padStart(3, '0')}.webp`;
    let drawn = -1, want = reduce ? COUNT - 1 : 0;

    const draw = (i) => {
      const img = frames[i];
      if (!img || !img.complete || !img.naturalWidth) return false;
      hctx.clearRect(0, 0, hc.width, hc.height);
      hctx.drawImage(img, 0, 0, hc.width, hc.height);
      drawn = i; document.body.dataset.hand = String(i);
      return true;
    };
    const load = (i) => {
      if (frames[i]) return frames[i];
      const img = new Image(); img.decoding = 'async'; img.src = src(i);
      img.onload = () => { if (i === want || (drawn < 0 && i === 0)) draw(i); else if (drawn !== want) nearest(); };
      return (frames[i] = img);
    };
    // While frames stream in, show the closest loaded one rather than nothing.
    const nearest = () => {
      for (let d = 0; d < COUNT; d++) for (const i of [want - d, want + d]) {
        const f = frames[i]; if (f && f.complete && f.naturalWidth) { if (i !== drawn) draw(i); return; }
      }
    };

    load(want);
    const rest = () => { for (let i = 0; i < COUNT; i++) load(i); };
    if (reduce) { /* one still: the hand at its peak */ }
    else if (document.readyState === 'complete') rest(); else addEventListener('load', rest);

    if (!reduce) {
      let lastP = -1;
      const tick = () => {
        const p = parseFloat(hero.style.getPropertyValue('--sc-p')) || 0;
        if (p !== lastP) {
          lastP = p;
          want = Math.round(Math.min(1, p / RISE_END) * (COUNT - 1));
          if (want !== drawn && !draw(want)) nearest();
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }

  document.body.dataset.ready = '1';
})();
