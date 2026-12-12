# Margine landing page: brief

Interviewed. Every answer below came from Gabriele across rounds 1 to 8 (the
comparison sheets are in `design-review/`). Where a choice was mine and not
asked, it is marked **Authored**.

Language of the site: Italian only. Currency: euro only.

## The eight topics

### 1. Vibe

> Calm, precise, honest

Aesthetic family: **premium-minimal throughout**.
References: none given.

### 2. The scroll journey

In Gabriele's words:

> i want it to show what the app does and how it works, with pictures of the
> app as demo. it should emphasyze simplicity, easy to read

The order, as chosen:

1. Hero: "Non tutto quello che hai è spendibile.", with the hand.
2. Statement: "Tu registri le spese. Margine separa lo spendibile dal protetto."
3. Four app steps, in the order "See, log, protect, understand":
   1. Spendable money at a glance (dashboard)
   2. Logging an expense
   3. Savings goal and history
   4. The two pie charts (expense density)
4. Close: download, "macOS left, Windows right".

### 3. Energy curve

> Loud hero, calm steps, firm close

### 4. Feeling, stage by stage, and the one moment

The one moment is chosen as the peak: **the hand reaches the top**.

### 5. The thing no other site does

From Gabriele's first message:

> I also want the background to be cursor- edited, so when the cursor passes
> it, the pixels around the cursor will turn green (signifying money), with
> their border slightly present to show the pixel effect (like pixel trail)

Confirmed in round 8 as the signature move ("Yes, the trail is it"), exactly
as it is now: 300 ms fade, no upward drift. Signature ideas A to F were shown
and turned down.

### 6. Distance from premium-minimal

None: premium-minimal throughout.

### 7. One world or distinct scenes

**Authored**, following the round 6 answer "Fade out, fade in": one continuous
near-black ground the whole way down, with scenes handed off by fades. There are
no hard cuts and no change of ground.

### 8. Assets

- `hand_pointing_up.blend` (Blender 5.2, Cycles, procedural skin, HandCamera
  85 mm). Delivered as a **pre-rendered** Cycles frame sequence (round 2).
- The real app. Screenshots come from the actual renderer running on sample
  data, never from div mock-ups.
- `src/renderer/` logo, Archivo variable font (self-hosted woff2).

## Decisions, all rounds

| Area | Decision |
|---|---|
| Ground | Near-black `#0B0D0C` |
| Trail colour | `#2BE37F` vivid |
| Trail cell | 12 px, faint thin line border |
| Trail fade | 300 ms, no drift (an upward drift, F, was tried in motion and declined) |
| Touch | Light under the finger |
| Hand | Pre-rendered Cycles sequence (72 frames, 1080 x 1350), centred, rises and holds |
| Hand light | Emerges from the dark as it rises; ends on the darker, warmer tone Gabriele picked (preview frame 14 of 24: rim full, key 0.2, world 0.32) |
| Hand bottom | Fades into the ground over the bottom 30% |
| Hand framing | Gabriele's edit on the preview: the hero stage is one headline line taller than the screen, so the fingertip stops at the second line and the forearm starts below the fold |
| Hero layout | C: huge headline behind the hand |
| Headline | "Non tutto quello che hai è spendibile." |
| Post-hero statement | "Tu registri le spese. Margine separa lo spendibile dal protetto.", centred (Gabriele's edit on the preview) |
| Peak | The hand reaches the top |
| App pictures | Window frame (A) with the edge fade of B; dark screenshots |
| Step transition | Fade out, fade in |
| Demo label | "Dati di esempio" kept on every step |
| Download buttons | Dark, white border, white text; Apple icon on macOS, Windows icon on Windows; macOS left, Windows right |
| Download placement | Pinned header, top right, compact ("macOS" / "Windows"), and the closing section |
| Header | Logo plus compact buttons, pinned on every section |
| Windows button | Live (a Windows build will be published before launch) |
| Phone hero | Headline in 3 lines above the fingertip, logo only in the header, smaller hand |
| Phone close | Buttons greyed out and not clickable, with a short line explaining why (Gabriele's own answer) |
| Hosting | Cloudflare Pages, no custom domain yet |
| Hero hand | Kept as it is: the hand rises pointing up behind the headline. Round 9 sketched alternatives (hold, gesture, margin line, no hand, pixel hand, fingertip on the word, coin, cursor-follow, "rule number one", open hand catching a note); Gabriele kept the current hero |

## Feeling curve

One line per act: the emotion, then what on screen causes it.

1. **Hero, curiosity.** Black page, a huge sentence, a hand under it. The cursor
   leaves green pixels behind, so the page answers the visitor at once.
2. **Peak, lift.** Scrolling raises the hand until the fingertip reaches the
   top and holds. The "up" is something the visitor did.
3. **Statement, clarity.** One calm line says what the app does.
4. **Steps, ease and trust.** Four real screens, one at a time, each fading out
   as the next fades in. The text is short and the screens are real.
5. **Close, decision.** "Scarica Margine." and two buttons. Short and firm.

## The peak

> "As I scrolled, the hand rose until it pointed right at the top of the page."

Lives in act 1, at the end of the hero.

## Tell-someone sentence

> It's the site where your mouse leaves green pixels on a black page while a
> hand rises to point at "Non tutto quello che hai è spendibile."

## Authored silence

After the peak the hand **holds** for a short stretch of scroll before the
statement arrives. That hold is intentional and is not dead scroll.

## Grammar

**Filmic one-shot** (scroll-craft uniqueness.md §2.1). Why the other seven do
not fit the interview:

- **Chaptered editorial** forbids the centred hero, the fixed bar and button
  CTAs. All three were chosen.
- **Live surface** needs the running product in the page. Gabriele asked for
  "pictures of the app as demo".
- **Continuous world** needs a flight through one 3D place. Here the ground is
  flat, and the depth comes from the hand alone.
- **Typographic poster** makes type the only medium. The hand and the
  screenshots carry the page.
- **Gallery / catalog** suits browsing many items. Here there are four steps
  in a fixed order.
- **Split stage** forbids centred copy and needs two sides held the whole way.
- **Rhythmic cutlist** relies on hard cuts. Gabriele chose fades.

Filmic one-shot matches what was chosen: one linear argument, a fixed minimal
bar with the download CTA, a scrubbed hero and scenes handed off by fades. Its
own close default (a spotlight and a magnetic CTA) is **not** used: the close is
the two dark buttons that were chosen.

## Fingerprint

| Grammar | Nav treatment | Hero device | Act-sequence shape | Close pattern | Signature move |
|---|---|---|---|---|---|
| Filmic one-shot | Pinned bar: logo, two compact OS buttons | Pre-rendered hand rising in front of a giant headline | Hero scrub, hold, statement, 4 fade-swapped screens | Centred "Scarica Margine." with two dark OS buttons | Cursor pixel trail on a 12 px grid, green over near-black |

The registry has no earlier builds, so the gate passes against an empty list.
