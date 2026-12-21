# Motion spec: Cuarto Robotics, elevation-sheet

Dial: MOTION 2 (DESIGN.md). The craft.md limits hold: elements 150–400 ms, scenes up to 800 ms, one easing family, text readable at the first frame, reduced motion shows the end state at once. Every reveal below serves one storyboard line in `inhouse/story.md`.

## Shared rules

- One easing family, cubic. CSS uses `--ease` (`cubic-bezier(0.22, 0.61, 0.36, 1)`, cubic out, already in `tokens.css`). JS uses `ease` (cubic out) and `easeIO` (cubic in-out) from `drawing.js`. No springs, no bounce, no linear except where the scroll itself is the clock. No new token is needed.
- The end state is the default. Markup and CSS render every drawing complete; JS arms a reveal (puts it in its start state) only when it runs and `prefers-reduced-motion` is not `reduce`. With JS off, the page shows every end state.
- Every timed reveal plays once. Nothing loops, nothing replays on scroll back, nothing reverses.
- Scroll-entry reveals use one `IntersectionObserver` per reveal at `threshold: 0.35`, then disconnect. This is the base's pattern for It plays back.
- Text never moves into place and never fades in from nothing, except the pinned captions and the step numeral, which the storyboard ties to their step. Labels on drawings (dimension text, place names, "1.5 m", "0.3 m") sit at their final position at full opacity from the first frame; only lines, marks and figures move.
- `?still` (capture mode) renders exactly what reduced motion renders.
- Hover and focus colour changes on links and buttons (150–200 ms, `--ease`) are state feedback, not reveals, and stay as the base has them.

## Navigation: ground after the first screen

- Trigger: scroll; the hero's bottom edge passes 80 px from the top of the viewport (base `navState()`). Reverses when the visitor scrolls back into the hero, because it is a state, not a reveal.
- Element: `header.nav` and its `data-solid="true|false"` attribute.
- Change: `background-color` transparent to `--stone`; `border-bottom-color` transparent to `--stone-3`. The wordmark, links and button do not move.
- Duration: 200 ms, `--ease`.
- Reason: Navigation, "after the first screen it gains a solid ground so it stays legible over the drawings."
- Reduced motion: the ground switches at once (`transition: none`, as the base has it).

## Hero: one point, 800 ms

- Trigger: `document.fonts.ready`, then 350 ms, then play once. If `#hero-stage` is not in the viewport at that moment (the visitor landed on an anchor lower down), render the end state (t = 1) and do not play.
- Element: `#hero-stage` SVG, dynamic group `#h-dyn` (ball, incoming dashed ink trace, vermilion return, bounce tick, P4 front elevation with arm and racket), `#h-ann` (P4's 1.78 m dimension, which travels with P4), and the key plan `#hero-key` (ball's plan path and P4's square).
- Change: one timeline t = 0 to 1. Ball crosses the net and bounces at t = 0.40 (bounce tick appears); P4 slides two 0.5 m steps sideways, x 1.2 m to 2.2 m (steps at t 0.06–0.30 and 0.32–0.56, `easeIO`); swing through contact at t = 0.60; return flies out to t = 1. Key plan mirrors the same t. Then the scene holds; nothing loops.
- Duration: 800 ms scene; `easeIO` for P4's steps and arm keyframes, `ease` for the outgoing return.
- Reason: First screen, "one ball crosses the net, bounces, P4 slides 2 steps sideways and returns it, then the scene holds still (one 800ms scene, no loop)": the machine moves and plays back within five seconds.
- Reduced motion: render t = 0.60 at once, P4 already at the ball with the racket on it (storyboard line), no timeline.

## It plays back: feed fan, then P4's track

- Trigger: `.plays-pair` reaches 35% visibility, once.
- Element: `#plan-machine .dyn` (seven ink feed lines from one point, the machine plan) and `#plan-p4 .dyn` (vermilion track polyline, five contact dots with their returns, P4's plan marker riding the track tip).
- Change: feed lines grow from the machine's single point to their full length (fan 0 to 1); then the track draws from its start to its end (trk 0 to 1), each return appearing at its contact as the tip passes it, the last return line extending as the track closes; P4's marker rides the tip.
- Duration: fan 300 ms with `ease`, then track 400 ms with `easeIO`; 700 ms scene.
- Reason: It plays back, "the feed fan draws from its single point (300ms), then P4's track draws as a moving path ending in a return line (400ms)": one origin against many.
- Reduced motion: both plans complete at once (fan = 1, trk = 1).

## Off the glass: the pinned point

- Trigger: scroll. `section.glass` is 420svh tall and `.glass-pin` is sticky for 100svh, so 320svh of scroll maps progress p = 0 to 1 (`-rect.top / (rect.height - innerHeight)`), recomputed on every scroll frame. Scrolling back runs it backwards, because the visitor holds the clock.
- Element: `#glass-stage` SVG, static group `.st` (slab, turf, net, glass, fence, dimensions) and dynamic group `.dy` (ball, its trail, the opponent's racket at the far-side contact, the dotted sight line from P4's head to the ball, the dashed vermilion prediction, P4 side elevation, the vermilion return, the 0.15–2.70 m contact range).
- Change: four steps at p = 0, 0.30, 0.58, 0.82 (`STEP_AT`). Ball: contact to bounce over p 0.10–0.32, bounce to glass 0.40–0.60, glass to rebound contact 0.68–0.82, return 0.82–0.93 (`easeIO` within each phase, `ease` on the return). Prediction draws from the bounce point off the glass to the strike point over p 0.18–0.32, so it is complete before the ball reaches the bounce and long before the glass (p 0.60). Holds between phases let each step rest. Contact range fades in over p 0.82–0.86.
- Duration: scroll-linked, no clock: 320svh of scroll for the whole point, each phase about 45–70svh; easing per phase `easeIO`/`ease` (cubic). The timed parts inside it are the caption and numeral fades below (200 ms).
- Reason: Off the glass, "the section pins and scroll moves the single point forward in four steps: contact on the far side, bounce, glass, return. The predicted path appears before the ball reaches the glass, so the visitor sees the decision come first."
- Reduced motion: no pin (`.glass` height auto, `.glass-pin` position relative); p = 1 rendered as one still with the whole point, the full prediction, P4 at the strike point and all four captions (base CSS and `glassStill()`).

## Off the glass: view moves to P4's half at the bounce

- Trigger: scroll progress in the pinned section, p 0.26 to 0.40 (the ball approaching and passing its bounce at p 0.32).
- Element: the view of `#glass-stage`: the `fitView` box that both `.st` and `.dy` are drawn through, and the caption positions derived from it. `.st` is rebuilt whenever the view changes (as the phone pan already does).
- Change: on stages 720 px wide and up, the view box goes from the whole court, x −10.6 m to 11.6 m (both back walls, the net in the middle), to P4's half, x −1.2 m to 11.6 m; y −1.0 m to 4.45 m and the floor line's screen height stay fixed, the right edge (P4's back glass) stays anchored, and the scale grows (about 65 to 114 px/m at 1440). The box is interpolated with `easeIO` on the mapped progress. Below 720 px the base's pan stays as it is (fixed readable scale, focus moving from the far side to P4's half by p 0.32), which is the same move at phone scale.
- Duration: scroll-linked over p 0.26–0.40 (about 45svh of scroll), `easeIO`.
- Reason: Off the glass, "a side elevation of P4's half": the whole court first so the far-side contact is in frame, then the half where the decision is made. Gate 2 graft 1 (inhouse/decisions.md).
- Reduced motion: no view move; the still uses the half view (x −1.2 m to 11.6 m) with the far-side contact marked at its left edge, so the whole point fits one frame.

## Off the glass: P4's ghost and the roll into it

- Trigger: scroll progress; the ghost appears as the prediction reaches the strike point (p 0.26–0.32), P4 rolls over p 0.34–0.80.
- Element: a dashed outline of P4 (`p4Side(v, x, { ghost: true })` in `drawing.js`: drive base, wheels, mast and head as 1 px dashed accent strokes, no fill, arm in its ready pose) drawn in `.dy` at the strike position x = 7.6 m (`P4_TO`), under the solid P4.
- Change: ghost opacity 0 to 1 over p 0.26–0.32 (on the strike point, before the ball reaches the glass at p 0.60); solid P4 x 3.6 m to 7.6 m over p 0.34–0.80 (`easeIO`), wheels and body only, arm stays ready until the strike at p 0.74; ghost holds at 1 while P4 rolls, then 1 to 0 over p 0.73–0.80 as P4's outline lands on it.
- Duration: scroll-linked; ghost fade about 20svh, roll about 150svh of scroll; `easeIO`.
- Reason: Off the glass, "Ahead of the real ball a dashed line draws P4's predicted path off the glass. P4 rolls into place and strikes on the rebound": the ghost shows the decision as a place before the body gets there.
- Reduced motion: no ghost (P4 is drawn solid at the strike point, so a ghost would sit under it unseen).

## Off the glass: step captions

- Trigger: the pinned step index changes (p crosses a `STEP_AT` value), in `render()`.
- Element: `#glass-captions li.gcap[data-step="0..3"]`, classes `is-on` (shown) and `is-current` (the step now playing).
- Change: on entering a step its caption goes opacity 0 to 1 and `translateY(4px)` to 0; the current caption is `--stone`, earlier ones `--stone-dim`. Positions are re-projected through the current view every render (anchors in metres: far-side contact, above the prediction, by the back glass, under P4), clamped inside the gutters, so each stays by its moment while the view moves. On phones only the current caption shows, in the slot under the drawing.
- Duration: 200 ms, `--ease`.
- Reason: Off the glass, "Each caption fades in with its step (200ms)" and "Captions are pinned to the moments they describe."
- Reduced motion: all four captions shown at once, no transition, no transform (base CSS).

## Off the glass: step numeral

- Trigger: the same step index change as the captions, set in the same `render()` pass from the same `step` value, so the numeral and its caption cannot drift.
- Element: `ol.gnum` (`aria-hidden="true"`, the captions already carry the numbers) with four `li.gnum-step[data-step="0..3"]`, each holding `span.gnum-value` (Archivo, tabular figures) and `span.gnum-unit` (Plex Mono): 240 frames per second; 160 milliseconds; 3 m; 0.15–2.70 m. All four values are in the HTML from the start; JS only toggles `is-current`.
- Change: the four items share one grid cell. The outgoing item goes opacity 1 to 0, the incoming 0 to 1, at the same moment as its caption. No count-up, no slide, no scale: the number is never shown as a value it is not.
- Duration: 200 ms crossfade, `--ease`, identical to the caption fade.
- Reason: Off the glass, the four captions' numbers (240 frames per second, 160 milliseconds, 3 m glass, 0.15 m to 2.70 m), set as one large figure per step so the step reads at a glance. Gate 2 graft 2.
- Reduced motion: no crossfade; all four items show at once as one row in step order (value with its unit), matching the still with all four captions.

## The robot: dimension lines extend

- Trigger: the robot elevation figure (`.robot-sheet`) reaches 35% visibility, once.
- Element: one `g.dim[data-dim][data-order]` per callout in the robot SVG: height, base, speed, shot, power, balls, racket. Each holds `path.dim-line` (with `pathLength="1"`, drawn from the anchor on the part outward to the label), static `.dim-tick` end marks, and `text.dim-text` (the callout copy).
- Change: `stroke-dashoffset` 1 to 0 on `.dim-line` (`stroke-dasharray: 1`), so each line grows out of its part toward its label. Order, top to bottom of the machine: height (mast), shot (arm), racket (grip), balls (ball store), power (battery bays), base (footprint), speed (wheels). Labels stay at full opacity in place.
- Duration: 300 ms each, `--ease`, staggered 80 ms; the seventh ends at 780 ms (one scene under 800 ms).
- Reason: The robot, "dimension lines extend from the drawing as the section enters (300ms each, staggered), so each number arrives attached to its part. No other motion."
- Reduced motion: every line drawn at once (`stroke-dashoffset: 0`, no transition).

## Four ways to play: P4 slides into the fourth place

- Trigger: the Fourth Player plan (`#plan-fourth`) reaches 35% visibility, once.
- Element: `#plan-fourth` SVG: three `g.fp-player[data-player="1|2|3"]` markers, a static dashed outline `.fp-slot` at the empty fourth place, and `g.fp-p4` (P4's plan marker in vermilion).
- Change: the three player markers opacity 0 to 1 in order (starts 0, 60, 120 ms); then `.fp-p4` moves by `transform: translate()` from 2 m behind its place (toward its own back glass, inside its half) to the place, and fills the dashed slot. Opacity of `.fp-p4` stays 1.
- Duration: markers 150 ms each, `--ease` (done at 270 ms); P4's slide 400 ms, `--ease`, from 270 ms to 670 ms. One 670 ms scene.
- Reason: Four ways to play, "the three player markers appear, then P4 slides into the empty fourth place (400ms)": the company's name and the reason three people can book a court.
- Reduced motion: three markers shown and P4 already in its place.

## Safe on a busy court: calibration lap, then the ring

- Trigger: the safety plan (`#plan-safe`) reaches 35% visibility, once.
- Element: `#plan-safe` SVG: `path.lap` (dashed vermilion trace round the 10 × 20 m perimeter, revealed through `mask#lap-mask` whose solid `path` has `pathLength="1"`), `circle.ring` (1.5 m lidar ring centred on P4), `g.figure` (a person marker), `g.stop-dim` (0.3 m dimension line ahead of P4, `path.dim-line` with `pathLength="1"`). The "1.5 m" and "0.3 m" labels are static text.
- Change: scene 1, the mask path's `stroke-dashoffset` 1 to 0, so the lap traces the perimeter once from P4's baseline round to its start. Scene 2, `circle.ring` r 0.34 m to 1.5 m and opacity 0 to 1 (0–300 ms); `g.figure` translates from 2.4 m to 1.4 m from P4, stepping inside the ring (200–500 ms); the 0.3 m stop line draws, dashoffset 1 to 0 (500–800 ms).
- Duration: scene 1, 800 ms, `easeIO` (a robot accelerating, rolling, braking); scene 2, 800 ms built from three 300 ms elements, `--ease`.
- Reason: Safe on a busy court, "the calibration lap traces the court perimeter once (800ms scene), then the 1.5 m ring appears around P4 and a figure steps into it; P4's stop distance marks 0.3 m (300ms)": setup and safety in the order they happen.
- Reduced motion: lap, ring, figure inside the ring and the 0.3 m mark all shown at once.

## For clubs: booking row fade

- Trigger: `.booking-row` reaches 35% visibility, once.
- Element: the drawn parts of `.booking-row`: `.booking-bar` (the weekday-morning court booking) and `.booking-p4` (P4 added at 8 euros per player per hour). The row's text (`.booking-text`) and the 38% and 14 figures are not part of the reveal.
- Change: drawn parts opacity 0 to 1. Text stays at full opacity from the first frame.
- Duration: 200 ms, `--ease`.
- Reason: For clubs, "none beyond a 200ms fade of the booking row. The numbers are readable at the first frame."
- Reduced motion: row shown at once.

## From demo to court: three steps draw left to right

- Trigger: `.steps-strip` reaches 35% visibility, once.
- Element: `.step-art[data-step="1|2|3"]` SVGs whose strokes carry `class="draw"` and `pathLength="1"`, and the joining line split into `path.steps-line-seg[data-step="1|2|3"]` (`pathLength="1"`), one segment per step. Headlines and step text are static.
- Change: `stroke-dashoffset` 1 to 0 on each step's strokes and its line segment together, step 1 at 0 ms, step 2 at 250 ms, step 3 at 500 ms, so line and drawings build left to right as one sequence.
- Duration: 250 ms per step, `--ease`; 750 ms scene.
- Reason: From demo to court, "the three steps draw their line art left to right as the strip enters (250ms each). Why: it is a sequence, so it builds as one."
- Reduced motion: all three drawings and the whole line shown at once.

## On court now: three marks in date order

- Trigger: the map (`.map-pilots`) reaches 35% visibility, once.
- Element: `circle.map-mark[data-place="valencia|castellon|leeds"][data-order="0|1|2"]` on the map outline; their place-name labels are static text.
- Change: each mark `transform: scale(0)` to `scale(1)` (`transform-box: fill-box; transform-origin: center`) and opacity 0 to 1, in order Valencia (0 ms), Castellón (200 ms), Leeds (400 ms).
- Duration: 200 ms each, `--ease`, sequential; 600 ms scene.
- Reason: On court now, "the three marks appear in date order, Valencia, Castellón, Leeds (200ms each). Why: the order is the company's own timeline."
- Reduced motion: three marks shown at once.

## No motion

Team, Book a demo and the footer have no reveal (storyboard: "Reveal: none"). The demo form is still and ready. On submit, the sent message replaces the form at once, with no transition, and focus moves to it so screen readers announce it.

## Choices

- Drawing labels stay in place while their lines draw (The robot, Safe on a busy court, On court now, For clubs). The storyboard says each number "arrives attached to its part"; craft.md says text is readable at the first frame. The line arriving at a label already there satisfies both.
- The step numeral is a separate `ol.gnum` driven from the same `step` variable as the captions, not a second scroll listener. Player-four's numeral drifted from its captions because it scrolled on its own; one source of truth prevents that.
- The numeral crossfades and does not count up: a counting 240 or 160 would show values that are not facts.
- The ghost is drawn in the accent because it is P4 (DESIGN.md: the accent is P4 and only P4). It holds full strength through the roll and fades only as P4 lands on it, so the target never weakens as the robot approaches (off-the-glass faded it with the roll).
- The ghost uses the base's strike position (7.6 m) and the base's ball path, not off-the-glass's `point.js` simulation: the brief hands over the view move, the ghost and the roll, and the base's path already matches its captions and dimensions.
- On phones the base's fixed-scale pan already moves from the far side to P4's half by the bounce; a full-court view at 390 px would put P4 at about 30 px, so phones keep the pan.
- The hero renders its end state if it is off screen when it would play, so a visitor landing on an anchor never meets a half-played scene.
- The four-ways slide starts inside P4's own half (2 m behind its place), so the motion never shows P4 crossing the net, which facts.md rules out.
- The step numeral on the graphite sheet takes the sheet's text colour (`--stone`); "ink" in the Gate 2 graft is the sheet's ground there. The builder sets the size and slot.

## Structure for the builder

- Global: JS adds an armed state per reveal only when it runs and reduced motion is off; CSS default is the end state. `@media (prefers-reduced-motion: reduce)` and `.is-still` set every reveal below to its end state with `transition: none`.
- Navigation: `header.nav[data-solid]` (exists).
- Hero: `#hero-stage` with `#h-dyn` and `#h-ann`, `#hero-key` (exist). Add the in-viewport check before `hero.play()`.
- It plays back: `.plays-pair`, `#plan-machine .dyn`, `#plan-p4 .dyn` (exist).
- Off the glass, pinned point: `section.glass` (420svh), `.glass-pin` (sticky), `#glass-stage` with `.st` and `.dy` (exist).
- Off the glass, view move: two view boxes in `main.js` (whole court x −10.6 to 11.6 m, half x −1.2 to 11.6 m, both y −1.0 to 4.45 m); a `viewAt(p)` that interpolates them over p 0.26–0.40 for stages 720 px and up; `.st` rebuilt when the view changes; `placeCaptions()` called on every render, not only in `build()`.
- Off the glass, ghost: a `ghost` option on `p4Side()` in `drawing.js` (dashed 1 px accent outline of base, wheels, mast and head, no fill) and a ghost opacity in `render()`.
- Off the glass, captions: `li.gcap[data-step]` with `is-on` and `is-current` (exist); anchors in metres re-projected per render.
- Off the glass, numeral: new `ol.gnum[aria-hidden="true"] > li.gnum-step[data-step="0..3"] > span.gnum-value + span.gnum-unit`, all four in HTML; `is-current` toggled in the same loop as `.gcap`; CSS stacks the items in one grid cell with a 200 ms opacity transition, and lays them out as one row under reduced motion and `.is-still`.
- The robot: `.robot-sheet`; `g.dim[data-dim][data-order]` with `path.dim-line[pathLength="1"]`, `.dim-tick`, `text.dim-text`, lines drawn from the part outward.
- Four ways to play: `#plan-fourth` with `g.fp-player[data-player]`, `.fp-slot`, `g.fp-p4`.
- Safe on a busy court: `#plan-safe` with `path.lap`, `mask#lap-mask` (solid path, `pathLength="1"`), `circle.ring`, `g.figure`, `g.stop-dim` with `path.dim-line[pathLength="1"]`.
- For clubs: `.booking-row` with `.booking-bar`, `.booking-p4` (animated) and `.booking-text` (static).
- From demo to court: `.steps-strip`, `.step-art[data-step]` strokes with `class="draw"` and `pathLength="1"`, `path.steps-line-seg[data-step][pathLength="1"]`.
- On court now: `.map-pilots`, `circle.map-mark[data-place][data-order]`, static labels.
