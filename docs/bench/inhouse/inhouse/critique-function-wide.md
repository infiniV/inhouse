# Critique: Function check, keyboard and screen reader, wide and ultrawide

Claim tested: "The page works from 320 to 2560 wide, has no dead control, and respects reduced motion."
My angle: a keyboard and screen-reader user, and a visitor at 1024, 1280, 1920, 2560 and 3440x1440, with motion on.

**Verdict: holds.** I found no blocking break. Tab order, focus rings, the skip link, every anchor, the form, its errors, the sent message, the phone menu, reduced motion, every reveal and the pinned "Off the glass" section all work at every width I tested. No width logged a console error. I found eight non-blocking breaks. Most concern wide composition (B2–B4) or what a screen reader hears (B6–B8).

## Method

- I served the project root with `python3 -m http.server 8977` and waited for a 200. I used `agent-browser --session fw`, plus `fwrm` for reduced motion. I set each viewport 15 px wider than the target, and `document.documentElement.clientWidth` came out at exactly 1024, 1280, 1920, 2560 and 3440. I closed both sessions and stopped the server at the end.
- Keyboard: I pressed real `Tab`, `Shift+Tab`, `Enter` and `Escape` keys. After each key I logged `document.activeElement`, its rect, its computed outline and whether it sat under the fixed nav.
- Screen reader: I used Chrome's accessibility tree (`snapshot`). I did not run a real screen reader such as NVDA or VoiceOver, so I have not checked how the announcements actually sound.
- Line lengths: I grouped per-character `Range` rects into rendered lines, then printed the actual lines to check the count (see B4).
- Frames are in `inhouse/shots/function-wide/`.

## What holds (reproduced)

- **Tab order** at 1280: skip link, wordmark, four nav links, header "Book a demo", hero "Book a demo", six form fields, submit, footer wordmark, five footer links, then back to the top. Nothing hidden takes focus. No focusable element sits inside `aria-hidden` or `role=img`. All 21 stops show a 2 px ink ring (`focus-nav-1280.png`).
- **Skip link**: it appears above the nav (z-index 50, `skip-1280.png`). After `Enter`, the next `Tab` lands on the hero button, which is the first control in `main`.
- **Anchor jumps**: I tried the nav links, the header and hero "Book a demo", the footer links and the footer wordmark at 1280, 1920 and 2560. Each section lands at top = 64 px, exactly the nav's bottom edge. The h2 sits 126–193 px below that. The `#demo` jump followed by `Tab` lands on "Your name".
- **Form**:
  - Submitting empty focuses "Your name" with "Please fill out this field."
  - A bad email gives the native "include an '@'" message, 0 courts gives "must be greater than or equal to 1", and no country gives "Please select an item".
  - A valid submit hides the form, shows "Thank you. Your demo will be scheduled within 10 working days.", focuses it with a visible ring, and stays on `#demo` (`form-sent-1280.png`).
  - Every field has a programmatic label.
- **Phone menu** (885 wide): the button reports `aria-expanded` and changes its name to "Close menu". The links take focus only while the menu is open. `Escape` closes it and returns focus to the button. A link closes it and jumps.
- **Landmarks and headings**: banner, two named navs, main, eleven named regions and contentinfo. The outline is one h1, then h2 per section, then h3 inside. There is no skipped level.
- **Reveals with motion on**, at 1920 and 3440: all six scroll reveals go from `armed` to `done` and land on their end state. Landing on `/#team` sets every reveal above it to `done`. Scrolling back up finds the hero at its end state, not at t = 0 (`anchor-land-team-then-top-1920.png`).
- **Pinned "Off the glass"** at 1920 and 3440x1440: it stays pinned (pin top = 0) from p 0.05 to 1.0. Captions and numerals step at 0.30, 0.58 and 0.82, and only the current numeral has opacity 1. The view moves from the whole court to P4's half. At p = 1 P4 is at the strike point and all four captions show (`motion-1920-glass-p*.png`, `motion-3440-glass-p*.png`). Resizing from 1920 to 2560 mid-pin rebuilds with no error.
- **Reduced motion** at 1920 and 3440: no `motion` class, no armed reveal, no pin (`position: relative`, section about 1070 px tall), all four captions at opacity 1, nav transition 0 s (`rm-1920-glass.png`, `rm-3440-glass.png`).
- **No sideways overflow**: `scrollWidth == clientWidth` at every width.
- **No dead control**: every link and button does something. The fallback email is plain text by orchestrator ruling (decisions.md:21–22), so it is not a dead control.

## Breaks

**B1. non-blocking. Shift+Tab through the form hides the field's label under the nav.**
- Steps: at 1280x800, focus the footer wordmark and press `Shift+Tab` twice.
- What happened: "Country" gets focus at top = 64, flush with the fixed nav's bottom edge. Its label sits at 35–58 px, behind the solid nav, and the top of the ring is cut off. "Number of courts" behaves the same way.
- Evidence: `reverse-tab-country-1280.png`.
- Cause: `html { scroll-padding-top: var(--nav-h) }` (`styles.css:24`) aligns the control, not the label above it.
- Fix direction: give `.field input, .field select` a `scroll-margin-top` about the label's height (about 2.5rem).

**B2. non-blocking. At 2560 and 3440 the sections become islands with a wide empty middle.**
- Steps: open `?still` at 2560x1440 and 3440x1440, scroll to each section, and measure the gap between the text column and the drawing.
- What happened: the text columns stop at 36em (about 720 px) while the gaps keep growing. Measured gaps:

| Gap | 1920 | 2560 | 3440 |
|---|---|---|---|
| On court: text to map | 485 | 899 | 1485 |
| Safety: text to plan | 184 | 494 | 934 |
| Demo: form to drawing | 104 | 414 | 854 |

- The hero's copy row spans 2400 px at 2560 and 3280 px at 3440. Its button sits 320 px (2560) and 760 px (3440) from the body text.
- craft.md:32 and checklist line 10 say content "never sits as a small island in a sea of ground". DESIGN.md:42 removes edge bands by having no container, but the columns do not grow to fill the space.
- Evidence: `sec-2560-still-on-court.png`, `sec-2560-still-safety.png`, `sec-3440-still-top.png`, `sec-3440-still-safety.png`, `sec-3440-still-on-court.png`, `sec-3440-still-demo.png`.

**B3. non-blocking. The Lease drawing never grows.**
- Steps: open `?still` at 1920, 2560 and 3440, and measure the bounding box of the `#step-art-2` drawing.
- What happened: the drawing is 122 x 170 px at every width. Its cell is 489 x 348, then 658 x 431, then 899 x 448. At 2560 it is about a fifth of the Demo court beside it.
- Evidence: `sec-2560-still-demo-to-court.png`, `sec-3440-still-demo-to-court.png`.
- R12 covers the icon's form; its size is a separate break at wide widths.

**B4. non-blocking. Body lines run past 80 characters at every desktop width, and one caption reaches 148.**
- Steps: open `?still` at 1920 and print the rendered lines. Lines I measured:
  - `.robot-body` 86 ("racket. Four omnidirectional wheels…")
  - `.plays-body` 86
  - `.demo-body` 83
  - `.team-company` 82
  - `.steps-included` 88 (24 px type in 40em, `styles.css:454`)
- The cause is `.section p { max-width: 36em }` (`styles.css:307`) on 20 px text. robot-body and steps-included are already at 90 and 88 at 1024.
- The safety plan caption (`index.html:175`) has no measure of its own: 93 characters at 1920, 114 at 2560 and 148 at 3440.
- This extends F8 (measured there at 1440) to every width and adds the caption. craft.md:13 sets 55–80.

**B5. non-blocking. Duplicate SVG ids make the glass sheet's mesh borrow the hero's pattern.**
- Steps: load the page and list the duplicate ids. `pattern#mesh` and `pattern#fence` each exist twice, in `#hero-stage` and in `#glass-stage`.
- Source: `defs()` at `drawing.js:113,115` is called by both builds (`main.js:125`, `main.js:387`). `svg .net-mesh { fill: url(#mesh) }` (`styles.css:177–178`) resolves to the first pattern, which is the hero's.
- Result: the glass section's net and fence draw with the light sheet's hairline colour (`--line`, oklch 0.64) at the hero's cell size. Their own patterns would use graphite-3 (oklch 0.38).
- Check: renaming the hero's pattern ids changed 61 pixels inside the glass sheet at 1920 (`dup-pattern-glass-1920-asis.png` vs `dup-pattern-glass-1920-own.png`). The visible effect is small, and the duplicate ids are invalid HTML.
- Fix direction: give each stage its own prefix for pattern ids.

**B6. non-blocking. Screen readers hear each robot figure twice.**
- Steps: snapshot at 1280 and read the robot list.
- What happened: the list items read "1.78m 1.78m standing…", "0.68m 0.68 x 0.68m footprint…" and "4.2m/s 4.2m/s on court…".
- Cause: `.robot-note-key` (`index.html:119–125`) repeats a figure that the sentence after it already states. Above 1100 px the list is visually hidden and exists only for screen readers (`styles.css:322–326`), so there the repeat is pure noise.
- Fix direction: `aria-hidden="true"` on `.robot-note-key`.

**B7. non-blocking. The map's labels are exposed again inside its image.**
- Steps: snapshot at 1280.
- What happened: the image "Map outline of Spain, Portugal and the United Kingdom with three marks: Valencia… Leeds, Glasshouse Padel." has six child paragraphs: "Valencia Cuarto test hall", "Castellón Pista Norte", "Leeds Glasshouse Padel", "Spain", "Portugal", "United Kingdom" (`index.html:273–278`). Chrome's tree keeps them, so a Chrome screen-reader user may hear the places twice.
- Not verified with a real screen reader.
- Fix direction: `aria-hidden="true"` on `.map-label` and `.map-country`.

**B8. non-blocking. The glass drawing's accessible name says "half court" while the wide drawing first shows the whole court.**
- Steps: at 1920 or 3440 with motion on, scroll the pin to p 0.05.
- What happened: the drawing shows both back walls, the far-side contact and the whole 20 m (`motion-1920-glass-p0.05.png`, `motion-3440-glass-p0.05.png`). The label (`index.html:100`) says "Side elevation of Cuarto P4's half court". The half view only arrives at p 0.26–0.40 (motion.md, "view moves to P4's half").
- Fix direction: "the whole court, then P4's half".

**B9. non-blocking, below my wide range (885 wide). Header focus order runs against the visual order.**
- Steps: at 885 wide, press `Tab` from the wordmark.
- What happened: focus goes to "Menu" (x 820), then "Book a demo" (x 694), so it moves right to left.
- Cause: the DOM has the button before the links and the CTA (`index.html:37–47`), while the grid places the CTA in column 2 and the menu in column 3 (`styles.css:600–601`).

## Choices I made

- I report B4 even though F8 exists. F8 measured 1440 and called the long lines column-span choices. My measurements show the same causes at every width and add a 148-character caption at 3440, which is new evidence.
- B2 and B3 are non-blocking. Nothing is lost or unusable, and the drawings still fill their frames at 3440 (hero 3440 x 970, robot 3280 x 1238). The page fails craft.md's wide-composition line, not the function claim.
- I left out known findings, as the brief asks: F5 (blank drawings with JS off), F7/R8 (captions), F12 (DESIGN.md), and R6 (empty graphite on the glass sheet, visible again in `rm-3440-glass.png`).
- I tested the phone menu at 885 wide, outside my range, because "no dead control" covers it.

## Decisions needed

- None. No finding conflicts with an owner order. B2 runs against DESIGN.md:42's no-container choice, but DESIGN.md is a design document, not an order, so the fix direction stays with the builder.
