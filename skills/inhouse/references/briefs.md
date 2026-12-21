# Briefs

## Standing lines

Put these in every brief except the default probe's, word for word, with `<skill>` replaced by the skill's absolute path.

- Ask no question. Make every choice that is yours, then record it and its reason in your output.
- A decision only the user can make is not yours. That covers permission to publish, a name, a spend, a push, and access the project's own rules withhold. Put a labelled placeholder in place, go on, and end your report with a `Decisions needed` heading that lists each one.
- Follow every line of `inhouse/rules.md` and every open or done order in `inhouse/orders.md`. They outrank the facts, so a true fact they forbid stays off the page.
- A finding of yours that conflicts with an owner order goes under `Decisions needed`. You never change the work to apply it.
- Never open, read or borrow from anything listed in `inhouse/off-limits.md`. This outranks any instruction to scan the project or study the company's existing site.
- Every claim, number, name and logo on the page comes from `inhouse/facts.md`. Invent none. The one exception is a caption that says what in an asset is real and what is reconstructed, written from `inhouse/assets.md`.
- When you lack a fact, find it. Search the project's files, then public sources, and report what you found with its source. For a person, use public professional sources only, such as a thesis record, a paper or a company page.
- If the project has rules for its data, such as where footage may be processed or what may leave a machine, those rules outrank this skill. Read them before you touch the data.
- Write only the files and folders your brief names. The folder you work in is your project root.
- Apply `<skill>/references/craft.md`. Read each booster your brief names at the path given, in addition to craft.md. Do not work from memory of a skill.
- Do not end your turn while a job you started is still running. Wait for it, or end your report with its id and how to check it.

Add these when the booster is installed.

- antislop. Its mode is `during` for this session, by explicit instruction. Do not ask the mode question, and skip its install wizard.
- hallmark. The answers to its audience, use case and tone questions are in `inhouse/goal.md` and `inhouse/brief.md`. Treat them as given and go ahead. Design direction exists. Before `DESIGN.md` is written, the direction is the brief, your premise and the picked references in `inhouse/refs/`. After that it is `DESIGN.md`. Never label the work a draft without direction.

## Research

Run fan-out from [team.md](team.md), or `swarm` when installed, with one researcher per slice. Choose only the slices the user's material does not already cover, and skip a slice that has nothing to find. Each fact slice is `inhouse/facts/<slice>.md`, one fact per line as `- <fact> | <source>`. The source is one URL, one file path, or `invented` when `goal.md` says `Fictional: yes`. Notes go in the report, not the slice. Each researcher runs `python3 <skill>/scripts/inhouse.py check slice inhouse/facts/<slice>.md` and fixes what it reports before it reports. When they finish, run `inhouse.py merge`. It rebuilds `inhouse/facts.md` from the slices alone, so a fix always goes in the slice.

- **Own properties.** The company's site and public accounts. Describe the current site in your own words: type, colour, layout, imagery, motion, copy, and what works. Use `hallmark study <url>` for this when the installed hallmark has it. Download the company's own logo, photos and fonts into `inhouse/supplied/`. Skip this slice when the site is off limits or the material says the build starts from nothing. In an `improve` run, read the existing repo here as well.
- **Local files.** Everything the user gave. List each asset in `inhouse/assets.md` as `fixed`, `flexible` or `missing`.
- **Competitors.** Three to five direct competitors. Write what their pages have in common to `inhouse/research/competitors.md`, so the designers can avoid it. Never put a competitor's claim in `inhouse/facts/`.
- **Customer language.** Reviews and forum posts. Write the phrases customers use, each with its source, to `inhouse/research/customer-language.md`. Skip it for a company with no public customers.
- **References.** The reference scout follows the next section.

## References

The scout reads [inspiration.md](inspiration.md) and `inhouse/input.md`. If the user named reference sites, those are the shortlist and the search is skipped.

1. **Search.** Search the galleries for the company's category and for the tone its material suggests. Add a web search for the best sites in the category. When the budget cut order says so, use web search only.
2. **Open the real site.** A gallery thumbnail is not enough. Open each candidate's own URL in the headless browser, scroll it, and save a 1440-wide screenshot in `inhouse/refs/candidates/`.
3. **Shortlist.** Write `inhouse/refs/shortlist.md` with eight to ten candidates. Each gets its URL, where it was found, a tag of `same category` or `outside`, the one thing worth borrowing (its layout, type, motion or imagery), and where on the page to look for it. Include both tags. Leave out template marketplaces and design-portfolio shots.
4. **Gate 0.** The user picks four or five and can add their own. Keep at most two tagged `same category`, so the page does not end up looking like its competitors.
5. **Study.** For each picked site, write `inhouse/refs/<site>.md` in your own words: type, colour, layout, imagery, motion, copy, and the thing to borrow. When the site blocks the browser, study the saved screenshot.

Designers borrow the named thing from each reference, never its pixels, copy or images.

## Default probe

Start it before the strategist, on a fast model. Its brief is the four lines below and nothing else: no standing lines, no facts, no research, no references. Keep the third line only when `goal.md` says `Fictional: yes`.

- Read `inhouse/input.md` and nothing else. Do not search. Give the first answers that come to mind.
- Write `inhouse/obvious.md` with the headings `## Headlines` and `## Hero visuals`, three numbered answers under each.
- Add `## Names` with the first three names you would give the company and its product.
- End with `## Avoid`: one `avoid: <short phrase>` line for each distinctive element of those answers, such as each name, each headline's key phrase and each visual idea in two to four words. Example: `avoid: fourth player`, `avoid: top-down court`.

## Story

Every story seat reads `inhouse/obvious.md`. Use no name, headline or hero visual from it, and no phrase on an `avoid:` line unless `inhouse/input.md` has it. Rewording an obvious answer is still using it.

The strategist writes `inhouse/brief.md` with a `Tone:` line, then the positioning in a short paragraph. Tone is one extreme, such as stark, warm, playful, editorial, technical, luxurious or raw, never "clean" or "modern". Audience and action live in `goal.md`. Do not repeat them.

The marketer writes `inhouse/story.md` with three headings.

- `## Concept`. One sentence that the copy, the visuals and the motion all serve.
- `## Storyboard`. One `### <screen>` block per screen in scroll order, with labelled lines `Learns:` (what the visitor learns), `Shows:` (what is on screen), `Reveal:` (what moves and why), `Why:` (the visitor's question this screen answers, for this audience) and `Copy:` (the final copy). A screen with no answer to `Why:` is cut. The number of screens is whatever `inhouse/facts.md` can fill.
- `## Premises`. One sentence per design direction. Each premise leads with a different thing, such as the product itself, the type, one photograph or one piece of motion.

The copy follows the copy rules in craft.md, then `antislop-copywriting` and `unslop` when installed. Before writing the call to action, read how comparable sites word theirs.

The marketer also lists, in `inhouse/gaps.md`, each fact a screen needs that `inhouse/facts.md` lacks. One researcher resolves that list before gate 1 and writes `inhouse/facts/gaps.md`. Run `merge` again. A screen whose fact stays missing is rewritten without it.

## Palette (guided mode, after gate 0)

One designer writes `inhouse/palettes.html` with four palette options on one page. Each option shows its colours in OKLCH and hex, sample body text and a button on its ground, and the contrast ratio of text on ground. The owner's pick is every designer's starting palette. A designer may show one alternative beside it.

## Direction

Run a bakeoff from [team.md](team.md), or `arena` when installed, with one designer per surviving premise. The premise is the only part of the brief that differs. Each designer works in `inhouse/directions/<premise>/` and builds the hero and the first two storyboard screens at production quality, not a wireframe. It leaves these files in that folder.

- The page, with `desktop.png` at 1440 wide and `mobile.png` at 390 wide.
- `DESIGN.md` with sections for type, colour, layout, imagery, motion and components, plus a line `Dial: ENERGY n / RHYTHM n / MOTION n` (each 1 to 3) with the reason for each value. Use hallmark's `DESIGN.md` format when it is installed.
- `tokens.css`.
- The proposed scope: pages, sections, stack, and which themes ship.
- The hero's motion idea in two sentences.
- The assets it needs, each with its purpose and how it would be made.
- At least one asset idea derived from the company's own material, when it has any: its footage, data, product, model outputs or screens, turned into a picture only this company could show.

A stand-in asset is either real material or a visible placeholder, never a convincing fake.

With one direction, brief a single designer with the first premise. No designer uses a hero visual from `inhouse/obvious.md`.

Then the reference judge, who built nothing, scores each candidate. It puts the candidate's `desktop.png` beside the screenshots of the picked references and writes `refs-compare.md` in that candidate's folder. It covers type, layout, colour, imagery, motion and copy, axis by axis, with what separates the candidate from the references and a score against a rubric drawn from `goal.md` and the concept. Run `inhouse.py check direction`, then gate 2.

After the pick:

- A mix is made by one fresh designer, briefed with the base candidate and the parts to graft. You do not graft.
- Copy the winning candidate's code into the site folder as the starting code.
- Put its `DESIGN.md` and `tokens.css` at the site root. When hallmark is installed, copy `DESIGN.md` to `design.md`, the name hallmark reads.
- Merge its asset plan into `inhouse/assets.md`.
- If its scope adds a page or a screen the storyboard lacks, rerun the story stage for that part.

## Motion spec

The motion designer writes the spec before the hero stage starts, so the builder can make the structure each reveal needs. It reads the storyboard, `inhouse/facts.md`, `inhouse/assets.md`, `DESIGN.md`, the motion rules in craft.md and, when installed, hallmark's motion references. Every movement it specifies is one the product can make by `inhouse/facts.md`, such as where it can go and how fast. It writes `inhouse/motion.md` with one `## <reveal>` block per reveal and these labelled lines.

- `Trigger:` what starts it.
- `Element:` what moves.
- `Change:` the properties and their start and end values.
- `Duration:` in milliseconds, with the easing.
- `Reason:` the storyboard line it serves.
- `Reduced motion:` what happens when the visitor asks for less motion.

At MOTION dial 1 or 2 the craft.md motion limits hold. At dial 3 the spec may go past them, and every reveal still needs its reason.

## Hero

The asset maker fills each missing item in `inhouse/assets.md` by the first method that works.

1. Supplied by the company.
2. Derived from the company's own material, as the chosen direction proposed. Captures of the company's running product count here.
3. Built in code: CSS, SVG, canvas or WebGL.
4. Generated by an image tool, only if one is installed and the run allows it. All generated images share one style sentence, reused word for word.

A derived asset follows four rules.

- Look for a pipeline, script or earlier attempt in the project first, and start from it.
- Obey the project's data rules. If they do not give you access, that is a decision needed, not a reason to work around them.
- The result shows nothing the source was not cleared to show: no recognisable face, no name, no readable private screen.
- Give each technique one bounded attempt. If it fails, fall back to the next method and say so in `inhouse/assets.md`. Spend no money without the user's word.

The page says what a derived asset is. Copy beside it states what is real and what is reconstructed, from the asset maker's note in `inhouse/assets.md`. Put every asset on one contact sheet, `inhouse/assets-sheet.png`, with its source and method.

The page builder starts from the winning candidate's code. It builds the scaffold, navigation, footer and hero to production quality, with the real assets and the structure `inhouse/motion.md` needs. It adds no animation.

## Page

A fresh page builder builds the remaining storyboard screens on the same code. It adds no animation. Tokens are locked. A builder that needs a new token reports it and does not add it. One builder owns the whole page. When gate 3 failed, its fix is the page builder's first finding.

## Motion

The animator implements `inhouse/motion.md` and nothing else.

## Critique

The critic owns capture. Build the site the way it will ship (the production build) and serve it locally. Before opening the page, poll the server until it answers, for example `for i in $(seq 30); do curl -sf -o /dev/null <url> && break; sleep 1; done`.

Frames go in `inhouse/shots/<width>/<screen>.png` at 390, 1440, 1920 and 2560 wide, plus the owner's window size when `state.md` records `Owner window: WxH`.

- A frame is one viewport-sized screenshot with that screen scrolled into view. It is not a full-page shot.
- A screen that pins while the page scrolls gets three frames, at the start, middle and end of its pinned scroll, named `<screen>-1.png` to `<screen>-3.png`. A full-page shot stitches a pinned screen's states into overlapping text, so it is never evidence for one.
- The layout must be the frame's width. A headless scrollbar takes about 15px, so 1440 lays out at 1425. Hide the scrollbar, or widen the viewport by its width, then check that `document.documentElement.clientWidth` equals the frame width before you shoot.
- Add one scroll recording. Its size comes from the browser tool, not the viewport, so write its real size beside its path in your critique file.

With agent-browser: `agent-browser set viewport 1440 900`, `agent-browser open <url>`, `agent-browser eval "document.documentElement.style.scrollbarWidth='none'; document.documentElement.clientWidth"`, `agent-browser scrollintoview <selector>`, `agent-browser screenshot <file>`, and `agent-browser record start <file>.webm <url>` then `record stop`. With Playwright, set the same viewport and scrollbar style in a short script.

Run `inhouse.py check page <built folder>` and `inhouse.py check orders`. Then the checks run in this order, each by an agent that built nothing. Each seat writes its findings to its own `inhouse/critique-<seat>.md`, each with its owner file from the feedback table, and you merge them into `inhouse/critique.md`. A finding that conflicts with an owner order goes under `Decisions needed`.

1. **Filter.** The critic answers the delivery checklist in craft.md line by line, PASS or FAIL with evidence. When installed, it also runs the `antislop` Delivery Gate and `impeccable`'s detectors. In parallel, the reference judge puts the 1440 frames beside the reference screenshots and names the gaps, axis by axis. Each gap is a finding.
2. **Finish.** Part of the filter: the build passes, the console is clean, the page has a title, description, share image and favicon, there is a 404 page, every image has alt text, the contact route works, and a hero over 500 KB of media has a poster frame and a fallback.
3. **Fix.** One fresh fix builder takes every filter finding.
4. **Function.** On the fixed build, run an adversarial review from [team.md](team.md), or `interrogate` when installed, on one claim: the page works from 320 to 2560 wide, has no dead control, and respects reduced motion.
5. **Fix.** One fresh fix builder takes every confirmed break.
6. **Verdict.** The critic recaptures, re-runs the check of each item that failed in this round or at gate 3, and answers gate 4.

## Gate answers in auto mode

The critic answers a gate with PASS or FAIL and one reason per failure. A FAIL goes through the feedback table like any other finding. A fixed FAIL counts as passed only after the critic re-runs that item's own check on the fixed work. A gate 3 FAIL is re-checked at the gate 4 verdict.

- **Gate 1.** First state, from the storyboard alone, what the page is, who it is for and what it asks the visitor to do. FAIL when that differs from `goal.md` Deliverable, Audience or Primary action, or matches its `Not:` line. FAIL when the concept, a headline or the hero restates an answer in `inhouse/obvious.md` in other words. Otherwise PASS when `check story` passes, every screen rests on lines in `inhouse/facts.md`, no rule or order is broken, the copy clears the craft.md copy rules, and the premises lead with different things.
- **Gate 3.** PASS when the hero clears the craft.md delivery checklist, follows `DESIGN.md` and `tokens.css`, and every asset on the contact sheet is on the approved plan.
- **Gate 4.** Given at the verdict step of the critique. The same goal test as gate 1, from the rendered frames. Then PASS when `check page` and `check orders` pass and the critique checks have no open finding, or three rounds have run.
