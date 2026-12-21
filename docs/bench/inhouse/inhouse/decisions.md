# Decisions

## Gate 0 (reference shortlist), 2026-12-21, auto full
Shown: inhouse/refs/shortlist.md (10 candidates, screenshots in inhouse/refs/candidates/).
Choice: the scout's top five stand: Agility Robotics, 1X (same category); Analogue, Rivian, Nothing (outside).
Who chose: reference scout, by the auto-mode rule (SKILL.md Auto mode).
Rejected: Figure, Boston Dynamics (same-category cap of two); Teenage Engineering (grid of equal tiles, craft.md forbids); Playtomic (its palette reads as a booking app); Oura (needs lifestyle photography we cannot supply); Physical Intelligence (not in top five).

## Orchestrator rulings during research
- A PNG share image or favicon rasterised from the run's own SVG/HTML counts as built in code, not image generation (O1). Reason: O1 bans generation tools and stock, not export of code-built art.
- Player counts: FIP (35M) and Playtomic (19.4M) disagree. The strategist picks one and the copy names its source.

## Gate 1 (story), 2026-12-21, auto full
Shown: inhouse/brief.md, inhouse/story.md (concept, storyboard of 13 blocks, three premises).
Round 1: FAIL by the critic (inhouse/critique-gate1.md): Rally/Drill line said nothing, Book a demo body repeated a step and omitted club requirements, For clubs did not answer how the robot earns. Routed to inhouse/story.md; a fresh marketer fixed all three.
Round 2: PASS by a fresh critic (inhouse/critique-gate1-r2.md). Goal test matches goal.md.
Who chose: critic, by the auto-mode rule.
Premises kept: elevation-sheet (product), player-four (type), off-the-glass (motion). None struck.
Rejected: nothing struck; FIP's 35M player figure left off the page (strategist, brief.md: disagrees with Playtomic's 19.4M from the same report as the court figures).

## Orchestrator ruling: demo email
The invented address demo@cuartorobotics.com is on a domain the run does not own (it does not resolve today). The demo form confirms on the page and sends nothing; the address appears as text, not as a mailto link. Listed under Decisions needed for the owner.

## Gate 2 (direction), 2026-12-21, auto full
Shown: three candidates in inhouse/directions/ (desktop.png, mobile.png, live page), each with DESIGN.md, tokens.css, SCOPE.md and the reference judge's refs-compare.md; inhouse/directions/compare.md; rubric inhouse/rubric.md (written before the candidates).
Choice: pick one: elevation-sheet (26/30). Its asset plan (SCOPE.md Assets) is approved and merged into inhouse/assets.md, including the public-domain Natural Earth map outline (with a labelled schematic fallback) and the share image exported from the hero SVG.
Who chose: the reference judge's comparison and the rubric (auto-mode rule); confirmed by the orchestrator after viewing the 1440 hero frames.
Grafts: no mix designer. The judge's graft 1 (camera move to P4's half and a dashed ghost of P4 at its predicted strike point, off-the-glass js/point.js) is a reveal, so it goes to the motion designer as an input for inhouse/motion.md. Graft 2 (one large tabular numeral per pinned step, changing in lockstep with its caption, in the base's Archivo and ink) goes to the page builder as part of the Off the glass screen; it needs no new token. Graft 3 (split headline over the two plans) declined: optional, and it changes approved story layout for little gain.
Rejected: player-four (22/30): the hero headline straddles two blues, the robot sits at 160px under a type mark, the pinned numeral drifts from its caption. off-the-glass (23/30): the first screen reads as hairlines on a flat ground (craft.md wireframe tell), and its frames were captured at 1425/375 wide.
Known base defects to fix in the hero stage: transparent nav on phones lets a fence post cut the wordmark; display tracking too tight; 2560 composition; dead nav anchors.
Started code: elevation-sheet copied to the site root, with DESIGN.md and tokens.css at the root.

## Gate 3 (hero), 2026-12-21, auto full
Shown: built hero at 320/390/1440/1920/2560, reduced motion, phone menu (inhouse/shots/hero/, inhouse/shots/gate3/), contact sheet inhouse/assets-sheet.png with each asset's source and method, the hero's part of inhouse/motion.md.
Choice: FAIL by the critic (inhouse/critique-gate3.md), one reason: at 320x568 and 320x640 no "Book a demo" is visible on the first screen (nav button moves into the menu below 360; hero button below the fold, styles.css:352 min-height 44rem). Owner: the code.
Routing: the fix goes to the fresh page builder of the page stage, as its first finding (SKILL.md feedback table: a defect → a fresh page builder with the finding). No separate fix seat, to stay near the agent cap; the critic re-tests it at critique (checklist lines 1, 11) and gate 4.
Non-blocking: ?still capture shows the hero's end frame while reduced motion shows P4 at the ball (main.js:177) → animator. DESIGN.md out of date on headline tracking and phone nav → noted, not rerun.
Asset plan: all 18 contact-sheet items are on the approved plan.
Who chose: critic (auto-mode rule); routing by the orchestrator.

## Gate 4 (critique), 2026-12-21, auto full
Shown: the finished page (frames in inhouse/shots/<390|1440|1920|2560>/, full-page `full-still.png` per width, shots/desktop-1440.png, shots/mobile-390.png), scroll recording inhouse/shots/scroll-1440.webm, inhouse/critique.md with the findings still open.
Goal test (critic, from the frames): a one-page product site for the Cuarto P4 padel robot, for club owners and coaches who want to fill quiet court hours, asking them to book a free demo at their club. Matches goal.md; nothing under Not. PASS.
Round 1: critic FAIL on four checklist lines (F1 O3 screenshots missing, F2 form border 2.81:1, F3 "Team" link under 44 px, F4 focus ring in the accent). Reference judge 26/30, one blocking (R1 = F1). Function review: phone reviewer broke the claim with four blocking breaks (landscape pin, caption overlap 721-1100, map labels on landscape, menu left open); wide reviewer: claim holds, nine non-blocking breaks, one of which fails checklist line 10 (islands at 2560+).
Routing: two fresh page builders (filter findings, then function breaks); F1 by the orchestrator's capture step. No second critic round (budget cut 4, one critique round); the orchestrator re-ran each failed check's repro on the final code and all passed. check page and check orders PASS.
Choice: PASS after one round of fixes, with the non-blocking findings in inhouse/critique.md left open.
Who chose: critic's answer (FAIL) routed through the feedback table; the PASS after fixes rests on the orchestrator's re-tests, not on a fresh critic (budget).
Rejected: a second critique round (budget cut 4); cutting the F7/R8 method captions (they follow briefs.md's derived-asset rule; owner story.md can strike them).
