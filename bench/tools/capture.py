#!/usr/bin/env python3
"""Capture every bench site the same way, each in its own browser session.

BENCH_DIR=<folder with one run folder per contender> python3 capture.py [contender ...]

For each contender: serve its folder on a free port, open it in an isolated
agent-browser session, and save first-screen and full-page frames at three widths
to compare/<contender>/. Writes compare/<contender>/meta.json with console errors
and timing from TIMING.md.
"""
import json
import os
import re
import socket
import subprocess
import sys
import time

BENCH = os.environ.get("BENCH_DIR") or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(BENCH, "compare")
VIEWS = [("desktop", 1440, 900), ("mobile", 390, 844), ("wide", 1920, 1080)]
CONTENDERS = ["inhouse", "impeccable", "the-agency", "frontend-design", "baseline"]


def free_port():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def ab(session, *args):
    result = subprocess.run(["agent-browser", "--session", session, *args],
                            capture_output=True, text=True, timeout=120)
    return result.stdout.strip()


def site_root(name):
    folder = os.path.join(BENCH, name)
    for sub in ("", "dist", "site", "public"):
        if os.path.isfile(os.path.join(folder, sub, "index.html")):
            return os.path.join(folder, sub)
    return None


def timing(name):
    path = os.path.join(BENCH, name, "TIMING.md")
    text = open(path).read() if os.path.isfile(path) else ""
    get = lambda key: (re.search(rf"^{key}:\s*(\S+)", text, re.M) or [None, None])[1]
    start, end, agents = get("Start"), get("End"), get("Agents")
    minutes = None
    if start and end:
        parse = lambda t: time.mktime(time.strptime(t.rstrip("Z")[:19], "%Y-%m-%dT%H:%M:%S"))
        minutes = round((parse(end) - parse(start)) / 60, 1)
    return {"start": start, "end": end, "minutes": minutes, "agents": agents}


def scroll_through(session):
    height = int(float(ab(session, "eval", "document.documentElement.scrollHeight") or 0) or 0)
    for y in range(0, height + 1, 600):
        ab(session, "eval", f"window.scrollTo(0,{y})")
        time.sleep(0.25)
    ab(session, "eval", "window.scrollTo(0,0)")
    time.sleep(1.5)


def capture(name):
    root = site_root(name)
    if not root:
        print(f"{name}: no index.html, skipped")
        return
    out = os.path.join(OUT, name)
    os.makedirs(out, exist_ok=True)
    port = free_port()
    server = subprocess.Popen([sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1"],
                              cwd=root, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    session = f"bench-{name}"
    try:
        time.sleep(0.8)
        url = f"http://127.0.0.1:{port}/"
        ab(session, "errors", "--clear")
        for view, width, height in VIEWS:
            ab(session, "set", "viewport", str(width), str(height))
            ab(session, "open", url)
            time.sleep(3)
            ab(session, "eval", "document.documentElement.style.scrollbarWidth='none'")
            ab(session, "screenshot", os.path.join(out, f"{view}-first.png"))
            scroll_through(session)
            ab(session, "screenshot", "--full", os.path.join(out, f"{view}-full.png"))
        errors = ab(session, "errors")
        title = ab(session, "get", "title")
        h1 = ab(session, "eval", "(document.querySelector('h1')||{}).innerText||''").strip('"')
        meta = {"name": name, "title": title, "h1": h1, "errors": errors, **timing(name)}
        with open(os.path.join(out, "meta.json"), "w") as handle:
            json.dump(meta, handle, indent=2)
        print(f"{name}: {meta['minutes']} min, agents {meta['agents']}, title {title!r}")
    finally:
        ab(session, "close")
        server.terminate()


if __name__ == "__main__":
    for contender in sys.argv[1:] or CONTENDERS:
        capture(contender)
