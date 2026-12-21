# Elevation sheet — design

The page reads like a sheet of engineering drawings made by padel people. Cuarto P4 and the court are drawn in code to their real dimensions (FIP court geometry from `inhouse/facts.md`, P4's own published sizes), every number sits on a dimension line beside the thing it measures, and the copy sits under the drawing the way a title sits under an elevation.

Dial: ENERGY 1 / RHYTHM 2 / MOTION 2
- ENERGY 1: the brief's tone is "technical" and the audience is club owners and head coaches weighing a lease. Calm stone ground, one accent, no display tricks. The drawings carry the interest.
- RHYTHM 2: grounds and section shapes change on purpose (a full-height stone hero, a wide plan pair on the same stone, then a pinned graphite sheet four screens long), but not on every screen. The rest of the page keeps this cadence: stone, stone, dark sheet.
- MOTION 2: three pieces of motion, each explaining cause and effect: an 800 ms hero scene that plays once, a 700 ms draw of the two plans, and one scroll-driven point off the glass. No loops, no decorative reveals.

## Type

- Two families, both self-hosted from the `fonts/` folder (files downloaded from Google Fonts, SIL Open Font License). Nothing loads from a CDN, so the page works offline from `python3 -m http.server`.
  - Archivo (variable, weight 100–900, width 62–125%), used at width 96% and weight 500 for headlines and 400 for body. A plain grotesque in mixed case: no condensed all-caps (competitor pattern 9).
  - IBM Plex Mono 400/500 for every caption, dimension and number on a drawing. It has fixed-width figures, so numbers line up like a drawing's title block.
- Scale, four steps: display `clamp(2.5rem … 6.25rem)`, h2 `clamp(2.125rem … 5rem)`, body `clamp(1rem … 1.25rem)` (16px on phones, about 17–20px on desktop), caption `clamp(0.8125rem … 1.125rem)`. Dimension labels in the drawings are 12–13px Plex Mono.
- Headlines are set tight (line height about 1.0, tracking −0.032 to −0.038em) and two-tone, from 1X: the name or claim in ink, the rest in `ink-2` ("Cuarto P4. / The fourth player for your courts."; "A ball machine feeds. / P4 plays back."). Body line height 1.5, measure kept under about 36em.
- `font-variant-numeric: tabular-nums` site-wide.

## Colour

All from `tokens.css`, OKLCH with hex fallback. One meaning per colour:

| Token | Meaning |
|---|---|
| `stone` #efeae3 | the page ground: the drawing sheet |
| `stone-2`, `stone-3` | surfaces inside drawings: glass, the slab section, P4's secondary panels |
| `paper` #f8f5f1 | court lines and P4's main body panels |
| `ink` #221d19 | text, outlines, the button; also the ground of the dark sheet |
| `ink-2` #645e58 | second tone of a headline, captions, dimension text (5.35:1 on stone) |
| `line` | extension lines and mesh only, never text |
| `accent` #d15227 (vermilion) | Cuarto P4 and only P4: its quick-release grip collar, its track, its predicted path, its returns, its contact range. Never used for the button and never for text. 3.5:1 on stone, 3.9:1 on ink, so it is used for strokes and marks only. |
| `court` #597c69 (muted court green) | the playing surface (turf) and nothing else |
| `graphite-2/3`, `stone-dim` | the same roles on the dark sheet (`stone-dim` is 7.8:1 on ink) |

The button is ink with stone text (13.9:1). The accent is never "action", so the ball machine's feed lines are ink and P4's lines are vermilion: the difference the screen is about is a colour difference. No lime, no electric blue, no near-black-plus-neon (competitor pattern 2).

## Layout

- Hero, 100svh: the end elevation of the court fills the whole width (bleeds edge to edge at every width; the floor line and slab run off both sides). Below it, a caption row (caption left, a small key plan of the whole 10 × 20 m court right), then one row: two-tone headline left (cols 1–6), body (cols 7–10), the button right, level with the headline's last line (1X's borrow). One primary action in view without scrolling, plus the same action in the nav.
- It plays back: headline left and body right on one row, then two plans of the same half court side by side at exactly one size. They stack on phones.
- Off the glass: a graphite sheet. Headline and body at the top, the side elevation across the full width beneath, and each caption pinned next to the moment it describes (cameras top left by the far-side contact, the 160 ms decision above the predicted path, the glass rule by the back wall, the contact range under P4). On phones the drawing keeps a readable scale and pans with the ball, and the current caption sits in a slot under the drawing.
- Wide screens: every drawing is sized in metres and fitted to its frame, so it grows with the width. At 1920 and 2560 the court elevation fills the width and gets taller, the plans grow to about 1000px each (up to 84svh high), and the glass elevation fills the width. Spacing tokens grow with `vw` up to their caps. There is no max-width container, so there are no edge bands.
- Section heights differ on purpose: 100svh, about 1.3 screens, 4.2 screens pinned.

## Imagery

- Everything is drawn in code at runtime (`drawing.js`). Geometry is written in metres and mapped to pixels for the current frame, so lines stay 0.75–2px and labels stay at their pixel size on every screen. No images, no stock, no generation (O1).
- The drawings read as illustrations. They are line-and-fill elevations and plans in drafting convention (tick-ended dimension lines, two short diagonals for glass, a mesh for the fence and net), and each one says what it is ("drawn in code to scale"). Nothing imitates a photograph or a 3D render.
- True to scale: court 10 × 20 m, glass 3 m plus 1 m fence, net 0.88 m at the centre and 0.92 m at the posts, service line 6.95 m, 5 cm lines. Ball 6.7 cm, racket 45.5 × 26 cm, P4 1.78 m tall on a 0.68 m base. P4's mast, arm and head proportions are a design choice; every labelled number is a fact.
- P4's parts are drawn where the facts put them: four omni wheels with turf treads, a lidar ring, a ball intake for the 24-ball store, two battery bays, a telescoping mast, a head with two stereo camera pairs, one arm, and a quick-release grip in the accent.
- Not used: no figure numbers, decorative dots, ornamental grids or blobs. The mesh patterns are the actual fence and net.

## Motion

One easing family (cubic in/out and out, `--ease`), and every number below is in the storyboard.
- Hero, 800 ms, plays once after fonts load: a ball crosses the net and bounces (a tick marks the bounce), P4 slides two 0.5 m steps sideways, swings and returns it. The incoming path stays as a dashed ink trace, the return as a vermilion line, and the key plan shows the same point from above. Then the scene holds. Reduced motion shows P4 already at the ball.
- It plays back, on first view: the feed fan draws from its one point (300 ms), then P4's track draws as a moving path. A return leaves from each contact and a final return line closes it (400 ms). Reduced motion shows both plans complete.
- Off the glass, the page's one scroll-driven idea: the section pins for about 4 screens and scroll moves one point through four steps (contact on the far side, bounce, glass, return), with holds between them. The dashed vermilion prediction draws before the ball reaches the glass, P4 starts rolling once it appears, and each caption fades in with its step (200 ms). A dotted sight line runs from P4's head cameras to the ball the whole way. Reduced motion removes the pin and shows the whole point as one still with all four captions.
- The nav is there at the first frame and gains a stone ground after the hero (200 ms).
- Text never waits on motion.

## Components

- Nav: wordmark (a square court plan split into four, with the fourth quarter in the accent, beside "Cuarto Robotics"), four links, one ink button. It is transparent over the hero and solid stone after it. Links collapse below 960px; the button stays.
- Button: ink rectangle, 2px radius (not a pill), at least 52px high (44px in the nav).
- Caption: Plex Mono in `ink-2` under its drawing. No boxes, no badges.
- Dimension line: hairline with 45° ticks and the label in Plex Mono on a ground-coloured knock-out.
- Key plan: a small 10 × 20 m court plan with the viewer's position and the ball's plan path. It ties the end elevation to the court's real footprint.
- Plan pair: two same-size half-court plans in court green with paper lines and ink walls, each with one caption under it.
- Pinned elevation: the sticky sheet with captions placed at metre positions.
- Footer: wordmark and the fictional line.

## Captures

- `desktop.png` and `mobile.png` are full-page captures of `/?still`. Still mode lays the pinned section out exactly as reduced motion does (whole point, all captions, no pin). A full-page capture of a pinned scroll section otherwise shows step 1 above about three screens of empty graphite. The hero and plans are captured after their motion has finished.
- `glass-step-1.png` to `glass-step-4.png` are 1440 × 900 viewport frames of the default page (`/`) at each scroll step.
- Captured with the viewport set to 1455 and 405 wide, so the layout width after the headless scrollbar is exactly 1440 and 390.
