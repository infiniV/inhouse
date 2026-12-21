# Critique, gate 3 (hero), auto mode

**Verdict: FAIL**, for one reason: at 320 wide on a short phone, the first screen shows no primary action.

Method: I served the project root with `python3 -m http.server 8950` and captured it with `agent-browser --session gate3`. Each viewport was 15 px wider than the target, so after the headless scrollbar the layout width is exactly 320, 390, 1440, 1920 or 2560 (`clientWidth` checked each time). The frames are in `inhouse/shots/gate3/`. Server stopped and session closed at the end.

## Blocking

1. **No primary action visible on the first screen at 320 × 568 and 320 × 640.** Owner: code, `styles.css`.
   - Below 360 px, `styles.css:364-367` hides the nav's "Book a demo" and moves it into the menu.
   - At 320 wide the hero's own button sits at y 688–740 (measured). That is below a 568 or 640 px fold, partly because of the `min-height: max(100svh, 44rem)` at `styles.css:352`.
   - Frames: `hero-320-568.png`, `hero-320-640.png` (no button in view); `menu-320.png` (the action appears only after opening the menu).
   - The rule this breaks, craft.md First screen: "One primary action … is visible without scrolling."
   - Fix direction (the builder's choice): keep a demo button in the bar at ≤359 px (for example, show the wordmark as its mark only), or bring the hero copy and button above a 568 px fold.

## Delivery checklist (hero, nav, footer)

| # | Line | Result | Proof |
|---|---|---|---|
| 1 | First screen is one full-bleed picture at 390, 1440, 1920, 2560 | PASS | `hero-390-844.png`, `hero-1440-900.png`, `hero-1920-1080.png`, `hero-2560-1440.png`. Stage measured left 0, width equal to the viewport at every width. The court elevation runs edge to edge, with neighbouring courts cropped at both sides. |
| 2 | From the frames alone: the deliverable, for its audience, asking its primary action | PASS at 390+; FAIL at 320 short | The headline "Cuarto P4. The fourth player for your courts.", the robot with a racket on a court, and "Book a demo" all read inside five seconds. At 320 × 568 the ask is not in view (see Blocking 1). |
| 3 | Copy answers "why am I shown this?" | PASS | `index.html:59-61` matches story.md First screen word for word. |
| 4 | Every claim, number and name is in facts.md | PASS | The drawing's numbers 10 m, 3 m, 1 m, 0.88 m and 1.78 m (`main.js:111-114,166`), the caption's "10 x 20 m", "Valencia, Spain", demo@cuartorobotics.com and the fictional line (`index.html:166-177`) are all in facts.md. The head says "free demo", which is in facts.md. |
| 5 | No dashboard of small equal tiles | PASS | Hero frames. |
| 6 | Every colour from tokens.css, one meaning each | PASS | No colour literals in `drawing.js`, `main.js` or `styles.css`. Everything goes through `--d-*` roles (`styles.css:127-141`) to tokens. `favicon.svg` and `theme-color` (`index.html:8`) repeat the token hex values. Accent use: P4's grip, P4's return and P4's square on the key plan only. The bounce tick is re-stroked in ink (`main.js:163`). |
| 7 | Contrast of real pixels | PASS | Sampled from `hero-1440-900.png`. Headline second tone, caption, nav links and dimension labels: #645e58 on #efeae3 = 5.34:1. Labels over the drawing sit on a stone knock-out ("0.88 m" and "3 m" 5.34:1; "1.78 m" 13.95:1). Body text 13.95:1. Button text on ink 13.95:1. |
| 8 | No convincing fake; placeholders visible | PASS | A line drawing in drafting style. The caption says "drawn in code to scale". The fictional line is in the footer (`footer-1440.png`). |
| 9 | No figure numbers, decorative dots or ornamental grids | PASS | The mesh is the real net and fence (DESIGN.md Imagery). |
| 10 | Wide frames composed, no island, no edge bands | PASS | `hero-1920-1080.png`, `hero-2560-1440.png`: the drawing grows to 664 and 970 px tall and fills the width. No max-width container. |
| 11 | No horizontal overflow from 320; tap targets ≥44 px | PASS | scrollWidth equals clientWidth at 320, 390, 1440, 1920 and 2560. Measured heights: nav button 44, menu button 44 × 44, menu links 52, hero button 52 (58 at 2560), wordmark 44, footer links 44. |
| 12 | Every reveal is in motion.md; reduced motion shows the end state | PASS | Measured in the browser: 51 renders of `#h-dyn` over 810 ms, starting after fonts are ready plus 350 ms, then no further change (no loop). Keyframes match motion.md: steps at t 0.06–0.30 and 0.32–0.56, bounce at 0.40, contact at 0.60 (`main.js:31,39-41,45-50`). With reduced motion emulated (`matchMedia` true), the scene renders t = 0.6 with P4 at the ball (`hero-1440-reduced.png`, `hero-390-reduced.png`). The nav ground switches to stone after the hero at 200 ms (`styles.css:89-91`, `nav-solid-1440.png`), and the switch is instant under reduced motion (`styles.css:388`). |
| 13 | Motion works as served | PASS | There is no build step (O2). Checked on the static server. |
| 14 | No slop tell | PASS | No gradient. One button in the hero, plus the same action in the nav. No eyebrow, no badges, no icon set. No banned words. |
| 15 | No rule or order broken | PASS | rules.md: single page, fictional line present. O1: everything is drawn in code. O2: static server works. O4: nothing deployed or bought. O3 covers full-page shots for the final stage and does not apply to this gate. |
| — | Console clean | PASS | `agent-browser console` and `errors` were empty after every load. |
| — | Head: title, description, og:image, favicon | PASS | `index.html:6,7,13,18`. Both files return 200. |
| — | Phone menu | PASS | `menu-390.png`, `menu-320.png`. aria-expanded toggles, Escape closes it and returns focus to the button, and every anchor resolves. |
| — | Contact sheet vs approved plan | PASS | All 18 items on `inhouse/assets-sheet.png` are rows of the plan in `inhouse/assets.md` (P4 elevations and plan, wordmark and favicon, the court elevations and plans, key plan, gripper, turf wheel, reach envelope, safety plan, pilot bar, booking row, demo strip, map, og image). Nothing on the sheet is off the plan. |
| — | Follows DESIGN.md and tokens.css | PASS with notes | Layout, type families, scale, colour roles, button and nav all match. Notes 2 and 3 below are stale lines in DESIGN.md, not defects in the code. |

## Non-blocking findings

1. **`?still` does not match reduced motion for the hero.** Owner: code, `main.js:175-178`. motion.md says "`?still` renders exactly what reduced motion renders". Under `?still` the hero plays to t = 1 (`hero-1440-still.png`, return line drawn); under reduced motion it renders t = 0.6. Fix: treat `STILL` like `reduced()` in `play()`.
2. **DESIGN.md is stale on display tracking.** Owner: DESIGN.md. It says −0.032 to −0.038em, while the code uses −0.022em (`styles.css:213`). That loosening was ordered at gate 2 ("display tracking too tight"), so DESIGN.md should be updated, not the code.
3. **DESIGN.md and motion.md are stale on the phone nav.** Owner: DESIGN.md. Both say the nav is transparent over the hero. On phones (≤720 px) it is solid at all times (`styles.css:347`). This was also ordered at gate 2 (a fence post was cutting the wordmark).
4. **With JS off, the hero has no picture.** The stage is filled at runtime by `drawing.js`. motion.md says "With JS off, the page shows every end state", and for the hero that end state is empty. The base direction works this way. Recorded here, not blocking.

## Choices I made

- **320 width.** I judged it at 320 × 568 (the smallest common 320-wide phone) and at 320 × 640. Reason: the brief asks for 320, and craft.md requires the action without scrolling. At 320 × 844 the hero button is in view (`menu-320.png` shows the page underneath).
- **Hero timing.** I measured it with a MutationObserver on `#h-dyn` instead of trusting the code. Reason: the brief says to check it myself.

## Decisions needed

- **Production domain for the share image.** `og:image` is a relative path (`index.html:13`), and most link scrapers need an absolute URL. The demo domain is not owned (state.md). The owner must choose a domain before the tag can be made absolute. Placeholder: the relative path stays.
- **Demo email domain** (already open in state.md): demo@cuartorobotics.com is not owned, and the form sends nothing.
