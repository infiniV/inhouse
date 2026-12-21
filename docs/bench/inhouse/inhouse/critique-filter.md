# Critique, gate 4 (Filter and Finish), auto full

**Verdict: FAIL.** The goal test passes and the gate 3 finding is fixed. Four craft.md checklist lines fail on measured evidence:

1. **Line 15, order O3 not met.** `shots/desktop-1440.png` and `shots/mobile-390.png` do not exist in the run folder (F1).
2. **Line 7, controls under 3:1.** The form field borders measure 2.81:1 against the stone ground (F2).
3. **Line 11, tap targets under 44 px.** The "Team" link is 37–40 px wide in the nav and in the footer (F3).
4. **Line 6, accent has a second meaning.** The keyboard focus ring is drawn in the P4 accent (F4).

Each fix is a line or two of CSS, or a file copy. Nothing in the story, the direction or the motion needs to change.

Method. I served the project root with `python3 -m http.server 8961` and used `agent-browser --session critic4`. Each viewport was set 15 px wider than the target, and `document.documentElement.clientWidth` came out at exactly 320, 390, 1024, 1440, 1920 and 2560. My own frames are in `inhouse/shots/critic/`. Pixel colours were read from the PNGs with ImageMagick, and contrast was computed with the WCAG formula. At the end I closed the session and stopped the server.

## Goal test (from the frames, before reading goal.md or the code)

- **What it is:** a one-page product site for Cuarto P4, a padel robot that takes the fourth place in a doubles match.
- **For whom:** padel club owners and managers (and their coaches) who want to fill quiet court hours.
- **What it asks:** book a free demo of the robot at their club.

goal.md says: Deliverable is a single home page for the company, and the frames show exactly that. Audience is club owners and academy head coaches, plus serious amateurs; the page addresses clubs and coaches throughout, and players through Rally, Match and the session report. Primary action is to book a demo at their club, and "Book a demo" is in the nav on every screen, in the hero and on the form. Not: a pitch deck, investor page, shop, ball-launcher page or multi-page site. It is none of these: there is no cart or price-led retail block, "A ball machine feeds. P4 plays back." argues against being a launcher, and the anchors are all on one page. **PASS.**

## Gate 3 blocking finding, re-tested

**Fixed.** Below 360 px the wordmark shows only its mark (`styles.css:687-693`), so the nav keeps "Book a demo".

- 320 × 568: nav button box at (139, 10, 113 × 44), fully in view. Frame: `shots/critic/hero-320-568.png`.
- 320 × 640: the same box. Frame: `shots/critic/hero-320-640.png`.
- 359/360 × 667 and 390 × 844: nav button in view. At 390 the hero button is also in view (y 764–816). Frames: `hero-359-667.png`, `hero-360-667.png`, `hero-390-844.png`.

## Delivery checklist (craft.md)

| # | Line | Result | Evidence |
|---|---|---|---|
| 1 | First screen is one full-bleed picture at 390, 1440, 1920, 2560 | PASS | `shots/390/first-screen.png`, `shots/1440/first-screen.png`, `shots/1920/first-screen.png`, `shots/2560/first-screen.png`. The court elevation runs edge to edge, with neighbouring courts cropped at both sides, and P4 and the ball's path are the focal point. |
| 2 | From the frames: the deliverable, for its audience, asking its primary action | PASS | See the goal test. Also true at 320 now (gate 3 re-test). |
| 3 | Every screen answers "why am I shown this?" | PASS | Each screen's copy matches its story.md `Copy:` lines. A script compared every `Copy:` line in story.md with the page text, and all are present. The only "miss" was the For clubs second paragraph, which the page splits into the two figure lines (`index.html:190,194`) word for word. |
| 4 | Every claim, number and name is in facts.md | PASS | Body copy, headings, figures, the booking row, map labels, and every SVG label read from the live DOM at 1440 and 390 (10 m, 3 m, 1 m, 0.88 m, 6.95 m, 0.15 m, 2.70 m, 1.78 m, 20 m, 45.5 cm, 26 cm, holes 9–13 mm, 1.5 m, 0.3 m stop, 36 months, 2 x 3 h, 24 balls, 105 km/h, 30 s, 4.2 m/s, 0.68 m) all trace to facts.md lines. The Playtomic counts (19.4 million, 58,300) are named as Playtomic's, as brief.md requires. FIP's 35 million is absent. |
| 5 | No dashboard of small equal tiles | PASS | Four modes gives the Fourth Player plan cols 1–8 and puts Match and Rally/Drill in one text column (`shots/1440/four-ways-to-play.png`). The figures are one 38 / 14 pair at 192 px. The steps strip is 1.75fr / 1fr / 0.9fr (`styles.css:439`). |
| 6 | Every colour from tokens.css, one meaning each | **FAIL** | There are no colour literals in `styles.css`, `main.js` or `drawing.js`. Everything goes through `--d-*` roles to tokens (`styles.css:127-141`). But `:focus-visible { outline: 2px solid var(--accent) }` (`styles.css:46`) makes the accent mean "keyboard focus". The computed outline is `oklch(0.6 0.17 38)` on the focused wordmark (`shots/critic/focus-ring-1440-crop.png`). DESIGN.md:31 says the accent is "Cuarto P4 and only P4". Form fields already use an ink focus ring (`styles.css:539`), so the site uses two focus colours. See F4. |
| 7 | Body text ≥ 4.5:1, large text and controls ≥ 3:1 | **FAIL** | Text passes. ink-2 on stone is 5.34, ink-2 on stone-2 (steps panel) 4.74, ink-2 on paper 5.88, stone-dim on ink 7.77, stone on ink 13.95, button text 13.95. Controls fail: the form field border reads as pixel `srgb(145,139,133)` = `--line` at (53, 486) and (200, 460) of `shots/1440/book-a-demo.png`, with the stone ground `srgb(239,234,227)` outside it, giving **2.81:1** (3.10 against the paper fill inside). The border is the only thing that marks the field on the stone ground. See F2. |
| 8 | No convincing fake; placeholders visible | PASS | Every drawing reads as a drafting-style line illustration. Captions say so ("drawn in code to scale", `index.html:56`; "The form of the parts is illustrative", `index.html:126`). The fictional line is in the footer (`index.html:385`) and on the share image. The map is Natural Earth, credited at `index.html:281`. |
| 9 | No figure numbers, decorative dots, ornamental grids | PASS | grep finds no "Fig." The mesh patterns are the real net and fence. Dots on plans are players, contacts and pilot locations. |
| 10 | Wide frames composed, no island, no edge bands | PASS | `shots/1920/*.png` and `shots/2560/*.png`. Drawings are fitted in metres to their frames. At 2560 the hero court spans 2000 px and the plans about 760 px each. Body text caps at 20 px, headings grow, and there is no max-width container or edge band (stage widths equal the viewport). |
| 11 | No horizontal overflow from 320; tap targets ≥ 44 px | **FAIL** | No overflow: scrollWidth equals clientWidth at 320, 390, 1024, 1440, 1920 and 2560. Tap targets: the nav "Team" link measures **37 × 44** at 1024 and 1440 and 40 × 44 at 1920. The footer "Team" link measures **40 × 44** at 320 and 390. Every other control is at least 44 in both dimensions (nav button 113–116 × 44, menu 44 × 44, hero button 150 × 52, fields 52 high). The links have no min-width (`styles.css:102-107`, `565-569`). The nav links show from 961 px, which covers tablets in landscape. See F3. |
| 12 | Every reveal is in motion.md; reduced motion shows the end state | PASS | Six scroll reveals arm on load (`robot-sheet`, `plan-fourth`, `plan-safe`, `booking-row`, `steps-strip`, `map-pilots` all `armed`) and are all `done` after a full scroll. The hero return line is drawn after 1.6 s. With reduced motion emulated: there is no `html.motion`, no reveal is armed, `.glass` is 996 px tall with no pin, all four captions and numerals have opacity 1, and the hero renders t = 0.6 with P4 at the ball (`shots/critic/reduced-1440-hero.png`, `reduced-1440-glass.png`). Durations in CSS match motion.md (`styles.css:739-786`). Gate 3 non-blocking 1 (`?still` ≠ reduced) is fixed (`main.js:16,192`). |
| 13 | Motion and media work in the production build | PASS | There is no build step (O2). Every check above ran on the static server. |
| 14 | No slop tell | PASS | No gradient hero, no eyebrows, no icon set, no badges, and no banned words (grep). There is one action per screen (nav plus one in-section button). Sections differ in ground (stone, graphite, stone-2), height (100svh, 420svh pinned, others content-height) and layout. |
| 15 | No rule or order broken | **FAIL** | rules.md: single page, fictional line present, and every detail invented. O1: everything is drawn in code, and the PNG share image is exported from our own SVG (decisions.md ruling). O2: the page opens from `python3 -m http.server`. O4: nothing deployed, pushed or bought. **O3 (open): `shots/desktop-1440.png` and `shots/mobile-390.png` do not exist** (`ls shots` gives "No such file or directory"). Full-page `?still` captures exist only at `inhouse/shots/1440/full-still.png` and `inhouse/shots/390/full-still.png`. See F1. |

## Finish

| Item | Result | Evidence |
|---|---|---|
| Build passes (static, no build step) | PASS | All files return 200: index.html (37 KB), styles.css, tokens.css, main.js, drawing.js, three fonts, favicon.svg and og-image.png. |
| Console clean | PASS | `agent-browser console` and `errors` were empty after loading and scrolling at 320, 390, 1440 and 2560, after submitting the form, and on 404.html. |
| Title, description, share image, favicon | PASS | `index.html:6,7,13-17,18`. og-image.png is 1200 × 630 (header read), shows the hero, headline, wordmark and fictional line, and has og:image:alt. The og:image path is relative, which is a decision for the owner (below). |
| 404 page | PASS (note) | `404.html` renders cleanly at 390 (`shots/critic/404-390.png`) with a title, noindex, the fictional line and a way home. Note: `python3 -m http.server` serves its own 404 for unknown paths, so 404.html applies only on a host configured to use it. It also loads `tokens.css?v=5` and `styles.css?v=5`, while index uses v=6 (F10). |
| Every image has alt / role=img + aria-label | PASS | There is no `<img>`. All 11 `[role=img]` stages have an aria-label. Every other SVG is inside `aria-hidden` (0 exposed SVGs, counted in the DOM). |
| Contact route works | PASS | Submitting empty leaves the form shown with 6 `:invalid` fields. Submitting a filled form hides the form and shows "Thank you. Your demo will be scheduled within 10 working days." (story.md word for word), with focus moved to it. `network requests` captured nothing, there are 0 `mailto:` links, and the URL is unchanged (`shots/critic/demo-sent-1440.png`). The email shows as plain text, per the orchestrator ruling. |
| Heavy hero: weight budget and fallback | PASS (not heavy) | The hero is an SVG drawn at runtime with no image or video. Total transfer is about 273 KB uncompressed (HTML 37, CSS 41, JS 75, fonts 120). With JS off the hero and the other seven drawings are empty (F5), which is not a weight problem. |

## Findings

- **F1. blocking.** O3's full-page screenshots are missing. The order asks for `shots/desktop-1440.png` (1440 wide) and `shots/mobile-390.png` (390 wide), taken from the local server after fonts and animations settle. Neither exists. The equivalent captures sit at `inhouse/shots/1440/full-still.png` and `inhouse/shots/390/full-still.png`. Fix: capture or copy them to the paths the order names. **Owner:** the orchestrator's capture step; no file in the SKILL.md feedback table owns it, and the code is not at fault.
- **F2. blocking.** The form field borders are 2.81:1 against the ground. `.field input, .field select` use `border: 1px solid var(--line)` (`styles.css:530`). Measured `#918b85` on `#efeae3` is 2.81:1 (`shots/1440/book-a-demo.png`, pixels (53, 486) and (200, 460)). DESIGN.md:30 also limits `line` to "extension lines and mesh only". Fix direction: border in `--ink-2` (5.34:1) or `--ink`. **Owner:** code, so a fresh page builder.
- **F3. blocking.** The "Team" link is narrower than 44 px: 37 × 44 in the nav at 1024 and 1440, 40 × 44 at 1920, and 40 × 44 in the footer at 320 and 390 (DOM measurement). Fix direction: `min-width: 44px` (centred) on `.nav-links a` and `.footer-links a` (`styles.css:102-107`, `565-569`). **Owner:** code, so a fresh page builder.
- **F4. blocking.** The accent doubles as the focus ring. `:focus-visible { outline: 2px solid var(--accent) }` (`styles.css:46`) gives the P4 accent a second meaning, which conflicts with DESIGN.md:31, and fields already use an ink ring (`styles.css:539`). Frame: `shots/critic/focus-ring-1440-crop.png`. Fix direction: one ink focus ring site-wide (stone on the graphite sheets). **Owner:** code, so a fresh page builder.
- **F5. non-blocking.** With JS off, all eight drawings are empty. The hero, the plans, the robot, Four modes, Safety, Steps and the demo court are built by `drawing.js`, so with JS off their frames are blank and their captions describe nothing ("drawn in code to scale" under empty space: `inhouse/shots/motion/jsoff-1440-full.png`). motion.md says "With JS off, the page shows every end state". The base already worked this way (gate 3 non-blocking 4). The cheapest fallback for the hero is a `<noscript>` poster from `assets/og-image.png`'s artwork. **Owner:** code, so a fresh page builder.
- **F6. non-blocking.** A number is split from its unit. At 1440 the demo body breaks "within 10" / "m of that court" (`index.html:315`, `shots/critic/demo-sent-1440.png`). craft.md Type: numbers sit next to what they measure. Fix: non-breaking spaces between figures and units in body copy. **Owner:** code, so a fresh page builder.
- **F7. non-blocking.** Caption copy is not in story.md, and one fact is stated twice. Four figure captions written in the build carry disclaimer-style lines: "The form of the parts is illustrative" (`index.html:126`), "the grip design is illustrative" (`:133`), "The lap is drawn round P4's own half, because it never crosses the net; P4's position and the person are illustrative" (`:175`), and "Drawing of a booking, not a real booking system. The club sets the add-on price and keeps it." (`:214`). The last repeats `index.html:184` ("The club sets that price and keeps the revenue"). craft.md requires reconstructions to be labelled, but also says to state a fact once and not to write copy that reads like an audit. Story should own these lines in a shorter form. **Owner:** story.md.
- **F8. non-blocking.** Some measures fall outside 55–80 characters at 1440: Match and Rally/Drill 39, the closing line 39, steps 2 and 3 at 40 and 43, the two club paragraphs 83 and 84, and the market line 81 (computed from width and average glyph width). Most body copy sits at 51–80. These are column-span choices. **Owner:** DESIGN.md / tokens.css.
- **F9. non-blocking.** Accent on court green is 1.10:1 in luminance. P4's track (It plays back), the calibration lap and the lidar ring (Safety) differ from the turf by hue alone. In a deuteranopia simulation the track stays visible as olive on grey (`shots/critic/sim-deutan-1440-it-plays-back.png`, `sim-deutan-1440-safe.png`), so it is not lost. But the screen's point ("the difference the screen is about is a colour difference", DESIGN.md) rests on hue. A paper casing under the accent stroke would add luminance contrast. **Owner:** DESIGN.md / tokens.css.
- **F10. non-blocking.** 404 housekeeping: `404.html:12-13` loads `?v=5` assets against index's `?v=6`. The static dev server does not route unknown paths to 404.html, which needs host configuration at deploy time. **Owner:** code, so a fresh page builder.
- **F11. non-blocking.** At 390 the "United Kingdom" map label sits across the English east coastline (`shots/390/on-court-now.png`, around x 566–667, y 696). It is legible, but it is the only label that crosses an outline. **Owner:** code, so a fresh page builder.
- **F12. non-blocking.** DESIGN.md is still stale, as found at gate 3. It says headline tracking is −0.032 to −0.038em (DESIGN.md:16), while the code uses −0.022em (`styles.css:213`, ordered at gate 2). It says the nav is "transparent over the hero" (DESIGN.md:64), but on phones it is solid (`styles.css:649`). Update the document, not the code. **Owner:** DESIGN.md / tokens.css.

## Choices I made

- **Gate 4 verdict.** I failed the gate on the four checklist lines, even though the goal test passes. Reason: the brief defines blocking as failing a craft.md checklist line. Each failure is measured, not a matter of taste.
- **"Controls ≥ 3:1"** means the boundary that identifies a control against its ground (WCAG 1.4.11). I measured the field border against the stone outside it.
- **"Tap targets ≥ 44px"** means both dimensions. The links pass WCAG 2.5.8 (24 px) but not craft.md's 44.
- **O3 counts as broken at this head**, not deferred. Reason: the page is finished, and gate 3 explicitly deferred O3 "for the final stage".
- **Not heavy.** I judged the SVG hero not "heavy" under the Finish item, because it has no raster or video and the whole page is about 273 KB.

## Decisions needed

- **Production domain for the share image.** `og:image` is a relative path (`index.html:13`). Most scrapers need an absolute URL, and the run owns no domain. Placeholder: the relative path stays.
- **Demo email domain.** demo@cuartorobotics.com is on a domain the run does not own. The form confirms on the page and sends nothing (orchestrator ruling). The owner decides whether a real address and endpoint replace it before anything is published.
