# elevation-sheet: reference comparison

Judge: reference judge, built nothing. Read with `inhouse/rubric.md`, `inhouse/refs/shortlist.md` (Picks) and the five study files. Frames come from the live page (`python3 -m http.server`, agent-browser, viewport 1440x900, headless scrollbar 15px) as well as from the designer's `desktop.png`, which was captured from the `/?still` variant.

## Frames side by side

| Candidate at 1440 | References at 1440 |
|---|---|
| `judge-1440-hero.png` (first screen, live, end of hero scene) | `../../refs/candidates/agility.png` (headline over a wide hero frame) |
| `judge-1440-y1100.png` (It plays back, plans) | `../../refs/candidates/1x.png` (two-tone headline, button level with it) |
| `judge-1440-y2168.png`, `-y2900`, `-y3700`, `-y4600` (pinned Off the glass, steps 1 to 4) | `../../refs/candidates/analogue.png` (one product moment per ground) |
| `judge-1440-y5300.png` (end of pin, footer) | `../../refs/candidates/rivian.png` (giant name above the product, demo button) |
| `judge-1440-reduced-glass.png` (reduced motion still) | `../../refs/candidates/nothing.png` (tight mechanism crop, mono caption) |
| `judge-390-hero.png`, `judge-1920-hero.png`, `judge-2560-hero.png` | |

## Axis by axis

**Type.** Archivo at 96% width and weight 500 with a 71px two-tone h1 at 1440, plus Plex Mono for captions and dimensions. That is Agility's pairing, a calm grotesque with a small mono, and 1X's two-tone name-plus-descriptor. Two families, few steps, tabular figures. It is worse than both references on one point: the display tracking (about -0.035em on a narrowed width) makes the letters touch ("courts", "your" at 1440). Agility's 80px h1 is regular weight and open, so it reads calmer. There is no Rivian name-as-object anywhere.

**Layout.** The picture sits above and the copy row below. The row holds the two-tone headline on the left, the body in the middle and the button level with the headline's last line on the right. This is Agility's headline-and-frame order turned upside down, with 1X's button placement. The plans section gives two same-size plans with real space, and the pinned sheet places each caption at the metre position it describes. This is closer to an engineering sheet than any reference. Analogue's ground shift arrives only at the third section: hero and plans share the stone ground, so the first two screens have the same weight and the same rhythm.

**Colour.** Warm stone ground, ink text, and one vermilion that means P4 and only P4 (its grip, track, prediction and returns), with court green for turf. This is Agility's stone-and-charcoal with the product as the accent, done almost exactly. The ball machine is drawn in ink and P4 in vermilion, so the difference the screen is about is a colour difference. It is the most disciplined palette of the three candidates. The accent is 3.55:1 on stone and is used only for strokes.

**Imagery.** An end elevation of the court in drafting convention: tinted glass panels, fence mesh, net mesh, a floor slab, tick-ended dimension lines and a filled line-drawing of P4. It has real surfaces, not hairlines alone, so it escapes the wireframe tell better than off-the-glass. Beside Agility's and 1X's photographs it is flatter and smaller. P4 is about 200px tall inside a 1150px glass wall, so the robot is not the mass of the frame. From an end elevation the turf is only a green line, so "court" reads from the glass and the net, not the floor. Nothing's mechanism crop (gripper, turf wheel) is planned in SCOPE.md but not built yet.

**Motion.** An 800ms hero point that plays once and holds, a 700ms draw of the plans, and one pinned scroll point in four steps. In the pin the dashed vermilion prediction draws before the ball reaches the glass, a dotted sight line runs from P4's head cameras to the ball, and the captions fade in at their positions. It explains cause and effect. The references are quieter (a video loop, a carousel); this is more purposeful than they are. The pinned frames leave about a quarter of the screen as empty graphite below the floor line in steps 1 and 2.

**Copy.** Storyboard copy word for word. Every number on the page (1.78 m, 10 m, 3 m, 1 m, 0.88 m, 6.95 m, 240, 160, 0.15 to 2.70 m, 12 levels) is in `facts.md`. There are no superlatives and no status labels. It is as short as 1X and Agility and more specific than both. Rivian's single spec line under the product is not used.

## Scores (rubric.md)

| # | Criterion | Score | Reason |
|---|---|---|---|
| 1 | First five seconds | 4 | A robot with a racket returning a ball on a glass-walled court, with the headline and Book a demo in the first screen at 390 to 2560; the turf barely reads in an end elevation and P4 is small in the frame. |
| 2 | Technical tone | 5 | Every number sits on a dimension line beside its part, captions are mono, with no superlatives and no retail clutter. It reads as an engineering sheet. |
| 3 | Product as hero | 4 | P4 and the court's real geometry are the picture, drawn in code as an illustration; P4 is under a fifth of the frame height and the close crops are not built yet. |
| 4 | Distinct from the category | 5 | Warm stone, vermilion and court green, no ball pile, no shop chrome; nothing in competitors.md patterns 1 to 9. |
| 5 | Reference bar | 4 | Agility's palette and type attitude, 1X's headline and button, and Analogue's ground shift on the dark sheet are there; Rivian's name-as-object is missing and Nothing's crop is deferred. |
| 6 | Range | 4 | No overflow from 320 to 2560, the drawings refit per width, and the motion explains the glass; at 390 a fence post cuts through the wordmark, and at 2560 the court sits with about 12% stone bands on each side. |
| | **Total** | **26 / 30** | |

## Defects

1. 390: the nav is transparent over the fence mesh, and a fence post runs through the wordmark between "Cuar" and "to" (`judge-390-hero.png`). The nav needs its ground over the hero on phones, or the drawing must start below the bar.
2. Display tracking is too tight: letters touch in the h1 and h2 at 1440 and 1920 ("courts", "your", "plays back").
3. 2560: the court elevation is height-capped and centred, leaving about 300px of plain stone on each side with only the floor line running through. Nav and body type stay at their 1440 sizes (nav links 15px), so the first screen reads zoomed out.
4. Every nav link and both Book a demo buttons point to anchors that do not exist yet (`#robot`, `#on-court`, `#clubs`, `#team`, `#demo`). This is expected in a study, but the primary action is dead in this build.
5. Pinned steps 1 and 2 leave the lower quarter of the frame as empty graphite under the floor line (`judge-1440-y2168.png`).
6. The hero and plans share one ground, so the first two screens have the same rhythm (Analogue's borrow starts only at screen 3).
7. `desktop.png` and `mobile.png` are captures of the `/?still` variant, not the default page. This is disclosed in DESIGN.md, and the live page matches.
8. Contrast passes: ink-2 on stone is 5.34:1, stone-dim on ink 7.77:1, and the accent (3.55:1) is used only for strokes. There are no numbers outside facts.md, no slop tells, no console errors, and all tap targets are at least 44px.
