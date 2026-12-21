# off-the-glass: reference comparison

Judge: reference judge, built nothing. Read with `inhouse/rubric.md`, `inhouse/refs/shortlist.md` (Picks) and the five study files. Frames come from the live page (`python3 -m http.server`, agent-browser, viewport 1440x900, headless scrollbar 15px) as well as from the designer's `desktop.png` (1425 wide) and `mobile.png` (375 wide).

## Frames side by side

| Candidate at 1440 | References at 1440 |
|---|---|
| `judge-1440-hero.png` (first screen, live, end of hero scene) | `../../refs/candidates/1x.png` (two-tone headline, button level with it) |
| `judge-1440-y1100.png` (It plays back, plans) | `../../refs/candidates/agility.png` (calm grotesque, mono labels, stone) |
| `judge-1440-y2300.png`, `-y2750`, `-y3150`, `-y3550` (pinned Off the glass: contact, bounce, glass, return) | `../../refs/candidates/analogue.png` (one product moment per ground) |
| `judge-1440-y3900.png` (end of pin, footer) | `../../refs/candidates/nothing.png` (tight mechanism crop) |
| `judge-1440-reduced-glass.png` (reduced motion still, four captions in a row) | `../../refs/candidates/rivian.png` (giant name above the product) |
| `judge-390-hero.png`, `judge-1920-hero.png`, `judge-2560-hero.png` | |

## Axis by axis

**Type.** Schibsted Grotesk 500 for a two-tone h1 at 79px at 1440, with Plex Mono for dimension figures and step names. Its spacing is the most comfortable of the three and the closest to 1X's two-tone headline. Body is 19px with a 52 to 56ch measure. The pinned step captions are 14.8px, small for desktop reading. Schibsted is loaded from Google Fonts by `<link>`, not self-hosted (disclosed). There is no Rivian name-object.

**Layout.** The canvas sits above and the copy below, with the button level with the headline on the right (1X). Ground shifts across three sections: pale, a deeper plan sheet, then night (Analogue). This is the clearest three-step rhythm of the candidates. The pinned stage puts the drawing in the top 60% and lets captions rise through a lane below, tied to their moments by leader lines. That keeps text off the drawing, but leaves the lower half of each pinned frame mostly empty night.

**Colour.** Pale cyan-grey air, ink, a glass teal used only for glass, and a vermilion trace that means the ball's path (solid for where it went, dashed for P4's prediction). One meaning per colour is kept. Because the accent is the ball and not P4, the plans section draws the ball machine's feed fan in the same vermilion as P4's returns. The difference between feeder and player then rests on line shape alone, not colour. The night section's near-black with a bright orange accent is the closest any candidate gets to the category's dark-plus-bright default, though it is orange, not lime.

**Imagery.** A canvas side elevation computed from FIP geometry, with a simulated point (floor restitution from the FIP drop test). The geometry is the most rigorous of the three. As a picture it is the thinnest. At 1440 the first screen is hairline arcs, a floor line, a net stub and one glass slab on a flat pale ground, with P4 as a solid silhouette about 130px tall at the far right. Craft.md names this tell ("thin hairlines on one flat ground read as a wireframe"). Beside 1X, Agility or Analogue, the first screen looks empty. At 390 the hero is mostly pale sky above a 50px robot.

**Motion.** This is the strongest of the three. The hero point plays once, bounces off the glass, and P4 takes two steps and meets it. In the pin the camera moves from the whole court to P4's half, a dashed ghost of P4 marks where it will strike before the ball reaches the glass, P4 rolls into the ghost, and the reach bracket appears at the hit. That is the concept ("it reads the glass") shown as cause and effect. Reduced motion gives a clean still with all four captions in a row, the best reduced-motion state of the three.

**Copy.** Storyboard copy word for word, with step names (Contact, Bounce, Glass, Return) as mono labels. Every number, including the canvas labels (6 m minimum free height, 3 m glass, 1 m fence, 0.88 m, 6.95 m, 10 m, 0.15 m, 2.70 m), is in `facts.md`. There are no superlatives. The hero deliberately departs from the storyboard, using a side elevation instead of a view from behind the far glass and steps along the court instead of sideways. The departure is disclosed and follows the premise.

## Scores (rubric.md)

| # | Criterion | Score | Reason |
|---|---|---|---|
| 1 | First five seconds | 3 | The headline and Book a demo are clear, but the picture is arcs and a 130px silhouette on a floor line; a coach reads a padel point, while an owner sees a diagram before a robot. |
| 2 | Technical tone | 5 | A simulated point on true FIP geometry, mono dimensions on the parts, no superlatives; the most engineering-true of the three. |
| 3 | Product as hero | 3 | The ball's path is the hero by premise; P4 is a small silhouette in every frame, and at 390 it is about 50px. |
| 4 | Distinct from the category | 5 | Pale glass-cast ground, vermilion trace, no ball pile and no shop chrome; the night section is dark with an orange accent but stays engineering-plain. |
| 5 | Reference bar | 3 | 1X's headline and button and Analogue's ground shift are done well; Rivian's name and Nothing's crop are absent, and beside the references' first screens the hero reads as a wireframe. |
| 6 | Range | 4 | No overflow from 320 to 2560, the drawing scales with width, and the motion explains the concept best; the 390 hero is mostly empty sky, and the deliverable PNGs are at the wrong widths. |
| | **Total** | **23 / 30** | |

## Defects

1. The first screen at 1440, 1920 and 2560 is hairlines on one flat ground with about 40% of the hero canvas empty above the arcs (`judge-1440-hero.png`). This is the wireframe tell in craft.md Layout.
2. At 390 the hero is mostly pale sky with P4 about 50px tall at the right edge (`judge-390-hero.png`, `mobile.png`).
3. A leader line runs through the Glass caption's text in the pinned sequence (`judge-1440-y3150.png`: a vertical line crosses "3 m high … ball that … glass … before").
4. `desktop.png` is 1425 wide and `mobile.png` is 375 wide. The brief asks for 1440 and 390; they were captured with the scrollbar eating the width.
5. The pinned frames leave the lower 40% as empty night when a caption is not passing (`judge-1440-y2300.png`).
6. In "It plays back" the ball machine's feed fan and P4's returns share one colour, so the feeder-versus-player difference is not carried by colour (`judge-1440-y1100.png`).
7. Fonts load from fonts.googleapis.com. The page works from a static server (O2), but it renders in system fallbacks offline, and production must self-host (disclosed).
8. The nav links and both Book a demo buttons point to anchors that do not exist yet (`#the-robot`, `#on-court`, `#for-clubs`, `#team`, `#book`). There is no skip link.
9. Pinned step captions are 14.8px at 1440, under the craft.md desktop body range.
10. Contrast passes (ink-2 5.5:1, night-ink-2 8.39:1, trace 3.64:1 as graphics only), every number is in facts.md, there are no console errors, and all tap targets are at least 44px.
