# Critique, Function check: small phones, reduced motion, slow connection

**Claim:** "The page works from 320 to 2560 wide, has no dead control, and respects reduced motion."
**Verdict: broken.** Reduced motion is respected: nothing moves and nothing is hidden. But four breaks would reach a real visitor on a phone in landscape or a tablet. (1) The pinned Off the glass point plays almost entirely below the fold on landscape phones. (2) The Off the glass captions overlap each other at every width from 721 to about 1100 px, with reduced motion on or off. (3) The pilot map's labels come loose from the map and overlap on landscape phones. (4) The bar's "Book a demo" leaves the open phone menu covering the demo section.

## Method

- Served the project root with `python3 -m http.server 8971`. Used `agent-browser --session fnphone` with each viewport 15 px wider than the target, so `clientWidth` came out at exactly 320, 375, 390, 414, 568, 720, 740, 768, 820, 844, 915, 932, 1024, 1280, 1366 and 1440.
- Turned reduced motion on with `set media light reduced-motion` and checked it with `matchMedia` (true, and no `html.motion`). Tested the landscape pin again with reduced motion off, because the claim covers every visitor.
- Simulated a slow connection with a small delay server kept outside the project (`/tmp`). One run held `.js` back for 150 s, which shows the page before JS arrives. Another held `.woff2` back for 8 s, and an observer script added to the served HTML timed when the hero SVG appeared. No project file was changed.
- Frames are in `inhouse/shots/function-phone/`. Prefix `rm-` means reduced motion, `motion-` means motion on, `slowjs-` means JS held back. At the end I closed the session and stopped all servers.

## Blocking

**B1. On landscape phones the pinned point plays below the fold (motion on).**
Steps: 568 × 320 or 844 × 390, reduced motion off, scroll into "It reads the glass".
What happens: `.glass-pin` has `min-height: 36rem` (576 px, `styles.css:254`) and is sticky at `top: 0` (`styles.css:253`), so it is taller than the viewport. It sticks with its lower half off screen.
- 568 × 320: the stage sits at y 210–446 and the caption at y 454+ for every p from 0.05 to 0.45. Only the top 110 px of the drawing shows: the fence and the ball's arc, with no ball at the floor, no P4 and no caption. The pin lets go at p ≈ 0.75 (1344 − 576 = 768 of the 1024 px span). So captions 0, 1 and 2 never come on screen while they are the current one. Only step 3 is seen.
- 844 × 390: the stage is at y 275–543 in a 390 px viewport, so the ball, P4 and the floor are below the fold through steps 0–2.
- The short-phone rule (`styles.css:688-693`) needs `max-width: 720px` and does not lift the 36rem minimum.
Evidence: `motion-568x320-pin-p0.05.png`, `motion-568x320-pin-p0.45.png`, `motion-844x390-pin-p0.45.png`, `motion-844x390-pin-p0.7.png`. Portrait 320 × 568 and 375 × 667 are fine: the caption ends at y 550 and 622 (`motion-320x568-pin-p0.9.png`).
Fix direction: let the pin fit the viewport (`min-height: 0` when `max-height` is under about 600 px), or drop the pin and use the still when the viewport is shorter than the pin.

**B2. The Off the glass captions overlap from 721 to about 1100 px wide, with reduced motion on and off.**
Steps: 768 × 1024, 844 × 390, 720 × 1280 or 1024 × 600, reduced motion on, scroll to "It reads the glass".
What happens: the stacked phone layout applies only at ≤720 px (`styles.css:809-814`, and `main.js:417` `window.innerWidth <= 720`). Above that, all four captions are placed absolutely from metre anchors (`main.js:415`). Each is `clamp(15rem, 20vw, 27rem)` wide (`styles.css:268`). Caption 2 (`[7.15, 2.9, right]`) runs into caption 3 (`[9.85, 4.4, right]`). The text "The return is decided within 160 milliseconds of your contact." prints over "…must be returned before its second bounce." and over the "2.70 m" label.
Measured caption 2 / caption 3 overlap (px, x × y): 720 → 112 × 43; 740 × 360 → 115 × 45; 768 × 1024 → 104 × 39; 820 × 1180 → 94 × 35; 844 × 390 → 105 × 42; 915 × 412 → 97 × 39; 932 × 430 → 91 × 35; 1024 × 600 and 1024 × 1366 → 58 × 19. None at 1280, 1366 or 1440, which is why the gate 4 check at 1440 missed it. At 844 × 390 the fourth caption also runs 5 px past the bottom of the section, onto the Robot section's border (caption bottom 304 against section bottom 299.6).
With motion on, the same pair overlaps once step 3 shows all four captions (`motion-844x390-pin-p0.95.png`).
Evidence: `rm-768x1024-glass.png`, `rm-844x390-glass-b.png`, `rm-844x390-glass-c.png`.
Fix direction: move the ≤720 stacked layout up to the width where the anchored captions stop colliding (about 1100), or anchor caption 2 below the prediction instead of beside caption 3.

**B3. The pilot map labels come loose from the map and overlap on landscape phones.**
Steps: 568 × 320 or 844 × 390, scroll to "Two pilot clubs since 2025."
What happens: `.map-pilots` is `width: 100%; aspect-ratio: 352/690; max-height: 82svh` (`styles.css:472`). On a short screen the height is capped (262 px at 568 × 320, 320 px at 844 × 390) but the width stays at 304 px. The SVG uses `meet` (`index.html:265`), so the drawn map shrinks and centres in the box. The labels, though, are placed by percentage of the box (`index.html:279-284`), so they no longer sit by their places.
- "Castellón / Pista Norte" (y 253–285) overlaps "Valencia / Cuarto test hall" (y 271–304) at 568 × 320, and the two names print over each other. At 844 × 390 the same pair sits at y 312–344 and 334–367.
- "Portugal" floats off the coast.
Evidence: `rm-568x320-map.png`, `rm-844x390-map.png`. Portrait 320 × 568 is fine (map 280 × 466, labels clear).
Fix direction: size the map box by its aspect ratio (`width: auto; height: min(…)`) so the box and the drawn map stay the same size, or place the labels from SVG coordinates.

**B4. The bar's "Book a demo" leaves the phone menu open over the demo section.**
Steps: 320 × 568 (any width ≤960). Tap the menu, then tap "Book a demo" in the bar beside it.
What happens: the page jumps to `#demo`, but the menu stays open (`data-open="true"`). Its panel (y 63–296) covers the headline "Book a free demo at your club." (y 145–215) and the top of the demo copy. The menu closes only for links inside `.nav-links` (`main.js:974`), and the outside-click handler ignores clicks inside the nav (`main.js:976`). The bar button (`index.html:53`) is inside the nav, and it is the menu's only route to the demo, because the menu's own demo link is hidden (`styles.css:111`).
Evidence: `rm-320x568-menu-open-then-bar-demo.png`.
Fix direction: close the menu on any `a[href^="#"]` click inside `.nav`.

## Non-blocking

**N1. Every drawing waits for the web fonts (slow connection).** `buildAll()` runs only inside `document.fonts.ready.then` (`main.js:1052-1055`). With the fonts held back 8 s and everything else instant, text painted at 160 ms (FCP) but the hero SVG appeared at 8,099 ms, just after fonts were ready (8,075 ms). Until then the first screen is an empty frame captioned "drawn in code to scale". In practice the delay past JS is small, because Archivo (90 KB) and the scripts (75 KB) load in parallel. This is not F5: JS is running here.
**N2. The phone menu button is dead before JS arrives.** With scripts held back, `.nav-menu` shows (`styles.css:600`, no `html:not(.js)` rule), and tapping it does nothing (`data-open` stays false, links stay `display: none`). The page paints and can be used for as long as the scripts take. Evidence: `slowjs-320x568-menu-tapped.png`.
**N3. Submitting the form before JS arrives loses the entry and puts it in the URL.** The form is `action="#demo" method="get"` (`index.html:322`). With scripts held back, a valid submit reloads to `/?name=Ana+Test&club=…&email=ana%40example.org&courts=4&country=Spain#demo`. The form comes back empty with no message, and the email is left in history and server logs. Evidence: `slowjs-320x568-form-submitted.png`.
**N4. The first invalid field's label is hidden under the nav.** At 320 × 568, submitting an empty form focuses "Your name" with the input at y 64, flush with the nav's bottom. Its label sits at y 35, under the fixed bar, and the top of the focus ring is clipped. `scroll-padding-top: var(--nav-h)` (`styles.css:24`) clears the input but not its label. Evidence: `rm-320x568-form-empty-submit.png`.
**N5. Tabbing past the open menu hides focus.** At 568 × 320 with the menu open, Tab goes through the four links and the bar button, then to the hero "Book a demo" (y 166–218) and the name field (y 166–218). Both are behind the still-open panel (y 63–296). Nothing closes the menu when focus leaves it.
**N6. The reduced-motion still cuts the back wall's labels.** At 320, 375 and 414 the glass still puts "3 m" and "1 m" at x 308–330, 359–381 and 395–417, past the right edge, so only "3" and "1" show (`main.js:377-378`, view `main.js:324`). Those are the 3 m glass and 1 m fence the step 2 caption cites. Evidence: `rm-320x568-glass-a.png`.
**N7. A stray "m" sits on the hero's left edge at 375.** The net's "0.88 m" label is cut at x −35 to 9 by the phone crop (`main.js:73`, `main.js:120`). Evidence: `rm-375x667-first.png`, left edge at y ≈ 262.

## What held

- **No horizontal overflow and no clipped HTML text.** `scrollWidth` equals `clientWidth` at 320 × 568, 375 × 667, 414 × 896, 568 × 320 and 844 × 390. No HTML text box crosses the viewport, and no SVG labels overlap each other at 320, 568 or 844.
- **Tap targets.** None is under 44 px in either dimension at those five viewports.
- **Reduced motion.** After a full scroll with reduced motion on there is no `html.motion`, no element has a transition or an animation, no element has opacity under 0.05, and no `data-reveal` is set. The hero renders t = 0.6. There is no pin, and all four numerals and captions show (`rm-320x568-glass-a/b.png`).
- **Phone menu.** It opens with `aria-expanded="true"`. Tab moves into the links, and Escape closes the menu and returns focus to the button. Each link closes the menu and lands its section at the nav's bottom (y 64), with the h2 at y 147 at 568 × 320. The open panel fits 568 × 320 (y 63–296).
- **Links and buttons.** All 15 links point to ids that exist (`#main`, `#top`, `#robot`, `#on-court`, `#clubs`, `#team`, `#demo`), and both buttons act.
- **Demo form.** Submitting empty keeps the form, with 6 `:invalid` fields. A valid submit hides the form and shows "Thank you. Your demo will be scheduled within 10 working days." with focus on it, the message at y 64–205, below the nav, the URL unchanged and no overflow (`rm-320x568-form-sent.png`).

Not re-reported: F5 (blank drawings with JS off), F7/R8 (captions), F12 (DESIGN.md).

## Choices I made

- **Blocking** means a visitor using an ordinary device in an ordinary way meets it: a landscape phone, a tablet, or tapping the button next to the open menu. **Non-blocking** means it needs JS to be missing or slow, a keyboard on a phone, or it is a cosmetic fragment.
- **Landscape pin tested with motion on.** My angle is reduced motion, but the claim covers 320–2560 for every visitor, and with reduced motion the pin does not exist.
- **Slow connection simulated by delay.** agent-browser has no throttle, so I delayed one resource type at a time with a local delay server. Each effect can then be pinned to one cause.
- **B2 reported beyond phones (720–1100).** It is the same bug, and the tablet frames show it most clearly.

## Decisions needed

None. No finding conflicts with an owner order in `inhouse/orders.md` or with `inhouse/rules.md`.
