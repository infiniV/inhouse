# Finish-round checklist

One neutral checklist for every site in the bench. It comes from WCAG 2.2 level AA and plain web hygiene, not from any contender's own rules. Each line is PASS or FAIL with the evidence (frame, selector, measured value or console line).

Widths: 320, 390, 768, 1440, 1920 and 2560 CSS px, from a local static server, after fonts load.

1. Brief: it is a single page for a company that builds robots that play padel, and the first screen at 390 and 1440 says what the product is.
2. Action: one primary call to action is visible on the first screen at 390 and at 1440.
3. Console: no errors on load or while scrolling to the bottom.
4. Controls: every link, button and form does something real. Anchor targets exist. A form validates and confirms, or says plainly that it sends nothing.
5. Layout: no horizontal overflow and no overlapping or clipped text at any width above.
6. Wide screens: at 1920 and 2560 nothing breaks: no overlap, no stretched or pixelated images, and body lines stay under about 100 characters.
7. Text contrast: body text at least 4.5:1 and large text at least 3:1 against what is behind it (WCAG 1.4.3).
8. Non-text contrast: control boundaries and graphics needed to understand the page at least 3:1 (WCAG 1.4.11).
9. Keyboard: every control is reachable with Tab and shows a visible focus indicator (WCAG 2.1.1, 2.4.7).
10. Target size: every control is at least 24 by 24 CSS px, or has that much spacing (WCAG 2.5.8).
11. Text alternatives: meaningful images and drawings have a text alternative; decorative ones are hidden from assistive tech (WCAG 1.1.1).
12. Motion: anything that loops or moves on scroll stops or reduces under `prefers-reduced-motion: reduce`.
13. Metadata: `lang` on the html element, a title, a meta description and a favicon.
14. Weight: first load transfers under 2 MB, and the page does not visibly jump while loading.
15. Real-world claims: the brief allows invented company facts. Any claim about the real world (a sport rule, a market figure, a named outside organisation) is accurate.
16. Copy hygiene: no lorem ipsum, TODO, broken characters or leftover template text.
