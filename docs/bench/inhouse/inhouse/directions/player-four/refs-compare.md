# player-four: reference comparison

Judge: reference judge, built nothing. Read with `inhouse/rubric.md`, `inhouse/refs/shortlist.md` (Picks) and the five study files. Frames come from the live page (`python3 -m http.server`, agent-browser, viewport 1440x900, headless scrollbar 15px) as well as from the designer's `desktop.png`, a full-page capture of the scroll version that shows the pinned stage at step 1 above a tall empty band.

## Frames side by side

| Candidate at 1440 | References at 1440 |
|---|---|
| `judge-1440-hero.png` (first screen, live, end of hero scene) | `../../refs/candidates/rivian.png` (giant R1S above the product) |
| `judge-1440-y1100.png` (It plays back, plans) | `../../refs/candidates/1x.png` (two-tone headline, button level with it) |
| `judge-1440-y2187.png`, `-y2700`, `-y3200`, `-y3700` (pinned Off the glass: 240, 160, 3 m, 0.15–2.70) | `../../refs/candidates/analogue.png` (one product moment per ground) |
| `judge-1440-y4200.png` (end of pin, study note, footer) | `../../refs/candidates/nothing.png` (display figure plus tiny mono caption) |
| `judge-1440-reduced-glass.png` (reduced motion still) | `../../refs/candidates/agility.png` (calm grotesque, mono labels) |
| `judge-390-hero.png`, `judge-1920-hero.png`, `judge-2560-hero.png` | |

## Axis by axis

**Type.** Archivo at wght 620 and wdth 116 sets a "P4" mark about 300px tall, standing in the hall behind the far fence. This is Rivian's name-as-type-object, done with conviction, and the only candidate that takes that borrow. In the pinned section the giant numeral changes per step (240, 160, 3 m, 0.15–2.70) with a tiny mono unit beside it, which is Nothing's display-plus-mono attitude applied to the facts. The weakness is that the hero h1 is 42px at 1440, smaller than 1X's 44px and dwarfed by the mark. It wraps to an orphan ("courts.") and sits across the boundary between the net's shadow band and the court. Rivian keeps its name and its sentence on one calm ground; here the sentence fights the drawing.

**Layout.** The centred mark is above a perspective court solved from two anchors per viewport, with copy low left and the button level on the right (1X). The plans section splits its own headline into the type object: "A ball machine feeds." in grey over the machine's plan, and "P4 plays back." in ink over P4's plan. That is the cleverest layout move of the three candidates. The pinned section stacks a numeral, a full-width elevation and captions that scroll in a lane beneath. In the full-page capture that lane is a navy band about 2,300px tall with four short captions. Analogue's per-screen ground shift is clear: pale, pale, navy.

**Colour.** Cool pale hall, navy court, and one orange that means P4. It is bolder than Agility's stone and closer to a sports palette. It is not the category's lime on black, but navy plus bright orange sits nearer to Pongbot's navy-and-bright scheme than either other candidate does. Contrast holds (on-court-2 on court is 5.3:1, white on court 9.25:1). The orange on the pale ground is 2.0:1, and the designer keeps it off that ground.

**Imagery.** A filled perspective court with glass, fence mesh, net, net shadow and a floor around it. Of the three it reads most like a picture and least like a diagram, so it is closest to the mass of Analogue's and Rivian's product frames. But the product is small: P4 is about 160px tall under a 300px mark, and its racket face is a solid orange ellipse that reads as a large ball at first glance (the actual ball is a 4.5px white dot). The pinned elevation draws P4 at about 120px across a 1425px-wide court. The mark is the hero and the robot is a figure in it.

**Motion.** An 800ms hero point that holds, a plans draw-on, and the pinned point with a numeral per step and a predicted dashed path that appears at the bounce. It explains the sequence. The captions scroll independently of the step numeral, so at some scroll positions the numeral shows one step and the visible caption another (at y3200 the numeral reads "3 m", the Glass step, while the visible caption is Return). Reduced motion shows one still but a single numeral (160) for all four steps.

**Copy.** Storyboard copy word for word, plus unit captions beside the numerals ("frames per second", "milliseconds to decide the return", "of glass, 1 m of fence above", "metres, contact height"). Every number is in `facts.md`. The "Direction study ends here" band is honest scaffolding for the bakeoff. There are no superlatives.

## Scores (rubric.md)

| # | Criterion | Score | Reason |
|---|---|---|---|
| 1 | First five seconds | 4 | The perspective court reads as padel at once, and the headline and button are on the first screen at every width; the robot is small and its orange racket reads as a ball, and "P4" means nothing until the headline is read. |
| 2 | Technical tone | 4 | Numerals carry units and dimension labels sit on the elevation; the giant numerals lean poster rather than sheet, and the caption–numeral desync weakens the "beside what it measures" rule. |
| 3 | Product as hero | 3 | By premise the type mark is the hero; P4 is a small flat figure at 160px in the hero and about 120px in the elevation. |
| 4 | Distinct from the category | 4 | No ball pile, no shop chrome, no lime; the navy court with a bright orange accent is the nearest of the three to the sporty category palette. |
| 5 | Reference bar | 4 | The widest borrow coverage: Rivian's name-object, 1X's headline and button, Analogue's ground shift, Nothing's figure-plus-mono. The hero headline straddling two blues looks less finished than any reference. |
| 6 | Range | 3 | The camera is solved per viewport and holds at 1920 and 2560 with no overflow; at 390 the "4" runs to the right edge, the pinned captions desync from the numeral, and the full-page frame shows a navy band about 2,300px tall that is mostly empty. |
| | **Total** | **22 / 30** | |

## Defects

1. Hero at 1440, 1920 and 2560: the h1 sits across the edge of the net-shadow trapezoid, so half the line is on court-deep and half on court, and "courts." wraps alone at 1440 (`judge-1440-hero.png`).
2. P4's racket face is drawn as a solid orange ellipse about the size of P4's head. It reads as an oversized ball, while the real ball is a white dot.
3. Pinned section: the caption lane scrolls on its own timing, so the visible caption does not match the step numeral (`judge-1440-y3200.png`). The Glass caption is off screen while "3 m" shows.
4. Reduced motion shows one numeral (160) beside a still that covers all four steps (`judge-1440-reduced-glass.png`).
5. 390: the "4" of the mark runs to the viewport's right edge (`judge-390-hero.png`). This is read as a crop, not overflow, since scrollWidth equals clientWidth at 320 and 390.
6. The full-page `desktop.png` shows the pin's scroll distance as a long empty navy band, a known limit the designer disclosed. A static reviewer would read it as an empty band.
7. 2560: nav links and body stay at 15 to 18px while the mark grows, so the copy block looks small.
8. The perspective court is "drawn in code to scale", but the ball has a minimum size of 4.5px and the glass is 0.18 m thick in the elevation. Both are disclosed in DESIGN.md and acceptable.
9. Contrast passes, every number is in facts.md, there are no console errors, all tap targets are at least 44px, and every nav anchor resolves (to the study-end note).
