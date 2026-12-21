#!/usr/bin/env python3
"""Booster lookup, fact merging, timing and stage checks for the inhouse skill.

Run every command from the site folder, the one that holds inhouse/.

inhouse.py paths                            list the browser, installed boosters and where it looked
inhouse.py merge                            rebuild inhouse/facts.md from inhouse/facts/*.md
inhouse.py log <stage> start|end            add a time line to inhouse/timeline.md
inhouse.py log report                       print each stage's duration and the total
inhouse.py check <stage>                    goal, research, story, direction, motion, orders, state
inhouse.py check slice <file>               one researcher's facts file
inhouse.py check routes <routes-file> <built-folder>
inhouse.py check page <built-folder>

check story and check page fail on any 'avoid:' phrase from inhouse/obvious.md that is not in inhouse/input.md.

Every check runs `check goal` first, so no stage passes without inhouse/goal.md.
"""
import glob
import os
import re
import shutil
import sys
from datetime import datetime

RUN = "inhouse"
GOAL = f"{RUN}/goal.md"
GOAL_LABELS = ["Request", "Deliverable", "Whose site", "Audience", "Primary action", "Not",
               "Other deliverables", "Fictional", "Budget"]
BUDGETS = ("small", "medium", "large")
MODES = ("guided", "auto", "auto full")
WEBSITE = re.compile(r"\b(web ?sites?|sites?|web ?pages?|landing pages?|home ?pages?)\b", re.I)
PROHIBITION = re.compile(r"\b(never|don't|don’t|do not|must not|no)\s", re.I)
CANDIDATE_FILES = {
    "DESIGN.md": "write it with its Dial line",
    "tokens.css": "write the candidate's tokens",
    "desktop.png": "screenshot the candidate at 1440 wide",
    "mobile.png": "screenshot the candidate at 390 wide",
    "refs-compare.md": "run the reference judge on it before gate 2",
}
MOTION_FIELDS = ["Trigger:", "Element:", "Change:", "Duration:", "Reason:", "Reduced motion:"]
VAGUE_TONES = {"clean", "modern", "clean and modern", "professional", "minimal"}
UNITS = r"(?:px|ms|s|fps|vh|vw|rem|em|deg|x|k|pt)\b"
TEXT_EXT = {".html", ".htm", ".md", ".mdx", ".txt", ".json", ".js", ".jsx", ".ts", ".tsx",
            ".astro", ".vue", ".svelte", ".css", ".svg", ".xml", ".yml", ".yaml"}
SKIP_DIRS = {"node_modules", ".git", RUN, ".hallmark"}
PLACEHOLDERS = ["[LOGO]", "[REAL DATA]", "lorem ipsum", "Coming soon"]

BOOSTERS = ["hallmark", "antislop", "antislop-ui", "antislop-copywriting", "impeccable",
            "arena", "swarm", "interrogate", "unslop"]
PROJECT_DIRS = [".agents/skills", ".claude/skills", ".cursor/skills", ".gemini/skills", ".opencode/skills"]
HOME_DIRS = [".agents/skills", ".cursor/skills", ".codex/skills", ".gemini/skills", ".gemini/config/skills",
             ".config/opencode/skills", ".config/agents/skills", ".pi/agent/skills"]


def read(path):
    with open(path, encoding="utf-8", errors="replace") as handle:
        return handle.read()


def need(errors, *files):
    missing = [f for f in files if not os.path.isfile(f)]
    errors += [f"missing file: {f} (see SKILL.md for the stage that writes it)" for f in missing]
    return not missing


def label(text, name):
    match = re.search(rf"^[-* ]*{re.escape(name)}:[ \t]*(.*)$", text, re.M | re.I)
    return match.group(1).strip() if match else None


def listed(path):
    if not os.path.isfile(path):
        return []
    lines = (re.sub(r"^\s*[-*]\s*", "", line).strip() for line in read(path).splitlines())
    return [line for line in lines if line and not line.startswith("#")]


def section(text, heading):
    match = re.search(rf"^{re.escape(heading)}\s*$(.*?)(?=^## |\Z)", text, re.M | re.S)
    return match.group(1).strip() if match else None


def has(text, phrase):
    flags = 0 if any(c.isupper() for c in phrase) else re.I
    return re.search(r"(?<![A-Za-z0-9])" + re.escape(phrase) + r"(?![A-Za-z0-9])", text, flags)


def mentions(text, phrase):
    """Case-blind, ignores markup and line breaks between the phrase's words."""
    words = r"\s+".join(re.escape(word) for word in phrase.split())
    return re.search(r"(?<![A-Za-z0-9])" + words + r"(?![A-Za-z0-9])", re.sub(r"<[^>]*>", " ", text), re.I)


# ---------- paths ----------

def home():
    return os.path.expanduser("~")


def claude_dirs():
    dirs = [os.environ.get("CLAUDE_CONFIG_DIR", "")] + sorted(glob.glob(os.path.join(home(), ".claude*")))
    return [d for d in dict.fromkeys(dirs) if d and os.path.isdir(d)]


def search_roots():
    roots = [p for p in os.environ.get("INHOUSE_SKILLS_PATH", "").split(os.pathsep) if p]
    here = os.path.abspath(__file__)
    roots += [os.path.dirname(os.path.dirname(os.path.dirname(here))),
              os.path.dirname(os.path.dirname(os.path.dirname(os.path.realpath(here))))]
    folder = os.getcwd()
    while True:
        roots += [os.path.join(folder, d) for d in PROJECT_DIRS]
        if os.path.exists(os.path.join(folder, ".git")) or os.path.dirname(folder) == folder:
            break
        folder = os.path.dirname(folder)
    roots += [os.path.join(home(), d) for d in HOME_DIRS[:1]]
    roots += [os.path.join(d, "skills") for d in claude_dirs()]
    roots += [os.path.join(home(), d) for d in HOME_DIRS[1:]]
    return list(dict.fromkeys(roots))


def cache_patterns():
    pattern = os.path.join("plugins", "cache", "*", "*", "*", "skills")
    bases = claude_dirs() + [os.path.join(home(), ".codex"), os.path.join(home(), ".cursor")]
    return [os.path.join(b, pattern) for b in bases] + [
        os.path.join(home(), ".gemini", "extensions", "*", "skills"),
        os.path.join(home(), ".gemini", "config", "plugins", "*", "skills")]


def find_skill(name, roots, patterns):
    for root in roots:
        path = os.path.join(root, name, "SKILL.md")
        if os.path.isfile(path):
            return path
    cached = [p for pat in patterns for p in glob.glob(os.path.join(pat, name, "SKILL.md"))]
    return max(cached, key=os.path.getmtime) if cached else None


def browser():
    for tool in ("agent-browser", "playwright"):
        if shutil.which(tool):
            return f"{tool} {shutil.which(tool)}"
    try:
        import importlib.util
        if importlib.util.find_spec("playwright"):
            return "playwright (python module)"
    except (ImportError, ValueError):
        pass
    return None


def paths():
    roots, patterns = search_roots(), cache_patterns()
    git = shutil.which("git")
    print(f"python3\t{sys.executable}")
    print(f"git\t{git or 'NOT FOUND'}")
    found_browser = browser()
    print(f"browser\t{found_browser}" if found_browser else
          "warning: no headless browser found. Install agent-browser or Playwright to take screenshots.")
    wanted = BOOSTERS + [n for n in re.split(r"[\s,]+", os.environ.get("INHOUSE_IMAGE_SKILL", "")) if n]
    off = os.environ.get("INHOUSE_BOOSTERS", "").lower() == "off"
    if off:
        print("boosters off (INHOUSE_BOOSTERS=off): seats use inhouse's own references only")
    found = {name: None if off else find_skill(name, roots, patterns) for name in dict.fromkeys(wanted)}
    for name, path in found.items():
        if path:
            print(f"booster\t{name}\t{path}")
    for name, path in found.items():
        if not path:
            print(f"optional, not installed: {name}")
    config = os.path.join(os.environ.get("XDG_CONFIG_HOME") or os.path.join(home(), ".config"), "inhouse")
    taste, models = os.path.join(config, "taste.md"), os.path.join(config, "models.md")
    print(f"taste\t{taste}\t{'exists' if os.path.isfile(taste) else 'not yet written'}")
    if os.path.isfile(models):
        print(f"model settings\t{models}")
    print("looked in:")
    for place in roots + patterns:
        print(f"  {place}")
    return [] if git else ["git not found: install git, the run commits at every gate"]


# ---------- goal ----------

def goal_text():
    return read(GOAL) if os.path.isfile(GOAL) else ""


def fictional():
    return (label(goal_text(), "Fictional") or "").lower() == "yes"


def goal(errors):
    if not os.path.isfile(GOAL):
        errors.append(f"missing file: {GOAL} (write it at intake, before research: SKILL.md step 5)")
        return
    text = goal_text()
    values = {}
    for name in GOAL_LABELS:
        value = label(text, name)
        if value is None:
            errors.append(f"{GOAL} has no '{name}:' line (add it: SKILL.md step 5 lists every line)")
        elif not value:
            errors.append(f"{GOAL} has an empty '{name}:' line (write a value, or 'none')")
        values[name] = value or ""
    deliverable = values["Deliverable"]
    if deliverable and not WEBSITE.search(deliverable):
        errors.append(f"{GOAL} Deliverable is not a website: {deliverable}. inhouse builds websites only. "
                      "Stop and tell the user (SKILL.md step 6).")
    if values["Fictional"] and values["Fictional"].lower() not in ("yes", "no"):
        errors.append(f"{GOAL} Fictional must be 'yes' or 'no', not: {values['Fictional']}")
    if values["Budget"] and values["Budget"].lower() not in BUDGETS:
        errors.append(f"{GOAL} Budget must be one of {', '.join(BUDGETS)}, not: {values['Budget']}")
    other = values["Other deliverables"].lower().rstrip(".")
    if other and other not in ("none", "no", "-") and not label(text, "Decided"):
        errors.append(f"{GOAL} lists other deliverables ({values['Other deliverables']}) but has no 'Decided:' line. "
                      "Show goal.md to the user and record the answer, or in auto full write "
                      "'Decided: website only, the rest listed under Not built'.")


# ---------- facts ----------

def fact_lines(text):
    return [line.strip() for line in text.splitlines() if line.strip().startswith("- ")]


def fact_problem(line, is_fictional, banned):
    """Return what is wrong with one '- <fact> | <source>' line, or None."""
    if " | " not in line:
        return "not a '- <fact> | <source>' line"
    fact, source = (part.strip() for part in line[2:].rsplit(" | ", 1))
    if " | " in fact:
        return "more than one ' | ' on the line: keep one source"
    if not fact or not source:
        return "fact or source is empty"
    if source == "invented":
        return None if is_fictional else ("source 'invented' but inhouse/goal.md says Fictional: no: "
                                          "find a real source or leave the fact off")
    urls = re.findall(r"https?://", source)
    if len(urls) > 1 or (urls and not source.startswith(("http://", "https://"))):
        return "more than one source, or text before the URL: keep one URL or path"
    if not urls and not os.path.exists(os.path.expanduser(source)):
        return "source is neither a URL nor an existing file path"
    if not urls and os.path.abspath(source).startswith(os.path.abspath(f"{RUN}/facts")):
        return "fact cites the facts files as its own source: cite where it came from"
    for item in banned:
        inside = item in source if urls else os.path.abspath(source).startswith(os.path.abspath(item))
        if item and inside:
            return f"source is off limits ({item})"
    return None


def slice_check(errors, path):
    if not need(errors, path):
        return
    is_fictional, banned = fictional(), listed(f"{RUN}/off-limits.md")
    count = 0
    for number, line in enumerate(read(path).splitlines(), 1):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        count += 1
        problem = fact_problem(line, is_fictional, banned) if line.startswith("- ") else \
            "not a '- <fact> | <source>' line (notes go in your report, not the slice)"
        if problem:
            errors.append(f"{path}:{number}: {problem}: {line}")
    if not count:
        errors.append(f"{path} has no fact lines: write one '- <fact> | <source>' per line")


def slice_lines():
    parts = sorted(glob.glob(f"{RUN}/facts/*.md"))
    return parts, list(dict.fromkeys(line for part in parts for line in fact_lines(read(part))))


def merge():
    parts, lines = slice_lines()
    if not parts:
        return [f"no files in {RUN}/facts/ (each researcher writes {RUN}/facts/<slice>.md)"]
    with open(f"{RUN}/facts.md", "w", encoding="utf-8") as handle:
        handle.write("# Facts\n\nBuilt by inhouse.py merge from inhouse/facts/*.md. "
                     "Edit a slice and merge again; never edit this file.\n\n" + "\n".join(lines) + "\n")
    print(f"{RUN}/facts.md: {len(lines)} facts from {len(parts)} files")
    return []


def research(errors):
    if not need(errors, f"{RUN}/facts.md", f"{RUN}/assets.md", f"{RUN}/refs/shortlist.md"):
        return
    facts = fact_lines(read(f"{RUN}/facts.md"))
    if not facts:
        errors.append(f"{RUN}/facts.md has no '- fact | source' lines: run inhouse.py merge")
    _, merged = slice_lines()
    errors += [f"{RUN}/facts.md line is in no slice (edit the slice, then run inhouse.py merge): {line}"
               for line in facts if line not in merged]
    if any(line not in facts for line in merged):
        errors.append(f"{RUN}/facts.md is older than {RUN}/facts/: run inhouse.py merge")
    errors += [f"competitor notes go in {RUN}/research/, not {RUN}/facts/: move {path} and merge again"
               for path in glob.glob(f"{RUN}/facts/*competitor*")]
    is_fictional, banned = fictional(), listed(f"{RUN}/off-limits.md")
    for line in facts:
        problem = fact_problem(line, is_fictional, banned)
        if problem:
            errors.append(f"{RUN}/facts.md: {problem}: {line} (fix the slice, then merge)")
    if not re.search(r"https?://", read(f"{RUN}/refs/shortlist.md")):
        errors.append(f"{RUN}/refs/shortlist.md lists no site URL")


# ---------- rules and orders ----------

def rules():
    never, require = [], []
    for line in listed(f"{RUN}/rules.md"):
        match = re.match(r"(never|require):\s*(.+)$", line, re.I)
        if match:
            (never if match.group(1).lower() == "never" else require).append(match.group(2).strip())
    return never, require


def parse_orders(errors):
    path = f"{RUN}/orders.md"
    if not os.path.isfile(path):
        return []
    orders, ids = [], re.findall(r"^## (O\d+)\s*$", read(path), re.M)
    for block in re.split(r"^## ", read(path), flags=re.M)[1:]:
        title = block.splitlines()[0].strip()
        if not re.fullmatch(r"O\d+", title):
            errors.append(f"{path}: heading '## {title}' is not an order id like '## O3'")
            continue
        if ids.count(title) > 1:
            errors.append(f"{path}: {title} appears twice: give the later order the next free number")
        said, scope, status = (label(block, name) or "" for name in ("Said", "Scope", "Status"))
        if not said:
            errors.append(f"{path}: {title} has no 'Said:' line (the owner's words, verbatim)")
        if not re.fullmatch(r"(site|page \S.*|screen \S+)", scope, re.I):
            errors.append(f"{path}: {title} Scope must be 'site', 'page <name>' or 'screen <n>', not: '{scope}'")
        superseded = re.fullmatch(r"superseded by (.+)", status, re.I)
        if superseded and not (re.fullmatch(r"O\d+", superseded.group(1).strip())
                               and superseded.group(1).strip() in ids and superseded.group(1).strip() != title):
            errors.append(f"{path}: {title} is superseded by '{superseded.group(1).strip()}'. Only the owner "
                          "supersedes an order, with a later order. Undo the change and put the finding to "
                          "the owner as a decision at the next gate.")
        elif not superseded and status.lower() not in ("open", "done"):
            errors.append(f"{path}: {title} Status must be 'open', 'done' or 'superseded by O<n>', not: '{status}'")
        expects = []
        for value in re.findall(r"^[-* ]*Expect:[ \t]*(.*)$", block, re.M):
            match = re.fullmatch(r"(never|require|file):\s*(.+)", value.strip(), re.I)
            if match:
                expects.append((match.group(1).lower(), match.group(2).strip()))
            else:
                errors.append(f"{path}: {title} Expect line must read 'never: <text>', 'require: <text>' "
                              f"or 'file: <path>': {value}")
        orders.append({"id": title, "status": status.lower(), "expects": expects})
    return orders


def missing_files(order):
    return [text for kind, text in order["expects"] if kind == "file" and not os.path.isfile(text)]


def orders(errors):
    found = parse_orders(errors)
    if not os.path.isfile(f"{RUN}/orders.md"):
        print(f"no {RUN}/orders.md yet: the owner has given no orders")
        return
    for order in found:
        if order["status"] in ("open", "done") and not order["expects"]:
            print(f"warning: {RUN}/orders.md {order['id']} has no Expect: line, so no check tests it. Add "
                  "'Expect: never:', 'require:' or 'file:' for each part a script can test (SKILL.md, Owner orders)")
        if order["status"] == "done":
            errors += [f"{RUN}/orders.md {order['id']} is done but its expected file is missing: {name} "
                       "(make the file, or set the order back to open)" for name in missing_files(order)]
    print(f"{len(found)} orders, {sum(o['status'] == 'open' for o in found)} open")


# ---------- obvious answers ----------

def avoided():
    """Phrases from inhouse/obvious.md that a default agent would write, minus any in the owner's material."""
    material = read(f"{RUN}/input.md") if os.path.isfile(f"{RUN}/input.md") else ""
    phrases = [m.strip() for m in re.findall(r"^[-* ]*avoid:[ \t]*(.+)$", read(f"{RUN}/obvious.md"), re.M | re.I)]
    return [p for p in dict.fromkeys(phrases) if p and not mentions(material, p)], len(phrases)


def obvious(errors, files):
    path = f"{RUN}/obvious.md"
    if not os.path.isfile(path):
        errors.append(f"missing file: {path} (the default probe writes it at the start of the story stage: "
                      "SKILL.md, Stages)")
        return
    phrases, total = avoided()
    if not total:
        errors.append(f"{path} has no 'avoid: <phrase>' line: the default probe writes one per distinctive "
                      "name, headline phrase and hero visual it gave")
    for name, text in files:
        errors += [f"{name} uses an obvious answer from {path}: \"{p}\". Write something a default agent "
                   "would not (SKILL.md, story stage)." for p in phrases if mentions(text, p)]


# ---------- stages ----------

def story(errors):
    if not need(errors, f"{RUN}/brief.md", f"{RUN}/story.md", f"{RUN}/facts.md"):
        return
    brief, text, facts = read(f"{RUN}/brief.md"), read(f"{RUN}/story.md"), read(f"{RUN}/facts.md")
    tone = label(brief, "Tone")
    if not tone:
        errors.append(f"{RUN}/brief.md has no 'Tone:' line")
    elif tone.lower().rstrip(".") in VAGUE_TONES:
        errors.append(f"{RUN}/brief.md tone is too vague to design from: {tone}. Name an extreme, e.g. 'stark'")
    for name in ("Audience", "Action", "Primary action"):
        if label(brief, name) is not None:
            errors.append(f"{RUN}/brief.md has a '{name}:' line: it lives in {GOAL} only, so delete it here")
    for heading in ("## Concept", "## Storyboard", "## Premises"):
        body = section(text, heading)
        if body is None:
            errors.append(f"{RUN}/story.md has no '{heading}' heading")
        elif not body:
            errors.append(f"{RUN}/story.md has nothing under '{heading}'")
    blocks = re.split(r"^### ", section(text, "## Storyboard") or "", flags=re.M)[1:]
    if section(text, "## Storyboard") and not blocks:
        errors.append(f"{RUN}/story.md Storyboard has no '### <screen>' blocks")
    for block in blocks:
        if not label(block, "Why"):
            errors.append(f"{RUN}/story.md storyboard block '{block.splitlines()[0].strip()}' has no 'Why:' line "
                          "(the visitor's question this screen answers)")
    for match in re.finditer(r"(?<![\w.,])(\d[\d,.]*\d%?|\d%)(?![\d])", text):
        number = match.group(1)
        if re.match(r"\s?" + UNITS, text[match.end():match.end() + 5]):
            continue
        if not re.search(r"(?<![\d.,])" + re.escape(number) + r"(?![\d])", facts):
            errors.append(f"number in {RUN}/story.md that is not in {RUN}/facts.md: {number} "
                          "(source it in a slice, or cut it)")
    never, _ = rules()
    errors += [f"{RUN}/story.md breaks a rule, never: {phrase}" for phrase in never if has(text, phrase)]
    obvious(errors, [(f"{RUN}/brief.md", brief), (f"{RUN}/story.md", text)])


def dial(errors, path):
    if not re.search(r"^Dial:\s*ENERGY [123] / RHYTHM [123] / MOTION [123]", read(path), re.M):
        errors.append(f"{path} has no 'Dial: ENERGY n / RHYTHM n / MOTION n' line with values 1 to 3")


def direction(errors):
    candidates = sorted(d for d in glob.glob(f"{RUN}/directions/*/") if os.path.isdir(d))
    if not candidates:
        errors.append(f"no candidate folders in {RUN}/directions/ (each designer writes {RUN}/directions/<premise>/)")
    for folder in candidates:
        name = os.path.basename(folder.rstrip("/"))
        for file, fix in CANDIDATE_FILES.items():
            if not os.path.isfile(os.path.join(folder, file)):
                errors.append(f"candidate {name} has no {file} in {folder} ({fix})")
        if os.path.isfile(os.path.join(folder, "DESIGN.md")):
            dial(errors, os.path.join(folder, "DESIGN.md"))
    if os.path.isfile("DESIGN.md"):
        dial(errors, "DESIGN.md")
        need(errors, "tokens.css")


def motion(errors):
    if not need(errors, f"{RUN}/motion.md"):
        return
    blocks = re.split(r"^## ", read(f"{RUN}/motion.md"), flags=re.M)[1:]
    reveals = [b for b in blocks if any(field in b for field in MOTION_FIELDS)]
    if not reveals:
        errors.append(f"{RUN}/motion.md has no reveal blocks ('## <reveal>' with labelled lines)")
    for block in reveals:
        title = block.splitlines()[0].strip()
        for field in MOTION_FIELDS:
            match = re.search(rf"^[-* ]*{field}\s*(.*)$", block, re.M)
            value = match.group(1).strip() if match else ""
            if len(value) < 3 or (field == "Duration:" and not re.search(r"\d", value)):
                errors.append(f"{RUN}/motion.md reveal '{title}' has no usable '{field}' line")


def served(folder, route):
    path = route.split("?")[0].split("#")[0].strip("/")
    options = ["index.html"] if not path else [path, f"{path}.html", f"{path}/index.html"]
    return any(os.path.isfile(os.path.join(folder, option)) for option in options)


def routes(errors, listfile, folder):
    if not need(errors, listfile):
        return
    if not os.path.isdir(folder):
        errors.append(f"not a folder: {folder} (pass the built output, e.g. dist/)")
        return
    text = read(listfile)
    wanted = re.findall(r"^[-*]\s+(/\S*)", text, re.M)
    if not wanted:
        errors.append(f"{listfile} lists no routes: write one '- /path' line per route the current site serves")
    dropped = {m.group(1).strip("/"): m.group(2).strip()
               for m in re.finditer(r"^Dropped:\s*(/\S*)\s*(.*)$", text, re.M)}
    mode = (label(read(f"{RUN}/state.md"), "Mode") or "").lower() if os.path.isfile(f"{RUN}/state.md") else ""
    for route in wanted:
        if served(folder, route):
            continue
        note = dropped.get(route.strip("/"))
        if note is None:
            errors.append(f"route {route} is served by the current site but not by {folder}: build it, port it, "
                          f"or drop it with the owner's approval as 'Dropped: {route} | approved: <who, when>' "
                          f"in {listfile}")
        elif re.search(r"\|\s*approved:\s*\S", note):
            continue
        elif re.search(r"\|\s*reported:\s*\S", note) and mode == "auto full":
            continue
        else:
            errors.append(f"route {route} is dropped without approval in {listfile}: put it to the owner and add "
                          "'| approved: <who, when>', or in auto full add '| reported: auto full' and list it "
                          "in the final report")


def page(errors, folder):
    if not os.path.isdir(folder):
        errors.append(f"not a folder: {folder} (pass the folder that holds the built site)")
        return
    if not need(errors, f"{RUN}/input.md", f"{RUN}/rules.md"):
        return
    never, require = rules()
    if not never and not require:
        print(f"warning: {RUN}/rules.md has no never: or require: lines, so this check tests no rule")
    none_line = any(re.match(r"none:\s*\S", line, re.I) for line in listed(f"{RUN}/rules.md"))
    word = PROHIBITION.search(read(f"{RUN}/input.md"))
    if word and not never and not none_line:
        errors.append(f"{RUN}/input.md says '{word.group(1)}' but {RUN}/rules.md has no never: lines. Write each "
                      "prohibition as 'never: <exact text>', or add 'none: <why the material forbids nothing>'")
    checks = [("rule", None, "never", p) for p in never] + [("rule", None, "require", p) for p in require]
    for order in parse_orders(errors):
        if order["status"] in ("open", "done"):
            checks += [("order", order["id"], kind, text) for kind, text in order["expects"] if kind != "file"]
            errors += [f"file required by owner order {order['id']} ({RUN}/orders.md) is missing: {name}"
                       for name in missing_files(order)]
    texts = []
    seen, notes, count, said_fictional = set(), {}, 0, False
    for root, dirs, files in os.walk(folder):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for name in files:
            path = os.path.join(root, name)
            errors += [f"file name breaks a rule, never: {p} ({path})" for _, _, k, p in checks
                       if k == "never" and has(name, p)]
            if os.path.splitext(name)[1].lower() not in TEXT_EXT or os.path.getsize(path) > 2_000_000:
                continue
            text, count = read(path), count + 1
            texts.append((path, text))
            said_fictional = said_fictional or bool(re.search(r"\bfictional\b", text, re.I))
            for source, oid, kind, phrase in checks:
                if not has(text, phrase):
                    continue
                if kind == "require":
                    seen.add((oid, phrase))
                elif source == "order":
                    errors.append(f"{path} breaks owner order {oid}, never: {phrase} ({RUN}/orders.md)")
                else:
                    errors.append(f"{path} breaks a rule, never: {phrase} ({RUN}/rules.md)")
            for mark in PLACEHOLDERS:
                if mark.lower() in text.lower():
                    notes.setdefault(mark, []).append(path)
    for source, oid, kind, phrase in checks:
        if kind == "require" and (oid, phrase) not in seen:
            owner = f"owner order {oid} ({RUN}/orders.md)" if oid else f"a rule ({RUN}/rules.md)"
            errors.append(f"text required by {owner} is nowhere on the site: {phrase}")
    obvious(errors, texts)
    if fictional() and not said_fictional:
        errors.append(f"{GOAL} says Fictional: yes but no page says the company is fictional: "
                      "add one small line, e.g. in the footer")
    for mark, where in notes.items():
        print(f"note: placeholder '{mark}' in {len(where)} file(s), first {where[0]}")
    print(f"scanned {count} text files against {len(checks)} rule and order lines")


def state(errors):
    path = f"{RUN}/state.md"
    if not need(errors, path):
        return
    text = read(path)
    mode, budget, step = (label(text, name) for name in ("Mode", "Budget", "Next step"))
    if (mode or "").lower() not in MODES:
        errors.append(f"{path} needs a 'Mode:' line with one of: {', '.join(MODES)}")
    if (budget or "").lower() not in BUDGETS:
        errors.append(f"{path} needs a 'Budget:' line with one of: {', '.join(BUDGETS)}")
    elif budget.lower() != (label(goal_text(), "Budget") or "").lower():
        errors.append(f"{path} Budget ({budget}) differs from {GOAL}: change both together")
    if not step:
        errors.append(f"{path} needs a 'Next step:' line saying what runs next")


# ---------- timing ----------

def log(stage, action):
    if re.search(r"\s", stage):
        return [f"stage name has a space: '{stage}'. Use the one-word name from the SKILL.md Stages table, "
                "e.g. motion-spec, or 'log report' drops the line"]
    os.makedirs(RUN, exist_ok=True)
    stamp = datetime.now().astimezone().isoformat(timespec="seconds")
    with open(f"{RUN}/timeline.md", "a", encoding="utf-8") as handle:
        handle.write(f"- {stamp} {stage} {action}\n")
    print(f"{stage} {action} {stamp}")
    return []


def report():
    path = f"{RUN}/timeline.md"
    if not os.path.isfile(path):
        return [f"missing file: {path} (log each stage with 'inhouse.py log <stage> start|end')"]
    opened, totals, runs, first, last = {}, {}, {}, None, None
    for line in read(path).splitlines():
        match = re.match(r"^- (\S+) (\S+) (start|end)\s*$", line)
        if not match:
            continue
        when, stage, action = datetime.fromisoformat(match.group(1)), match.group(2), match.group(3)
        first, last = first or when, when
        totals.setdefault(stage, 0.0)
        if action == "start":
            opened[stage] = when
        elif stage in opened:
            totals[stage] += (when - opened.pop(stage)).total_seconds() / 60
            runs[stage] = runs.get(stage, 0) + 1
    print("| Stage | Runs | Minutes |\n|---|---|---|")
    for stage, minutes in totals.items():
        if stage in opened:
            print(f"| {stage} | {runs.get(stage, 0)} | open since {opened[stage].isoformat()} |")
        else:
            print(f"| {stage} | {runs.get(stage, 0)} | {minutes:.0f} |")
    total = (last - first).total_seconds() / 60 if first else 0
    print(f"| total, first start to last line | | {total:.0f} |")
    return []


# ---------- main ----------

CHECKS = {"goal": (lambda e: None, 0), "research": (research, 0), "story": (story, 0),
          "direction": (direction, 0), "motion": (motion, 0), "orders": (orders, 0), "state": (state, 0),
          "slice": (slice_check, 1), "routes": (routes, 2), "page": (page, 1)}


def usage():
    print(__doc__.strip(), file=sys.stderr)
    return 2


def main(argv):
    args = argv[1:]
    if args == ["paths"]:
        errors = paths()
    elif args == ["merge"]:
        errors = merge()
    elif args == ["log", "report"]:
        errors = report()
    elif len(args) == 3 and args[0] == "log" and args[2] in ("start", "end"):
        errors = log(args[1], args[2])
    elif len(args) >= 2 and args[0] == "check" and args[1] in CHECKS:
        func, count = CHECKS[args[1]]
        if len(args) != 2 + count:
            return usage()
        errors = []
        goal(errors)
        func(errors, *args[2:])
    else:
        return usage()
    for error in errors:
        print(error, file=sys.stderr)
    if args[0] == "check":
        print("FAIL" if errors else "PASS")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
