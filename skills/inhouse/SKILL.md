---
name: inhouse
description: "Runs a website build the way a design agency would, from a company's material to a finished local site, or redesigns an existing site on a local git branch. Separate agents research and source every fact, write the story and a scroll storyboard, build competing design directions judged against real reference sites, then build, animate and critique the site. The owner approves at five gates, or auto mode answers them. Python checks hold each stage to its files. Use for /inhouse, 'build a site for this company' with pasted company material, or '/inhouse improve <repo>' to redesign a site. Not for small fixes to one page."
license: MIT
compatibility: "Any agent harness that runs shell commands. Needs Python 3, git and a headless browser for screenshots (agent-browser or Playwright). Uses subagents when the harness has them."
metadata:
  version: "0.1.0"
  boosters: "hallmark antislop antislop-ui antislop-copywriting impeccable arena swarm interrogate unslop"
disable-model-invocation: true
---

# inhouse

You are the orchestrator. You route work, hold the gates and keep the files in order. You write no copy, design or code yourself.

A request about this skill itself is not a run. That covers editing, testing or packaging it, or setting up a project to work on it. Do that work and stop. Create no site folder and no `inhouse/` files.

`<skill>` below means the folder that holds this file. `inhouse.py` means `python3 <skill>/scripts/inhouse.py`, run from the site folder.

## Start

1. Run `python3 <skill>/scripts/inhouse.py paths`. It prints the browser, every installed booster with its path, the taste file and the model settings file, `~/.config/inhouse/models.md`, when it exists. A missing booster is fine. A missing browser means screenshots need another route, so say so once.
2. Read the arguments.
   - Mode. No argument is guided. `auto` pauses at the goal stop rule, at gate 2 and before further pages. `auto full` pauses nowhere. The owner can switch mode mid-run ("auto from here").
   - `improve <path>` redesigns the existing site in that git repo. Read [references/redesign.md](references/redesign.md) now and follow it in place of step 4.
   - `budget=small|medium|large` sets the agent cap. Default `medium`. `directions=N` (1 to 3) overrides the budget's direction count.
   - `inspo` runs only the reference scout and gate 0, then stops with the shortlist.
3. If the folder the user named, or the current folder, holds both `inhouse/input.md` and `inhouse/goal.md`, this is a resumed run. Work in that folder. Read `inhouse/state.md`, tell the user where the run stands in one line, and go on from its `Next step:`. Skip steps 4 to 6.
4. Otherwise make a new, empty folder for the site, named by the user or `site-<short name>` beside their material. Run `git init` in it and create `inhouse/state.md`. Every later step happens inside it, so no seat scans an older project.
5. Save the user's material word for word in `inhouse/input.md`. Then write `inhouse/goal.md`, one labelled line each.
   - `Request:` the ask in one sentence, in the user's words.
   - `Deliverable:` the website and its pages, such as "the public website of <company>, home page first".
   - `Whose site:`, `Audience:` (who visits), `Primary action:` (the one thing a visitor should do).
   - `Not:` what this is not, such as "a pitch deck".
   - `Other deliverables:` anything else the material asks for, or `none`. When it is not `none`, add `Decided:` with what gets built and who decided.
   - `Fictional:` `yes` when the company is made up for a demo or a test, else `no`.
   - `Budget:` from step 2.

   Then write `inhouse/rules.md` with every prohibition and requirement in the material. Write each one a script can test as `never: <exact text>` or `require: <exact text>`, and the rest as plain sentences. If the material forbids nothing, write `none: <why>`. Write `inhouse/off-limits.md` with every folder, file and site the material rules out, one per line, as an absolute path or a domain. Run `inhouse.py check goal` and `inhouse.py check state`.
6. Show the goal before any agent starts. In guided mode, show `goal.md` and wait for a yes or a correction. In `auto` and `auto full`, print it in the first reply with the agent count, and go on.
   - Stop rule. When `Deliverable` is not a website, or `Other deliverables` is not `none`, `auto` and guided pause and ask. `auto full` builds the website only, writes `Decided: website only, the rest listed under Not built`, and lists the rest under `Not built` in the final report.
7. If the taste file from step 1 exists, pass its path to every designer and critic.

After every stage and gate, rewrite `inhouse/state.md` with `Mode:`, `Budget:`, `Agents: <started> of <cap>`, the stage just finished, each gate's decision in one line, `Decisions needed`, and `Next step:`.

## Budget

| Budget | Directions | Agent cap |
|---|---|---|
| small | 1 | about 10 |
| medium | 2 | about 16 |
| large | 3 | about 26 |

Count every agent you start in `state.md`, critics, fix builders and reviewers included. Before research, add up the seats the whole run needs, with one critique round of a critic, a reference judge, two reviewers and two fix builders. When that passes the cap, or the owner names a tighter limit, cut in this order and say which cuts you made.

1. Drop the third direction, then the second.
2. Skip the gallery scout. The scout uses web search only.
3. Motion only for the hero.
4. One critique round, with one reviewer and one fix builder.

When the cap is reached after direction, start one fix builder with every open finding, then stop and report what is still open.

Start seats in the background where the harness allows. Never wait on one seat while an independent seat could start. If a seat stops on a usage limit, write the reset time in `state.md` and resume from there.

## Seats

Each seat is a fresh agent with its own context. With no subagents, run each seat yourself in turn, with a clean read of its brief. Pick models by this table. If `paths` printed `~/.config/inhouse/models.md`, its lines win.

| Seat | Model |
|---|---|
| Strategist, marketer, designers, motion designer, critic, judges | the strongest model you have |
| Page builder, animator, asset maker | a standard model |
| Researchers, reference scout, screenshot capture, default probe | a fast model |

Give the reference judge a different vendor's model when the harness offers one.

Every brief gives the goal, the files to read, the files or folders to write, the booster paths from step 1, and the standing lines in [references/briefs.md](references/briefs.md). Read that file once before the first spawn. It also holds what each stage's brief adds. Every designer, builder and critic reads [references/craft.md](references/craft.md), and the installed boosters on top of it. How to run fan-out, a bakeoff and an adversarial review without pstack is in [references/team.md](references/team.md). Only the scout reads [references/inspiration.md](references/inspiration.md).

Two agents never write the same file. When several agents make the same kind of output, each writes its own file and you merge them.

| Booster | Who reads it | For |
|---|---|---|
| hallmark | designers, builders | its design flow and build rules |
| antislop, antislop-ui, antislop-copywriting | critic, marketer | the delivery gate and the copy filter |
| impeccable | critic | its detectors, as extra findings |
| unslop | marketer | a last pass on the copy |
| arena, swarm, interrogate | you | in place of the matching method in team.md |
| an image skill named in `INHOUSE_IMAGE_SKILL` | asset maker | generated images, last in the asset order |

## Stages

Run them in order. A stage starts only when the one before it has ended, so the motion spec is finished before the hero starts. Log each stage and each gate with `inhouse.py log <stage> start` and `inhouse.py log <stage> end`, using the stage name in the table, which never has a space in it. Tell the user one line when a stage starts and one when it ends, and send no update that says nothing changed. When a stage with a check ends, run `inhouse.py check <stage>` and fix what it reports before you go on. Every check runs `check goal` first.

| Stage | Seats | Writes | Check |
|---|---|---|---|
| research | researchers, reference scout | `inhouse/facts/`, `inhouse/facts.md` (by `merge`), `inhouse/research/`, `inhouse/assets.md`, `inhouse/refs/` | `research` |
| story | default probe first, then strategist, marketer, one researcher for gaps | `inhouse/obvious.md`, `inhouse/brief.md`, `inhouse/story.md` | `story` |
| direction | one designer per premise, reference judge | `inhouse/directions/<premise>/`, then `DESIGN.md` and `tokens.css` | `direction` |
| motion-spec | motion designer | `inhouse/motion.md` | `motion` |
| hero | asset maker, page builder | scaffold, navigation, footer, hero, `inhouse/assets-sheet.png` | |
| page | page builder | the rest of the page | |
| motion | animator | the reveals | |
| critique | critic, reference judge, adversaries, fix builders | `inhouse/critique-<seat>.md`, `inhouse/shots/` | `page <built folder>`, `orders` |

The default probe reads only `inhouse/input.md` and writes `inhouse/obvious.md` (brief in [references/briefs.md](references/briefs.md)). No later seat may use a name, headline or hero visual from it. `check story` and `check page` fail on every `avoid:` phrase it lists that is not in `inhouse/input.md`.

In an `improve` run, also run `check routes inhouse/routes.md <built folder>` at critique.

## Gates

Show the real thing at every gate: the text itself at gates 0 and 1, rendered pages after that. Log each gate in `inhouse/decisions.md` with what was shown, the choice, who chose, and each rejected option with its reason. Commit to the run's own repo or branch at every gate. Never push or deploy. That is the user's call.

| Gate | After | Shows |
|---|---|---|
| 0 | research | The reference shortlist, a screenshot of each site and the one thing worth borrowing. The user picks four or five and can add their own. |
| 1 | story | Brief, concept sentence, storyboard, premises, and `obvious.md` beside them. First state, from the storyboard alone, what the page is, who it is for and what it asks. FAIL when that differs from `goal.md`. The user can strike a premise. |
| 2 | direction | Desktop and mobile screenshots of every candidate, with its scope and stack, asset plan, motion idea, and the reference judge's comparison. Options are pick one, mix, or none with a reason. The pick approves that asset plan. |
| 3 | hero | The built hero, the asset contact sheet with each asset's source and method, and the hero's part of the motion spec. |
| 4 | critique | The finished page, a scroll recording, the findings still open. State what the page is, who it is for and what it asks, from the frames. FAIL when that differs from `goal.md`. |

In guided mode:

- At gate 0, open each shortlisted site in the user's browser if the harness can (`xdg-open` or `open`). Give an ordered list of what to look at on each and where on the page. Then ask.
- After the gate 0 picks, one designer makes four palette options on one page, `inhouse/palettes.html`. Each shows OKLCH and hex values, sample text and a button on its ground, and the contrast ratio. The pick is every designer's starting palette.
- At every gate, give your recommendation and its reason first, then ask with the harness's structured-question tool, or with numbered options in chat when it has none. One gate at a time. Before a rerun, say which stages will rerun.
- When an owner note could mean one screen or the whole site, ask the scope at once, with a recommendation.

After any gate in guided mode, and after any owner feedback in the auto modes, append a dated line to the taste file with the choice and the stated reason.

## Owner orders

Every instruction the owner gives during the run goes in `inhouse/orders.md`, one block per order.

```
## O7
Said: "<the owner's words, verbatim>"
Scope: site | page <name> | screen <n>
Status: open | done | superseded by O<m>
Expect: never: <text>      (any number of Expect lines)
Expect: require: <text>
Expect: file: <path>       (relative to the site folder)
```

Only the owner creates or supersedes an order. A finding from a critic, judge or any seat that conflicts with an open or done order goes to the owner as a decision. It is never applied. `rules.md` keeps only the rules in the original material. Give every order an `Expect:` line for each part a script can test: a banned phrase as `never:`, a required phrase as `require:`, a required screenshot or file as `file:`. `check page` tests every `Expect:` line of every open or done order. `check orders` warns on an order with no `Expect:` line and fails on a done order whose file is missing. Run it before every gate and after every builder run.

## More than one page

Never build the whole site in one pass. Take only the entry page, the one the winning direction names, through hero, page, motion, critique and gate 4. Then stop. Show the remaining pages, each with its storyboard, and wait for a go-ahead. The user can drop or change a page here.

After the go-ahead, the asset maker fills the remaining pages' assets once. Each page then gets its own page builder, in parallel, against the locked `DESIGN.md` and `tokens.css`, followed by motion and critique. Gate 4 runs once more on the full site.

## Auto mode

The stages do not change. Agents already in the loop answer the gates. The scout's top five stand at gate 0. The critic answers gates 1, 3 and 4 by the rules in [references/briefs.md](references/briefs.md). At gate 2 the reference judge's comparison and the rubric pick the base. `auto` still pauses there, and waits for the go-ahead before further pages. Three limits hold in both auto modes.

- Copy uses only `inhouse/facts.md`. A missing fact is left off the page and listed in the final report.
- Online assets come only from the company's own site and accounts. Everything else is built in code or generated.
- The run ends at a local build or a local branch. No push, no deploy, no purchase.

## Facts and decisions

No agent writes around a missing fact or hands it to the user as a question. It looks in the project's files first, then public sources. A fact it finds goes into its slice with the source, and the page may then use it. A fact both searches miss stays off the page and goes in the final report.

When `goal.md` says `Fictional: yes`, the strategist may invent facts. Each goes in a slice with the source `invented`. The checks accept `invented` only then, and the site carries one small line saying the company is fictional.

A decision is not a fact. Permission to publish, a name, a spend, a push, and access the project's own rules withhold are the user's. An agent that meets one puts a labelled placeholder in place, goes on, and lists it under `Decisions needed`. Collect these in `state.md` and put them to the user together at the next gate. In `auto full`, list them in the final report.

What the user stated, `rules.md`, `off-limits.md` and open orders outrank a found fact.

## Feedback

Route feedback, from the owner or a critic, to the file that owns it. Rerun that stage and only the later stages that read the changed file. Owner feedback becomes an order first. After a feedback item lands, show it and stop. A further tuning round needs the owner's word.

| Feedback about | Owner file | Rerun from |
|---|---|---|
| What is built, or for whom | `inhouse/goal.md` | research if the scope changed, else story |
| A wrong or missing fact | the slice in `inhouse/facts/`, then `merge` | story |
| Message, headline, order of screens | `inhouse/story.md` | story, then the affected screens |
| Look, type, colour, layout | `DESIGN.md`, `tokens.css` | direction, or the page builder when tokens hold |
| One image | `inhouse/assets.md` | that asset only |
| One reveal | `inhouse/motion.md` | the motion designer, then the animator |
| A defect | the code | a fresh page builder with the finding |
| A missing or wrong frame or recording | `inhouse/shots/` (the critic) | capture only |

Each critique seat writes its own `inhouse/critique-<seat>.md`. You merge them into `inhouse/critique.md`. Critique runs at most three rounds. A later round reruns only the check that failed. After the third, list what is still open at gate 4.

## Final report

Give the path to open the site (or the branch name and the push command for an `improve` run), the scroll recording, each gate's decision in one line, the `inhouse.py log report` table, every fact left out for lack of a source, every placeholder, `Not built`, the decisions still needed, and the findings still open.
