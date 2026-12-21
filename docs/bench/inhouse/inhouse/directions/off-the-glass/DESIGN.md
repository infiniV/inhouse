# Off the glass: design

One padel point, computed from the court's real geometry, carries the page. The hero plays it once. "It plays back" shows where P4 meets the ball. "Off the glass" slows the same point down under scroll.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 3
- ENERGY 2: a calm engineering sheet with one accent and plenty of air. The dark pinned sequence is the single jolt. Neon is left to the competitors.
- RHYTHM 2: three grounds (pale court air, a deeper plan sheet, night) with different section heights and layouts. It is not a rhythm of equal bands, and not a collage.
- MOTION 3: the premise is motion. There is one 800 ms hero scene, the page's one scroll-driven sequence, and a short draw-on for the plans. Every movement is the ball or the robot doing what the copy says.

## Type

- Two families. Schibsted Grotesk (400/500/600) sets headlines, body and UI. IBM Plex Mono (400/500) sets captions, dimension figures and step names. Both are Google-hosted and loaded with `<link>`. Offline, the system stacks in `style.css` take over (ui-sans-serif / ui-monospace). For a production build I would self-host the two woff2 subsets.
- Scale: h1 `clamp(38px … 128px)`, h2 `clamp(32px … 92px)`, body `clamp(16px … 20px)`, small `14–16px`, mono `12–14px`. Headings are weight 500 with -0.03 to -0.035em tracking and line height 0.98–1. Body line height is 1.5, with a measure of 52–56ch.
- The hero headline is in two tones, as 1X does it: "Cuarto P4." in ink and the descriptor in ink-2. The demo button sits level with it on the right.
- Numbers sit beside what they measure: on the canvas as mono dimension figures (3 m glass, 1 m fence, 0.88 m, 6.95 m, 0.15–2.70 m) and in the copy as written.
- Tabular figures are used only in mono captions. They are not set globally, because the grotesk's tabular punctuation spaced out commas and full stops.

## Colour

All colours are in `tokens.css` (OKLCH with hex fallback). Each one keeps a single meaning:
- `--ground` #f0f6f6: court air, a pale ground with a cool glass cast. Hero and footer.
- `--ground-2` #e3edee: the plan sheet ("It plays back").
- `--ink` #171f26: text, line work, the robot, the button. 15.2:1 on ground.
- `--ink-2` #5c646c: descriptor, captions, dimension figures. 5.5:1 on ground, 5.0:1 on ground-2.
- `--rule`: hairlines that are never text.
- `--glass` / `--glass-edge`: glass and only glass. The 3 m end walls.
- `--night` set: the ground and inks for the pinned sequence. Night-ink is 15.7:1 and night-ink-2 is 8.4:1.
- `--trace` #e04e24 (`--trace-night` #f97c3d on night): **the ball and its path, nothing else.** A solid line is where the ball went. A dashed line is where P4 predicts it will go. The step names in mono reuse it because they name moments of the ball's path. Graphics contrast is 3.6:1 on ground and 6.8:1 on night.
- The action is never the accent: buttons are ink. Lime and electric blue on black, the category default, are avoided on purpose.

## Layout

- The first screen has a full-bleed canvas above, then the headline row. The court's floor line, slab and trajectories run edge to edge at every width. The view is cropped to just past the far service line so P4 reads at a useful size. On phones it crops to P4's half and the net. The 6 m free-height line appears where the screen has the height for it (1920 and 2560).
- "It plays back" is a 12-column head (headline left, body right), then two plans of the same 10 x 10 m half at one size. The plans are capped by viewport height (74vh), so they are never taller than the screen they are read on. They stack on phones.
- "Off the glass" is the headline in flow, then a pinned stage. The drawing fills the top 60%, and the captions scroll up through the lane below it. Each caption sits under its own moment and is tied to it by a leader. In a full-page capture the four captions read down the lane as a timeline.
- Gutters are `clamp(20px, 4vw, 112px)`. There is no fixed max-width. At 2560 the drawings scale with the width (the hero court is about 136 px per metre) instead of sitting as an island.
- The footer is minimal: wordmark, city, demo email, fictional line.

## Imagery

- Everything is drawn in code, to scale, in metres. The canvas side elevations use one camera (metres to pixels). The plan SVGs use a viewBox in metres, so court lines draw at their true 5 cm width.
- The point is simulated from the geometry: gravity, plus a floor restitution of 0.74 derived from the FIP drop test in facts.md (a drop from 2.54 m bounces 1.35–1.45 m). Turf grip and glass restitution are drawing values. They are never shown as numbers.
- P4 is a solid ink silhouette (light on night): drive base with two battery bays and the ball-store slot, four-wheel omni drive with turf treads, a two-stage telescoping mast, a head with stereo pairs on its net-facing side, a two-link arm, a quick-release grip and a regulation racket (45.5 cm, 26 cm head). It reads as an illustration, and the caption says "drawn in code to scale".
- The opponent is only a racket at the moment of contact. Nobody is drawn as a person.
- There are no photos, renders, stock, generated images, decorative dots or grids. The fence mesh is drawn because the fence is real.

## Motion

One easing family (`cubic-bezier(.22,.7,.2,1)` in CSS, cubic ease-out and ease-in-out in JS).
- **Hero, 800 ms, once, no loop.** The ball leaves the far racket, crosses the net, bounces, comes off the back glass, and P4 takes two steps to meet it. The swing lands, then the return draws dashed toward the far half. Then the scene holds still. Reduced motion shows P4 already at the ball.
- **It plays back.** When the plans enter, the feed fan draws from its one point (300 ms). Then P4's track draws as a moving path (400 ms), and a return line leaves each meet point as the track passes it, ending in the last return. Reduced motion shows the end state.
- **Off the glass, the page's one scroll-driven idea.** The stage pins for four steps of about 28vh each:
  1. Contact. The camera frames the whole court. Sight lines run from the head cameras and the far-fence cameras to the ball.
  2. Bounce. The camera moves to P4's half. The dashed predicted path draws ahead of the real ball off the glass, and a dashed ghost of P4 marks where it will strike.
  3. Glass. The ball strikes the glass, the 3 m and 1 m dimensions brighten, and P4 rolls into the ghost.
  4. Return. P4 swings on the rebound, the 0.15–2.70 m reach bracket appears, and the return is drawn.

  Captions fade as they reach the drawing. Reduced motion, or a screen shorter than 560 px, gets the whole point as one still: every moment is named on the drawing and all four captions sit in a row below it.
- Text never waits on motion. The captions are in the DOM and readable as they scroll in.

## Components

- Nav: a fixed bar with the wordmark (a quartered square with the fourth quarter filled, then "Cuarto Robotics"), four section links and one button. It is transparent over the first screen and gains a solid ground and hairline after it. Below 860 px the links drop and the wordmark and button stay. Every target is at least 44 px.
- Button: ink ground, pale text, 3 px radius (not a pill), 48 px tall (44 px in the nav).
- Elevation renderer (`js/draw.js`): court, walls, net, dimensions, P4, ball, traces, sight lines, ghost and reach. Day and night themes are read from tokens at runtime.
- The point (`js/point.js`): geometry constants from facts.md, the simulation and path sampling.
- Plan (inline SVG): the half court in metres, with feed fan, track, meet points and returns.
- Step caption: a mono step name in the trace colour, then the storyboard caption.

## Departures from the storyboard, and why

- The first screen is a side elevation, not a view from behind the far glass. The premise asks for it, and it is the same drawing the "Off the glass" sequence slows down. The hero's "2 steps sideways" become two steps along the court towards the glass, which is the movement a side elevation can show.
- In "Off the glass", the captions travel through a lane under the pinned drawing and are tied to their moments by leaders, instead of fading in on top of the drawing. This keeps the text readable without motion and keeps it off the line work. It also makes the full-page frame show all four captions rather than an empty pinned band.
- The step names (Contact, Bounce, Glass, Return) come from the storyboard's reveal line and are used as mono labels.
- The hero dimensions show the 10 m half, not 20 m, because the view is cropped to just past the far service line.
