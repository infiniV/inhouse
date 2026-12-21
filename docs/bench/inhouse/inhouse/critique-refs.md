# Critique: reference comparison (finished page)

Judge: reference judge, built nothing. Frames: `inhouse/shots/1440/*.png` (viewport 1455 wide, so the layout is 1440 after the scrollbar), `shots/1440/full-still.png`, `shots/390/`, `shots/2560/`, the scroll recording `shots/scroll-1440.webm` (seen as a frame sheet at 0.6 fps). References: `inhouse/refs/candidates/{agility,1x,analogue,rivian,nothing}.png` with their study files and `refs/shortlist.md` Picks. I also served the root once (agent-browser session `rj-refs`, closed, server stopped) and read `scrollWidth` against `clientWidth`: they are equal at 390, 1440 and 2560, so nothing overflows sideways. The computed h1 is 40 / 71 / 100 px and body text 16 / 19 / 20 px at those widths.

## Rubric scores (inhouse/rubric.md)

| # | Criterion | Score | Evidence |
|---|---|---|---|
| 1 | First five seconds | 4 | `1440/first-screen.png`: a glass-walled court in end elevation, P4 with a racket returning a ball, the two-tone headline "Cuarto P4. The fourth player for your courts." and two "Book a demo" buttons. `390/first-screen.png` and `page/hero-320-568.png` keep the nav button in view (the gate 3 fail is fixed). It loses a point because P4 is about 225 of 900 px at 1440 (25%) and about 13% of the height at 2560 (`2560/first-screen.png`). The turf is only a green line, so "padel" comes from the glass and the net (R2). |
| 2 | Technical tone | 5 | Every number sits on a dimension line or beside its part: 10 m, 3 m, 1 m, 0.88 m and 1.78 m in the hero, the robot callouts with leaders to the mast, grip, base, wheels and batteries (`1440/the-robot.png`), and 1.5 m, 0.3 m stop and calibration lap on the safety plan. All of them are in facts.md, including holes 9–13 mm and 45.5 × 26 cm (facts.md lines 63–64). There are no superlatives and no retail clutter. The disclaimer captions (R8) lean toward report prose but break none of this criterion's terms. |
| 3 | Product as hero | 4 | P4 is drawn in code on every product screen: the hero, the plan marker, the side elevation, the front and side sheet, the grip crop, the modes and safety plans, and the demo court. Each drawing reads as a drafting illustration, never as a photo. P4 has real mass only on The robot (about 500 px tall at 1440). In the hero (R2) and the pinned glass sheet (R6, about 120–200 px) it stays small beside Agility's and 1X's product-filled frames. |
| 4 | Distinct from the category | 5 | Warm stone, ink, one vermilion for P4 and court green for turf only. No ball pile, no lime-on-black, no price or badges in the first screen, no carousel, no condensed caps, no pill buttons (competitors.md patterns 1–9 all absent). |
| 5 | Reference bar | 4 | Agility's strip and 1X's headline-plus-button are borrowed fully, and Rivian's header demo button is there. Analogue's ground shift stops after screen 4 (R3), Nothing's crop is built small and inside another screen (R5), and Rivian's name-as-object is still missing (R4). Beside the five screenshots at 1440 it does not read as a template. |
| 6 | Range | 4 | No overflow from 320 to 2560 (measured). The 390 hero crops to P4's half, so P4 is bigger there than on desktop (`390/first-screen.png`). The motion explains the concept: the hero point, the plans drawing one origin against many, and the pinned glass point with the prediction and a ghost before the ball reaches the glass (`1440/off-the-glass-p0.45.png`). It loses a point at 2560, where the glass sheet is a thin band of hairlines in a mostly empty graphite frame (`2560/off-the-glass.png`, R6). |
| | **Total** | **26 / 30** | Same total as gate 2. Different points dropped: the gate 2 defects are fixed and new rhythm and scale gaps appear on the full page. |

## What changed since the gate 2 comparison (directions/elevation-sheet/refs-compare.md)

- Fixed: the phone nav now has its stone ground, so the fence no longer cuts the wordmark (`390/first-screen.png`). Display tracking is opened to about −0.018em and letters no longer touch (`1440/first-screen.png`, h1 region). Every anchor now exists. The 2560 hero fills its edges with neighbouring-court glass stubs instead of plain stone bands. The nav button stays in view at 320.
- Grafts landed: the camera move to P4's half, P4's dashed vermilion ghost at the strike point (`1440/off-the-glass-p0.45.png`) and one large tabular numeral per step changing with its caption (240 → 160 → 3 m → 0.15–2.70 m across the three glass frames).
- Newly built since gate 2: Agility's process strip (`1440/from-demo-to-court.png`) and Nothing's grip crop (`full-still.png`, about y 4220–4820).
- Still open from gate 2: Rivian's name-as-object (R4). The hero and plans share one ground, and the full page now extends that into a run of stone screens (R3). The empty graphite in pinned step 1 is smaller but remains (R6).

## Axis by axis

**Type.** Archivo (96% width, weight 500) with IBM Plex Mono, two families. This is Agility's pairing of a calm grotesque headline over tiny mono labels, and the page holds it with more discipline than Agility does: mono only for captions, dimensions and callouts. The 1X two-tone headline (name in ink, descriptor in ink-2) runs through the hero, plans, modes and clubs headlines, so the two tones become a house device and not a one-off. What separates it from the references: (a) Rivian sets the model name at several hundred pixels as a picture in itself (`rivian.png`, "R1S" above the car), and nothing on this page does that. The largest type objects are the clubs figures 38 / 14 and the glass numerals, which are numbers and not the name (R4). (b) In the clubs figure pair, "14" with tabular figures gets the footed tabular 1, so it reads as a different cut beside "38" (`1440/for-clubs.png`, right half, R9). What would close it: one "P4" type object over the robot sheet, and proportional figures for the display pair only.

**Layout.** The first screen puts the picture above and a copy row below: two-tone headline left, body middle, button right and level with the headline's last line. That is 1X's composition (`1x.png`, "NEO Home Robot" with "Order" level with it), adapted to a drawing that cannot carry type over it. The deployment strip is Agility's (`agility.png`, "A field-tested process…"): one darker full-width panel (stone-2), three numbered steps, a line drawing above each headline, joined here by one ground line, with drawings of different sizes. Modes gives Fourth Player most of the screen with a text column beside it, not equal cards. Gaps: (a) Analogue changes ground on every screen, and Nothing alternates full-black screens. This page changes ground three times in twelve blocks (stone, stone, graphite, graphite, then stone for seven blocks broken only by the stone-2 strip), so from Four modes to the footer every screen has the same weight (`full-still.png` y 5100–13112, R3). (b) The Robot's body paragraph sits about 1,400 px below its headline, beside the foot of the grip crop (`full-still.png` y≈3280 headline, y≈4680 body, R7). (c) In Book a demo the court drawing fills only the top 330 px of its column, leaving about 430 px of empty stone beside the form (`1440/book-a-demo.png` x 731–1440, y 470–900, R10).

**Colour.** This is Agility's palette idea almost exactly: a warm stone ground, charcoal ink, and the product's own colour as the only accent (`agility.png`: teal robot on stone; here vermilion P4 on stone). One meaning holds across the page: vermilion is P4's grip, track, prediction, ghost, ring, lap, add-on cell, the wordmark's fourth quarter and the places P4 runs; court green is turf only; ink is text and buttons. The gap is in use, not palette. Analogue and Nothing get their rhythm from the ground, and here the graphite ground is spent on two screens back to back, then never returns (R3). Existing tokens (ink/graphite, paper, stone-2) can close it with no new colour.

**Imagery.** Code drawings in drafting convention, and each one says what it is. They hold up beside the references' photos and renders because they have surfaces: tinted glass, fence and net mesh, slab, a filled P4, a green plan. Gaps: (a) Scale. Agility fills its hero with a robot head close-up, 1X fills the screen with three robots, and Rivian runs the car side-on across the width. Here P4 is a quarter of the hero's height at 1440 and an eighth at 2560 (R2). (b) The pinned glass sheet is the page's one scroll idea, yet it is drawn in hairlines on flat graphite. In step 1 there is about 210 px of empty graphite above the drawing and 110 px under the floor at 1440 (`1440/off-the-glass.png` y 250–460 and 790–900). At 2560 the whole court is a thin band with P4 about 120 px tall (`2560/off-the-glass.png`). This is craft.md's wireframe tell, on the screen that matters most (R6). (c) Nothing's close crop fills the whole screen ("Work smarter", `nothing.png` y≈1550–2450). Ours is a grip-and-racket crop about 600 px tall, set below the elevation inside The robot, with no screen of its own (R5). (d) The Lease step is drawn as a generic document with a folded corner, ruled lines and a squiggle signature. It reads as an icon beside the two court drawings (`1440/from-demo-to-court.png` x 733–855, R12).

**Motion.** Every piece explains cause and effect, and each is in `inhouse/motion.md`. The hero point plays once in 800 ms and holds. The plans draw a fan, then a track. The glass point pins for four steps, with the prediction and the ghost appearing before the ball reaches the glass, then the view moving to P4's half. The robot's dimension lines grow out of their parts, P4 slides into the fourth place, and the calibration lap runs before the ring. The references are quieter (Agility's hero loop, Rivian's carousel, Analogue's card fan). This page is more purposeful than all five, and the recording shows the pin stepping cleanly (frame sheet rows 2–3). The only gap is in the evidence: `scroll-1440.webm` is 1280 × 634, not 1440 wide (R11).

**Copy.** The storyboard copy appears word for word, short and specific, with numbers beside what they measure. It is more concrete than any reference: Rivian's "From $83,990 · Est. lease · EPA range" line is the nearest match, and here the lease line "1,450 euros a month on a 36-month term, or buy outright for 39,000 euros" does the same job. Gaps: (a) The builder added five captions that are not in story.md and explain the drawing's own method: "The form of the parts is illustrative", "The racket limits are the FIP's; the grip design is illustrative", "Plan to scale from Cuarto's published figures. The lap is drawn round P4's own half, because it never crosses the net; P4's position and the person are illustrative.", "Drawing of a booking, not a real booking system…", and "Outline simplified from Natural Earth… not shown." No reference carries anything like them, and they read as audit notes (craft.md Copy, R8). (b) Rivian's single spec line under the product has no counterpart under the robot sheet. Seven callouts carry the specs instead, which suits the engineering-sheet concept. I record it under R4 as optional.

## Borrowed or not, per pick

| Reference | Named thing (shortlist Picks, refs/<site>.md) | Borrowed? | Where |
|---|---|---|---|
| Agility Robotics | Three-column process strip: numbered steps, a small line drawing above each, headline below, on a slightly darker panel | Yes | From demo to court (`1440/from-demo-to-court.png`): stone-2 panel, 1 Demo / 2 Lease / 3 On court, drawings above, one ground line through all three. The type attitude (big calm grotesque, tiny mono labels) is borrowed site-wide. |
| 1X | One two-tone headline with the single action level with it on the right | Yes | First screen (`1440/first-screen.png`): the headline's last line and "Book a demo" share a baseline row at y≈806–858. The two-tone headline recurs in plans, modes and clubs. |
| Analogue | One product moment per screen, each on its own ground, one pill button | Partly | Ground shift: stone (hero, plans), then graphite (glass, robot), then stone-2 (strip). Seven stone blocks run together after the robot (R3). The pill is declined on purpose (DESIGN.md: 2 px radius, competitor pattern 9), which is correct. |
| Rivian | Model name as a huge type object above the product, one spec line under it, a persistent demo button in the header | Partly | The header "Book a demo" stays on every frame. The name-as-object and the spec line are absent (R4). |
| Nothing | A close crop of a mechanism filling the screen, one small mono caption (and one button) | Partly | The grip crop with "quick-release grip" and "holes 9–13 mm" callouts and a mono caption (`full-still.png` y≈4220–4820). It sits inside The robot at about two thirds of a screen and does not fill one (R5). The display-face-plus-tiny-mono attitude is borrowed through Archivo and Plex Mono. The dot font is not copied, which is correct. |

No reference's pixels, copy or images appear on the page.

## Findings

**R1. The O3 screenshots are missing.** Blocking (craft.md checklist 15: open order O3 not met).
Evidence: the project root has no `shots/` folder (`ls shots` fails). O3 asks for full-page `shots/desktop-1440.png` (1440 wide) and `shots/mobile-390.png` (390 wide), taken from the local server after fonts and animations settle. The full-page frames exist only at `inhouse/shots/1440/full-still.png` and `inhouse/shots/390/full-still.png`, which are `?still` captures under the wrong path.
Fix direction: capture both files from `python3 -m http.server` at layout widths 1440 and 390, default page, after fonts and every reveal have settled, at exactly the paths O3 names. Whether a `?still` capture satisfies "after all animations settle" is the capturer's call. The default page with the pin scrolled through is the literal reading.
Owner: the code (a fresh page builder, or whoever runs the final capture).

**R2. P4 is too small in the hero.** Non-blocking.
Evidence: `1440/first-screen.png`: P4 from racket to wheels spans y≈360–585, about 25% of the frame, inside an elevation 1130 px wide. At 2560 it is about 13% (`2560/first-screen.png`). The references make the product the mass of the frame (`agility.png` head close-up, `1x.png` three robots, `rivian.png` car across the width).
Fix direction: at 960 px and up, frame the hero on P4's half the way 390 already does. Let the far panels and the left post bleed off the edge, scale the elevation by height, and bring P4 to about 40% of viewport height. Move the 10 m dimension to the key plan, which already shows the whole court.
Owner: DESIGN.md (hero composition), then a fresh page builder.

**R3. The ground stops changing after the robot.** Non-blocking.
Evidence: `full-still.png`: from Four modes (y≈5100) to the footer every block is stone, except the stone-2 strip. Analogue changes ground on every screen (`analogue.png`) and Nothing alternates full black (`nothing.png`). Here the graphite ground is used twice in a row and never again.
Fix direction: give each later screen a ground by its job, from existing tokens only. For example, For clubs on ink/graphite (the 38 / 14 figures in stone, and the booking row as the one paper surface), On court now on stone-2 or paper, and Book a demo kept on stone so the action screen is calm. Split the two graphite screens if needed. No new colour, and court green stays turf only.
Owner: DESIGN.md (Layout rhythm, which says "stone, stone, dark sheet"), then a fresh page builder.

**R4. Rivian's name-as-object is missing.** Non-blocking.
Evidence: no element on the page sets "P4" as a picture. Rivian puts "R1S" at several hundred pixels above the side-on car (`rivian.png` y≈800–1100). Gate 2 flagged the same gap.
Fix direction: in The robot, set "P4" in Archivo at roughly 20–30 vw, in graphite-2 on the ink ground, behind or above the front and side elevation, so the name and the machine read as one picture. If wanted, add one spec line under it, rearranging existing callout facts (1.78 m · 61 kg · 4.2 m/s · 20–105 km/h · 6 h). That line is new arrangement of copy, so it needs story.md.
Owner: DESIGN.md (type object); story.md (spec line, optional).

**R5. Nothing's crop is small and has no screen of its own.** Non-blocking.
Evidence: `full-still.png` y≈4220–4820: the grip crop is about 600 px tall, right of centre, sharing the robot section with the body text. Nothing's borrow is a crop that fills the whole screen (`nothing.png` "Work smarter"). The premise also named a turf-wheel crop, which is not built.
Fix direction: give the grip its own full-bleed graphite screen at 100svh. Crop the racket head and the vermilion collar by the frame edges at a scale where the 9–13 mm holes read, and keep one mono caption. Keep the collar as the only colour. A turf-wheel crop is optional.
Owner: DESIGN.md (adds a screen-scale crop to the robot section), then a fresh page builder.

**R6. The glass sheet reads as hairlines on flat graphite.** Non-blocking.
Evidence: `1440/off-the-glass.png`: about 210 px of empty graphite above the drawing (y 250–460) and 110 px under the floor (y 790–900), glass and fence as single strokes, P4 about 130 px tall. `2560/off-the-glass.png`: the whole court is a thin band, with P4 about 120 px in a 1440 px frame. The hero's stone version of the same court has tinted glass, mesh and slab. This one has none.
Fix direction: carry the hero's surfaces onto graphite: glass panels filled in graphite-2, fence and net mesh, the slab section and a turf band in court green. Fit the elevation by height, so the 3 m glass takes about half the pinned frame and the band below the floor closes. On wide stages, start the view closer (the half view is already the end state).
Owner: DESIGN.md (surfaces and vertical fit); motion.md (start framing of the view move).

**R7. The robot's body paragraph is far from its headline.** Non-blocking.
Evidence: `full-still.png`: "Built for the court it plays on." at y≈3280, while its body ("A low drive base, a telescoping mast…") sits at y≈4680, bottom-left beside the foot of the grip crop. In `1440/the-robot.png` the headline has no body under it.
Fix direction: place the body directly under the headline and above the elevation, as on every other screen.
Owner: the code (a fresh page builder).

**R8. Five captions explain the drawings' method and read as audit notes.** Non-blocking.
Evidence: robot caption, grip caption and safety caption (`1440/safe-on-a-busy-court.png` y≈870–900), booking-row caption (`full-still.png` y≈8270) and the map's source note (`full-still.png` y≈10420). None of them is in story.md. No reference carries such notes. craft.md Copy says "No copy that reads like a report or an audit."
Fix direction: keep the drawing labels story.md already has ("drawn in code to scale" in the hero; the safety setup caption; the Playtomic source line). Cut the reasoning clauses. Where a label is needed, keep it to one plain line ("Drawn in code."). The footer's fictional line covers invention.
Owner: the code (a fresh page builder; the lines are builder additions, not story copy).

**R9. Tabular figures make "14" look like another face beside "38".** Non-blocking.
Evidence: `1440/for-clubs.png`: "14" uses the footed tabular 1 beside a proportional-looking "38". Its unit is a mono caption, while "%" is set at 0.5em in Archivo, so the pair does not read as one set.
Fix direction: set proportional figures on `.figure-value` only, and treat both units the same way. Keep tabular figures for dimensions and tables.
Owner: DESIGN.md (it says tabular-nums site-wide), then a fresh page builder.

**R10. The Book a demo drawing fills only half its column.** Non-blocking.
Evidence: `1440/book-a-demo.png`: the court elevation spans y≈140–420, with empty stone from y 470 to 900 beside the form.
Fix direction: fit the elevation to the form's height (larger P4, matching R2), or centre it on the form block.
Owner: the code (a fresh page builder).

**R11. The scroll recording is not at 1440.** Non-blocking.
Evidence: `ffprobe shots/scroll-1440.webm` gives 1280 × 634, 53.3 s.
Fix direction: record again at a 1440 × 900 layout viewport, so the recording matches its name and the frames.
Owner: the code (capture step).

**R12. The Lease step is drawn as a generic document icon.** Non-blocking.
Evidence: `1440/from-demo-to-court.png` x 733–855, y 370–540: a folded-corner page, ruled lines and a squiggle signature. It is the only step not drawn in the page's court or P4 language. craft.md's slop list includes "icon sets doing the work of a picture".
Fix direction: draw the term instead: a 36-segment bar in drafting convention, with tick ends and "36 months" on a dimension line, and the 3-week install marked from the signature point. The copy stays as in story.md.
Owner: inhouse/assets.md (one image), then that asset only.

## Decisions needed

- None of these findings conflicts with an owner order. R1 applies O3 and does not change it.
- Already listed by the orchestrator and still open for the owner: the demo address `demo@cuartorobotics.com` is on a domain the run does not own, so the form confirms on the page and sends nothing (decisions.md, "Orchestrator ruling: demo email").

## Choices I made

- R1 is blocking: O3 is an open order, and its two files do not exist at the paths it names (checklist 15). The other eleven findings are non-blocking: none fails a checklist line or rubric criterion 1.
- Rubric 2 stays at 5 despite R8: the criterion's terms (numbers beside what they measure, no superlatives, no retail clutter) are all met. R8 is a craft.md Copy finding.
- R8 goes to the code, not story.md: the five captions are builder additions that story.md never contained.
- The pill button is not counted as a missed borrow: DESIGN.md declines it because of competitor pattern 9.
