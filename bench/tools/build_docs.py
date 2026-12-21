#!/usr/bin/env python3
"""Build the bench demo page from finished runs.

BENCH_DIR=<runs folder> python3 build_docs.py <docs folder>

Reads <runs>/<contender>/ (the built site and TIMING.md) and <runs>/compare/<contender>/
(frames and meta.json from capture.py). From the finish round it reads <runs>/<contender>-finish/
(the site after one fix round), <runs>/finish/critique-<contender>.md (as-shipped score) and
<runs>/finish/scores.json ({"<contender>": <finished score>}, written from finish/recheck.md).
Copies each site to <docs>/bench/<contender>/ (and -finish/), the critiques to <docs>/bench/critiques/,
turns the frames into webp in <docs>/bench/shots/, and writes <docs>/index.html.
"""
import html
import re
import json
import os
import shutil
import subprocess
import sys

BENCH = os.environ.get("BENCH_DIR") or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPO = "https://github.com/infiniV/inhouse"

CONTENDERS = [
    {"name": "inhouse", "label": "inhouse", "url": REPO, "how": "/inhouse auto full budget=large, boosters off",
     "files": ["inhouse/goal.md", "inhouse/facts.md", "inhouse/story.md", "inhouse/decisions.md", "inhouse/timeline.md"]},
    {"name": "impeccable", "label": "Impeccable", "url": "https://github.com/pbakaus/impeccable",
     "how": "its build-something-new flow, commit ba1ff6f", "files": ["PRODUCT.md", "DESIGN.md"]},
    {"name": "the-agency", "label": "The Agency", "url": "https://github.com/msitarzewski/agency-agents",
     "how": "its landing-page workflow with four personas, commit dca2ec4",
     "files": ["specs/copy.md", "specs/design.md", "specs/growth-review.md"]},
    {"name": "frontend-design", "label": "frontend-design", "url": "https://github.com/anthropics/skills/tree/main/skills/frontend-design",
     "how": "Anthropic's skill, commit c82f95b", "files": ["DESIGN.md"]},
    {"name": "baseline", "label": "No skill", "url": None, "how": "the same model with no skill loaded", "files": []},
]
SKIP = [".git", ".impeccable", "shots", "node_modules", "TIMING.md"]
FRAMES = [("desktop-first", 1200), ("mobile-first", 390)]


def copy_site(name, dest):
    if os.path.isdir(dest):
        shutil.rmtree(dest)
    run_folder = os.path.join(BENCH, name, "inhouse")

    def ignore(folder, names):
        skipped = set(shutil.ignore_patterns(*SKIP)(folder, names))
        if os.path.abspath(folder).startswith(run_folder):
            skipped |= {n for n in names if n.endswith((".png", ".webm", ".mp4"))}
        return skipped
    shutil.copytree(os.path.join(BENCH, name), dest, ignore=ignore)


def frames(name, shots):
    made = {}
    for frame, width in FRAMES:
        src = os.path.join(BENCH, "compare", name, f"{frame}.png")
        if not os.path.isfile(src):
            continue
        out = os.path.join(shots, f"{name}-{frame}.webp")
        subprocess.run(["magick", src, "-resize", f"{width}x", "-quality", "78", out], check=True)
        made[frame] = f"bench/shots/{name}-{frame}.webp"
    return made


def shipped_score(name):
    path = os.path.join(BENCH, "finish", f"critique-{name}.md")
    found = re.search(r"Score:\s*(\d+)\s*/\s*16", open(path).read()) if os.path.isfile(path) else None
    return f"{found.group(1)}/16" if found else "?"


def finished_score(name):
    path = os.path.join(BENCH, "finish", "scores.json")
    score = json.load(open(path)).get(name) if os.path.isfile(path) else None
    return f"{score}/16" if score is not None else "?"


def meta(name):
    path = os.path.join(BENCH, "compare", name, "meta.json")
    return json.load(open(path)) if os.path.isfile(path) else {}


SHARED = re.compile(r"(fourth|cuarto)", re.I)


def headline(m):
    """The headline, with the words every contender reached for marked in the accent colour."""
    return SHARED.sub(r"<mark>\1</mark>", html.escape(m.get("h1", "").replace(chr(10), " ")))


def card(c, m, shots, finished):
    e = html.escape
    shipped = f"bench/{c['name']}/index.html"
    live = f"bench/{c['name']}-finish/index.html" if finished else shipped
    skill = f'<a href="{c["url"]}">{e(c["label"])}</a>' if c["url"] else e(c["label"])
    return f"""
<article class="run" id="{c['name']}">
  <header><h3>{skill}</h3><p class="stats">{e(str(m.get('minutes', '?')))} min · {e(str(m.get('agents', '?')))} agents</p></header>
  <div class="frames">
    <a href="{live}"><img src="{shots.get('desktop-first', '')}" alt="{e(c['label'])}, first screen at 1440 wide" loading="lazy"></a>
    <a href="{live}"><img src="{shots.get('mobile-first', '')}" alt="{e(c['label'])}, first screen on a phone" loading="lazy"></a>
  </div>
  <p class="links"><a href="{live}">Open the site{' after one fix round' if finished else ''}</a>{f' <a href="{shipped}">As shipped</a>' if finished else ''} <a href="bench/critiques/critique-{c['name']}.md">Checklist review</a></p>
</article>"""


PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>One brief, five builds: the inhouse bench</title>
<meta name="description" content="One padel-robot brief built five ways: inhouse, Impeccable, The Agency, frontend-design and no skill, with times and live sites.">
<style>
/* Direction: a quiet frame so the five sites carry the colour. Dials ENERGY 1 / RHYTHM 1 / MOTION 1 on purpose.
   System fonts, because the screenshots carry the type. One accent, rust, marks only the words every contender
   reached for ("fourth", "Cuarto"), which is the finding of the bench. */
:root {{ --ground: #f4f1ea; --ink: #1d1b18; --soft: #5f5a52; --line: #d9d3c7; --accent: #c2410c; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; background: var(--ground); color: var(--ink); font: 17px/1.55 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }}
main {{ max-width: 1180px; margin: 0 auto; padding: 56px 24px 96px; }}
h1 {{ font-size: clamp(34px, 5vw, 56px); line-height: 1.05; letter-spacing: -0.02em; margin: 0 0 20px; max-width: 16ch; }}
h2 {{ font-size: 24px; margin: 64px 0 16px; }}
p {{ max-width: 68ch; }}
a {{ color: var(--ink); text-underline-offset: 3px; }}
.brief {{ margin: 24px 0; padding: 18px 22px; background: #fff; border: 1px solid var(--line); max-width: 68ch; }}
.brief b {{ display: block; font-size: 14px; color: var(--soft); margin-bottom: 4px; }}
.brief p {{ margin: 0; }}
mark {{ background: none; color: var(--accent); font-weight: 650; }}
a:focus-visible {{ outline: 2px solid var(--accent); outline-offset: 3px; }}
table {{ border-collapse: collapse; width: 100%; font-variant-numeric: tabular-nums; }}
th, td {{ text-align: left; padding: 10px 12px; border-bottom: 1px solid var(--line); vertical-align: top; }}
th {{ font-size: 14px; color: var(--soft); font-weight: 600; }}
.wrap {{ overflow-x: auto; }}
.run {{ border-top: 1px solid var(--line); padding: 32px 0; }}
.run header {{ display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 18px; }}
.run h3 {{ font-size: 22px; margin: 0; }}
.how {{ color: var(--soft); margin-top: 48px; }}
.stats {{ margin: 0 0 0 auto; color: var(--soft); font-variant-numeric: tabular-nums; }}
.frames {{ display: grid; grid-template-columns: 1fr 200px; gap: 16px; align-items: start; }}
.frames img {{ width: 100%; display: block; border: 1px solid var(--line); background: #fff; }}
.links {{ display: flex; flex-wrap: wrap; gap: 8px 18px; font-size: 15px; margin-top: 14px; }}
code, pre {{ font: 14px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace; }}
pre {{ background: #fff; padding: 16px; overflow-x: auto; border: 1px solid var(--line); }}
@media (max-width: 640px) {{
  .frames {{ grid-template-columns: 1fr 110px; gap: 10px; }} .stats {{ margin-left: 0; }}
  thead {{ display: none; }}
  tr {{ display: grid; grid-template-columns: 1fr auto auto; gap: 4px 14px; padding: 12px 0; border-bottom: 1px solid var(--line); }}
  td {{ border: 0; padding: 0; }}
  tr {{ grid-template-columns: 1fr auto auto auto auto; }}
  td:nth-child(2)::after {{ content: " min"; }} td:nth-child(3)::after {{ content: " agents"; }}
  td:nth-child(4)::before {{ content: "shipped "; }} td:nth-child(5)::before {{ content: "fixed "; }}
  td:nth-child(6) {{ grid-column: 1 / -1; }}
}}
</style>
</head>
<body>
<main>
<h1>One brief, five builds</h1>
<p>Five agent setups got the same brief and no human help. Click a site to open it.</p>
<div class="brief"><b>The brief</b><p>{brief}</p></div>

<div class="wrap"><table>
<thead><tr><th>Setup</th><th>Minutes</th><th>Agents</th><th>Checklist as shipped</th><th>After one fix round</th><th>Headline</th></tr></thead>
<tbody>{rows}</tbody>
</table></div>
<p>{finding}</p>
<p>{review}</p>

{cards}

<p class="how">Claude Opus 5.5 at high effort, {date}. No questions, no image generation, each skill read from a pinned clone. <a href="{repo}/tree/main/bench">Rules and rerun scripts</a>. {stall}</p>
<p><a href="{repo}">inhouse on GitHub</a></p>
</main>
</body>
</html>
"""


def strip_local_paths(root):
    """Rewrite this machine's absolute paths in copied text files, so the public page leaks no home folder."""
    bench, home = os.path.abspath(BENCH), os.path.expanduser("~")
    for folder, _, names in os.walk(root):
        for name in names:
            if not name.endswith((".md", ".html", ".js", ".css", ".json", ".txt", ".svg")):
                continue
            path = os.path.join(folder, name)
            text = open(path, encoding="utf-8", errors="surrogateescape").read()
            clean = text.replace(bench, "inhouse-bench").replace(home, "~")
            if clean != text:
                open(path, "w", encoding="utf-8", errors="surrogateescape").write(clean)


def main(docs):
    shots = os.path.join(docs, "bench", "shots")
    os.makedirs(shots, exist_ok=True)
    open(os.path.join(docs, ".nojekyll"), "w").close()
    rows, cards = [], []
    for c in CONTENDERS:
        if not os.path.isfile(os.path.join(BENCH, c["name"], "index.html")):
            print(f"{c['name']}: not built yet, skipped")
            continue
        copy_site(c["name"], os.path.join(docs, "bench", c["name"]))
        finished = os.path.isfile(os.path.join(BENCH, f"{c['name']}-finish", "index.html"))
        if finished:
            copy_site(f"{c['name']}-finish", os.path.join(docs, "bench", f"{c['name']}-finish"))
        critique = os.path.join(BENCH, "finish", f"critique-{c['name']}.md")
        if os.path.isfile(critique):
            os.makedirs(os.path.join(docs, "bench", "critiques"), exist_ok=True)
            shutil.copy(critique, os.path.join(docs, "bench", "critiques"))
        made, m = frames(c["name"], shots), meta(c["name"])
        cards.append(card(c, m, made, finished))
        after = finished_score(c["name"]) if finished else "own rounds only"
        rows.append(f'<tr><td><a href="#{c["name"]}">{html.escape(c["label"])}</a></td><td>{m.get("minutes", "?")}</td>'
                    f'<td>{m.get("agents", "?")}</td><td>{shipped_score(c["name"])}</td><td>{after}</td><td>{headline(m)}</td></tr>')
        print(f"{c['name']}: copied, {len(made)} frames")
    strip_local_paths(os.path.join(docs, "bench"))
    brief = html.escape(open(os.path.join(BENCH, "brief.md")).read().strip())
    finding = os.environ.get("BENCH_FINDING") or (
        "All five reached for the same idea, the robot as your missing fourth. inhouse did too. "
        "Since the bench, inhouse writes down the obvious answer first and its checks fail a story that uses it. "
        "That change was not part of this run.")
    review = os.environ.get("BENCH_REVIEW") or (
        "Every site then got the same neutral review, 16 checks from WCAG 2.2 AA and basic web hygiene, and the four "
        "others got one fix round from it. inhouse got the review only, since its own process already runs critique "
        "and fix rounds. inhouse's craft rules allow a fictional company's product to be drawn in code as an "
        "illustration, which helps on a bench that bans image generation.")
    stall = os.environ.get("BENCH_STALL") or "inhouse's time includes a 7-minute usage-limit stall."
    page = PAGE.format(brief=brief, rows="".join(rows), cards="".join(cards), finding=html.escape(finding), review=html.escape(review),
                       date="20 December 2026", repo=REPO, stall=html.escape(stall))
    with open(os.path.join(docs, "index.html"), "w") as handle:
        handle.write(page)
    print(f"wrote {os.path.join(docs, 'index.html')}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(__doc__.strip(), file=sys.stderr)
        sys.exit(2)
    main(sys.argv[1])
