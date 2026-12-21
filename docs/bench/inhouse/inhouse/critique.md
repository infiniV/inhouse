# Critique (merged by the orchestrator)

One critique round (budget cut 4). Sources, each written by a seat that built nothing:

- Filter and finish: `inhouse/critique-filter.md` (critic)
- Reference comparison: `inhouse/critique-refs.md` (reference judge, rubric 26/30)
- Function, adversarial: `inhouse/critique-function-phone.md` (small phone, reduced motion, slow load), `inhouse/critique-function-wide.md` (keyboard, screen reader, 1024 to 3440)

Frames: `inhouse/shots/<390|1440|1920|2560>/<screen>.png` and `full-still.png`, recaptured on the final code; scroll recording `inhouse/shots/scroll-1440.webm`.

## Fixed this round, re-tested by the orchestrator

| Id | Finding | Owner | Fix | Re-test |
|---|---|---|---|---|
| F1 / R1 | O3 screenshots missing | capture step | `shots/desktop-1440.png`, `shots/mobile-390.png` copied from the final `?still` full-page frames | files exist, 1440 and 390 wide |
| F2 | form borders 2.81:1 | code | `--ink-2` border | computed `oklch(0.485 0.012 62)`, 5.34:1 (fixer) |
| F3 | "Team" link under 44 px | code | `min-width: 44px` | DOM sweep at 320 and 1440: no control under 44 px |
| F4 | focus ring in the accent | code | ink ring, stone on dark sheets | focused element outline `oklch(0.235 0.01 60)` |
| F6, F10, F11, R7, R10 | unit wrap, 404 asset version, UK label, robot body far from headline, demo drawing half column | code | fix builder 1 | fixer measurements |
| Phone B1 | landscape pin below the fold | code | still layout at height ≤ 540 px | 568x320, 844x390: no pin, no overlap |
| Phone B2 | glass captions overlap 721 to ~1100 | code | measured collision fallback | 768x1024 (motion and reduced), 844x390, 568x320: no overlap |
| Phone B3 | map labels detach on landscape | code | map box keeps SVG ratio | `inhouse/shots/fix2/map-844x390.png` |
| Phone B4, N5 | menu stays open after bar's Book a demo | code | any in-page jump or focus leaving closes it | 320x568: `data-open=false` after the tap |
| Wide B2 | islands at 2560 and 3440 (checklist line 10) | code | flexible gap columns from 2200 px | fixer measurements, `inhouse/shots/fix2/wide-*` |
| Wide B1/N4, B4, B5, B6, B7, B8, B9, phone N2, N3, N6, N7 | label under nav, long lines, duplicate ids, double reading, glass label, tab order, no-JS menu/form, cut labels | code | fix builder 2 | fixer measurements |

## Still open (non-blocking)

- F5: with JS off, the drawings are blank (base direction draws at runtime). Owner: code.
- F7 / R8: method captions ("illustrative", real vs reconstructed) not in story.md. They follow the skill's asset rule (briefs.md Hero: copy beside a derived asset states what is real and what is reconstructed), so they stay; owner story.md if the owner wants them cut.
- F8 partly: some short lines under 55 characters at 1440. Owner: DESIGN.md.
- F9: accent on court green is 1.10:1 in luminance; it relies on hue. Owner: tokens.css.
- F12: DESIGN.md stale on headline tracking and phone nav. Owner: DESIGN.md.
- R2, R6: P4 small in the hero at 2560 (~13% of height) and on the glass sheet. Owner: DESIGN.md.
- R3: seven stone blocks in a row after the robot; Analogue's ground rhythm lost. Owner: DESIGN.md.
- R4: no giant "P4" type object (Rivian borrow). Owner: DESIGN.md.
- R5: grip crop not a full screen; turf-wheel crop not on the page. Owner: DESIGN.md.
- R9: tabular "14" reads as another face beside "38". Owner: DESIGN.md.
- R11: scroll recording is 1280x634; agent-browser `record` ignores the set viewport. Owner: capture step.
- R12 / wide B3: Lease step is a generic document icon that never grows. Owner: inhouse/assets.md.
- Map at landscape phones: the Balearic outline touches the "Pista Norte" and "Valencia" labels; leader lines touch labels at 390. Owner: code.
- Phone N1: drawings wait for web fonts before drawing. Owner: code.

## Decisions needed

- Demo email domain: demo@cuartorobotics.com is on a domain the run does not own; the form confirms on the page and sends nothing.
- Production domain for `og:image`: relative path until a domain is chosen.
