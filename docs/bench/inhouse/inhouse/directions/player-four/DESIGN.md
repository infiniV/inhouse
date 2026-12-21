# player-four: design

Premise: the page leads with type. A huge mark sits on each screen with the court and the robot beneath it, and a calm grotesque headline sits beside a small mono caption, so the name and the numbers do the work.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 2
- ENERGY 2: the giant mark and numerals are loud, but everything else is calm. There's one accent and no superlatives, so the page reads as an engineering sheet (brief.md), not a launch poster.
- RHYTHM 2: the ground changes from screen to screen (pale hall over the court, then pale, then deep court blue), and the layout changes too (a centred mark, then two split columns, then a pinned elevation). Inside each screen the grid stays strict.
- MOTION 2: there's one 800 ms hero scene, one 700 ms draw-on and the page's one scroll-driven idea. Every piece of motion shows cause and effect, and none of it loops.

## Type
- Two families, both self-hosted from Google Fonts (OFL) in `fonts/`. Nothing loads from a CDN at runtime, so the page opens offline.
  - Archivo (variable: wdth 62-125, wght 100-900) is the grotesque. The mark "P4" is set at wght 620 and wdth 116, letter-spacing -0.055em, `min(40vw, 46svh)` (64vw on mobile). Headlines use wght 500 with tight tracking. Body is 16 to 20px at 1.5 line height.
  - IBM Plex Mono 400/500 is used for captions, dimension labels and moment labels (12 to 15px).
- The scale has few steps: mark or numeral (72 to 320px), split headline (40 to 168px), section headline (36 to 96px), body, mono caption.
- Tabular figures (`tnum`) are on everywhere, and each number sits beside what it measures.
- The headline is two-tone (borrowed from 1X): the name in full tone and the descriptor in the second tone. On screen 2 the headline itself is split into the type object, with "A ball machine feeds." in grey over the machine's plan and "P4 plays back." in ink over P4's plan.

## Colour (tokens.css, OKLCH with hex fallback)
- `--ground` #f0f3f6: page and hall. `--ink` #171e2a: type and the mark (14.9:1). `--ink-2` #5e6570: second tone on ground (5.3:1).
- `--court` #254971: the playing surface, and only that. `--court-deep` #1d3656: the floor around the court and the ground of the elevation. `--on-court-2` #b4c6db: second tone on blue (5.3:1 on court, 7.0:1 on court-deep). White type on court-deep is 10.9:1.
- `--p4` #fb9344: the accent. It means "Cuarto P4" and nothing else: the lidar ring, the racket face, its track, its predicted path, its returns and the fourth square of the wordmark. It's never used for type, buttons or warnings. It reaches 4.1:1 on court and 5.5:1 on court-deep (graphics need 3:1). On the pale ground it's only 2.0:1, so it never sits there except as the robot's own parts.
- Glass, lines, net and shadows reuse ink, ground or court-deep at partial strength. They add no new hue.
- This deliberately avoids the category's palette of neon lime or electric blue on near-black (competitors.md, pattern 2).

## Layout
- First screen (1X and Rivian borrows): the mark is centred over a perspective court computed from the FIP geometry. The top of the far fence is anchored across the mark, so the mark stands in the hall behind the glass. The foot of the net is anchored just above the headline block. The camera is solved from those two anchors at every viewport, so the composition holds at 390, 1440, 1920 and 2560. At every width the court and the floor run to both edges. The headline sits low on the left, the button level with it on the right, and the caption runs along the bottom. On narrow screens the copy sits on a solid court-deep band so no court line runs through the text.
- "It plays back": two plans of the same 10 x 10 m half court, at one size, in two columns (stacked on mobile). The body text sits under P4's column.
- "Off the glass": the intro row comes first. Then the stage (giant numeral plus a full-width side elevation) pins under the nav, and the four captions scroll beneath it. Each caption sits horizontally under the moment it describes, which only applies on desktop. The floor line runs edge to edge at every width.
- No cards, no equal tiles, no pills. The buttons are square-cornered, like the court lines.

## Imagery
- Everything is drawn in code by `scene.js` from facts.md numbers: court 10 x 20 m, service lines 6.95 m from the net, net 0.88 m at the centre and 0.92 m at the posts, ends of 3 m glass plus 1 m fence. P4 is 1.78 m tall with a 0.68 m base and a contact range of 0.15 to 2.70 m.
- The robot is a flat line-and-panel illustration (dark drive base, orange lidar ring, telescoping mast, head with two stereo camera pairs, one arm, an orange racket face). It can't be read as a photograph, and the hero caption says it's drawn in code.
- Two honest exceptions to scale: the ball is drawn at a minimum of 4.5px (hero) and 0.09 m (elevation) so it can be seen, and the glass is drawn 0.18 m thick in the elevation. Court side walls are left out because facts.md gives only the end enclosure.
- The opponent is shown only as a racket outline at contact. There are no people.

## Motion (one easing family, `cubic-bezier(0.2, 0.7, 0.2, 1)` and ease-in-out for travel)
- Hero, an 800 ms scene, plays once after the fonts load: the ball crosses the net and bounces, P4 slides two side-steps (1.2 m), swings and returns it, and the orange return trace holds still. Reduced motion shows that end state at once.
- "It plays back": the feed fan draws from its single point (300 ms), then P4's track draws (400 ms) and each return line leaves as the track reaches its meeting point. This runs once, on entering the viewport.
- "Off the glass" is the page's one scroll-driven idea. Scroll moves the single point through contact, bounce, glass and return. P4's dashed predicted path appears at the bounce, before the ball reaches the glass. P4 rolls back into place, and the 0.15 to 2.70 m reach bracket shows at the hit. The giant numeral changes with each step (240 / 160 / 3 m / 0.15-2.70), and each moment label fades in over 200 ms. Reduced motion or no JS gives one still with all four captions in a row.
- The caption text is never hidden while waiting on motion (craft.md: nothing waits on motion to be read). The storyboard asked for captions to fade in, and that fade is applied to the in-drawing moment labels instead.

## Components
- Nav: a fixed 64px bar with the wordmark (a court plan split in four, fourth square in the P4 accent, plus "Cuarto Robotics"), four links and one ink button. It's transparent over the hero and gains a solid ground and hairline after the first screen. Below 860px the links hide and the button stays.
- Buttons come in two grounds of one shape: ink on pale, pale on blue. All are at least 44px tall.
- Mono caption: a line under a picture, or a label above a caption. It's never set in a box.
- Footer: wordmark, city, the demo address as text (no mailto, per the orchestrator ruling), and the fictional line.

## Known limits
- The full-page screenshot of the scroll version shows the pinned stage at step 1, with the captions spaced down a tall blue band. That band is the scroll distance. `shots/desktop-1440-reduced-motion.png` shows the composed still.
- Nav links and the hero button point to a visible end-of-study note (`#demo` and the others), because those sections are outside this bakeoff.
