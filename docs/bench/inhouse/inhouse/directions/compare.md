# Direction bakeoff: comparison

Judge: reference judge, built nothing. The scores come from each candidate's `refs-compare.md`, against `inhouse/rubric.md` and the five picked references. The scores are evidence for gate 2, not the decision.

| Rubric criterion | elevation-sheet | player-four | off-the-glass |
|---|---|---|---|
| 1. First five seconds | 4 | 4 | 3 |
| 2. Technical tone | 5 | 4 | 5 |
| 3. Product as hero | 4 | 3 | 3 |
| 4. Distinct from the category | 5 | 4 | 5 |
| 5. Reference bar | 4 | 4 | 3 |
| 6. Range (390 to 2560, motion explains) | 4 | 3 | 4 |
| **Total / 30** | **26** | **22** | **23** |
| Worst defect | At 390 a fence post cuts through the wordmark under a transparent nav | The hero h1 straddles two blues, and the pinned captions drift out of step with the numeral | The first screen reads as hairlines on a flat ground (craft.md's wireframe tell) |

## Recommended base: elevation-sheet

Reasons:
- It is the only candidate where the robot and the court's geometry are the picture and also read as a finished drawing. It has tinted glass, mesh, filled panels and tick-ended dimensions, not just arcs on a ground. That meets rubric 2 and 3 together, which is what brief.md asks for ("an engineering sheet written by padel people").
- Its palette is Agility's stone with the product as the only accent, and its one colour meaning carries the key argument: ink for the ball machine, vermilion for P4.
- Its defects are local and cheap. Give the nav a ground on phones, loosen the display tracking, widen or recompose the court at 2560, and wire the anchors. None of them touches the concept.
- Its SCOPE.md already plans the Nothing-style gripper and turf-wheel crops and the company-derived assets (reach envelope, calibration lap, pilot proportion bar). That gives the remaining screens a clear path.

## Grafts worth briefing to the fresh designer

1. **From off-the-glass: the pinned sequence's camera and ghost.** Bring over the move from the whole court to P4's half at the bounce, the dashed ghost of P4 at its predicted strike point, and P4 rolling into it, together with `js/point.js`'s simulated point (floor restitution from the FIP drop test). This makes "the decision comes first" visible, which is the concept's centre. It also fills the empty graphite in elevation-sheet's steps 1 and 2. Keep elevation-sheet's captions pinned at their metre positions, not off-the-glass's caption lane, which leaves empty bands and lets leaders cross the text.
2. **From player-four: the step numeral.** Add one large tabular numeral per pinned step (240, 160, 3 m, 0.15–2.70) with its mono unit beside it, in elevation-sheet's Archivo and ink. It must change in lockstep with the step and its caption. This is the only Rivian name-as-object borrow on offer, and elevation-sheet lacks it. Do not take player-four's hero mark, its navy palette or its separately scrolling captions.
3. **Optional, from player-four:** the split headline over the two plans ("A ball machine feeds." over the machine, "P4 plays back." over P4). It ties the type to the picture at no cost and gives screen 2 a layout different from the hero, which elevation-sheet currently repeats.

Not grafted: off-the-glass's side-elevation hero (thinner than elevation-sheet's and further from the storyboard's view from behind the glass) and player-four's perspective court (strong as a picture, but it puts the robot at 160px under a type mark).

## Choices made by the judge

- Scored the live default page, not the still variants, wherever the two differed, because the brief notes that some `desktop.png` files came from still or reduced-motion variants.
- Treated dead nav anchors in elevation-sheet and off-the-glass as defects but not score drivers, since the bakeoff scope covers only the hero and two screens.
- Did not capture mid-animation hero frames. I verified the hero end states, the four pinned steps and the reduced-motion stills in every candidate. Hero timing (800ms) is the designers' claim and is unverified by frame.
