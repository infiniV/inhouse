# inhouse

An agent skill that builds a website the way a small design studio would. You hand it a company's material. Separate agents research and source the facts, write the story, storyboard the scroll, and build two or three competing design directions, each judged against real reference sites. Then it builds the page, animates it, and critiques it at every width. You approve five gates, or `auto` answers them for you. Python checks hold each stage to its files, so a stage can't quietly skip work.

It works in Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Antigravity and any harness that reads Agent Skills. It needs Python 3, git and a headless browser.

![Five zero-shot builds of the same brief](.github/bench.webp)

## Install

```bash
npx skills add infiniV/inhouse -g          # pick your agents when it asks
npx skills add infiniV/inhouse --list      # preview first
```

If you already copied an `inhouse` folder into `~/.claude/skills` by hand, rename it first. With `-y` the CLI replaces it with a symlink and doesn't ask.

Other routes:

| Harness | Command |
|---|---|
| Claude Code plugin | `/plugin marketplace add infiniV/inhouse`, then `/plugin install inhouse@inhouse` (runs as `/inhouse:inhouse`) |
| Gemini CLI | `gemini skills install https://github.com/infiniV/inhouse.git --path skills/inhouse` |
| Cursor | Customize, Plugins, From GitHub Repository |
| Any harness | copy `skills/inhouse` into `~/.agents/skills/` or `~/.claude/skills/` |
| AGENTS.md only | add one line: "For website builds, read `<path>/inhouse/SKILL.md` and follow it." |

## Use

```
/inhouse                        guided: you approve each gate
/inhouse auto                   pauses only at the direction pick
/inhouse auto full              no pauses
/inhouse improve ./my-site      redesign an existing site on a new git branch
/inhouse inspo                  reference shortlist only
```

`budget=small|medium|large` caps the agent count at about 10, 16 or 26. Medium is the default.

If you have hallmark, antislop, antislop-ui, antislop-copywriting, impeccable, arena, swarm, interrogate or unslop installed, its agents read them too. `inhouse.py paths` lists what it found. None of them were on for the bench below.

## The bench

Every contender got the same brief, word for word: "A robotics company that builds robots that play padel, the racket sport. The company is fictional: invent its name, its product, its people and every other detail. Build a single-page website for it. Make every decision yourself." Each ran zero-shot with no image generation and no stock photos. Each site then got the same neutral review against a 16-line checklist built from WCAG 2.2 AA and basic web hygiene ([bench/finish-checklist.md](bench/finish-checklist.md)), plus one fix round from that review. inhouse got the review but no extra fixes, because its own process already includes critique and fix rounds.

| Setup | Minutes | Agents | Checklist as shipped | After one fix round |
|---|---|---|---|---|
| inhouse | 213 | 25 | 16/16 | its own rounds only |
| Impeccable | 22 | 0 | 13/16 | 15/16 |
| The Agency | 28 | 4 | 12/16 | 16/16 |
| frontend-design | 11 | 0 | 14/16 | 16/16 |
| No skill | 5 | 0 | 11/16 | 16/16 |

Impeccable's last miss is an email placeholder clipped at phone widths. The first review missed it, so its fix round never saw it. Pages, frames and the full critiques are on the [demo page](https://infiniv.github.io/inhouse/).

Some caveats before you read too much into this:

- inhouse is slow and expensive: 213 minutes and 25 agents, against 5 to 28 minutes for the rest. Reach for it when you want the whole studio process. For a quick page, it's the wrong tool.
- All five sites, inhouse included, named the robot "Cuarto" and sold it as "the fourth player". Research didn't change the name a default model reaches for. After the bench, inhouse gained a default probe: a fast agent writes down the obvious answers first, and the checks fail any story that uses them. That fix wasn't part of the benched run.
- inhouse's craft rules let a fictional company's product be drawn in code, as long as it reads as an illustration. That rule helps on a bench that bans image generation.
- One fix round from a neutral checklist brings every other contender to 15 or 16. On these checks, the gap closes fast. What the checklist can't measure is whether the page has an idea worth looking at, so open the sites and judge that yourself.
- It's one brief and one run per contender. Treat it as a demo.

## Layout

```
skills/inhouse/SKILL.md        the orchestrator's instructions
skills/inhouse/references/     briefs, craft rules, redesign, team patterns
skills/inhouse/scripts/        inhouse.py: paths, stage checks, timeline log
tests/                         python3 -m unittest discover -s tests
bench/                         brief, rules, checklist, capture tools
```

MIT licence.
