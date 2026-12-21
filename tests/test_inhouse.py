"""Behaviour tests for skills/inhouse/scripts/inhouse.py.

Each test builds a passing run folder in a temp dir, breaks one thing the way a
past run broke it, and checks the exit code and the line that names the problem.
Run: python3 -m unittest discover -s tests
"""
import os
import subprocess
import sys
import tempfile
import unittest

SCRIPT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "skills", "inhouse", "scripts", "inhouse.py")

GOAL = """Request: Build a site for Northwind Kilns, a small pottery kiln maker.
Deliverable: the public website of Northwind Kilns, home page first
Whose site: Northwind Kilns
Audience: studio potters choosing their first kiln
Primary action: book a call
Not: a pitch deck
Other deliverables: none
Fictional: no
Budget: small
"""

STORY = """## Concept
A kiln you can trust with a year of work.

## Storyboard
### Hero
Learns: what the kiln is.
Why: what is this and is it for me?
Copy: Fires to 1300 degrees.

### Call
Learns: how to talk to someone.
Why: how do I start?
Copy: Book a call.

## Premises
- The kiln itself, photographed.
- The type.
"""

MOTION = """## Hero rise
Trigger: page load
Element: hero image
Change: opacity 0 to 1
Duration: 400ms, ease-out
Reason: the hero screen
Reduced motion: shown at once
"""

OBVIOUS = """## Headlines
1. Kilns that never let you down.

## Avoid
avoid: never let you down
avoid: electric kilns
"""

ORDERS = """## O1
Said: "keep the phone number in the footer"
Scope: site
Status: open
Expect: require: 555 0100
"""


class Run:
    """A passing run folder that a test can break one file at a time."""

    def __init__(self, root):
        self.root = root
        files = {
            "inhouse/input.md": "Northwind Kilns makes electric kilns. Never mention the old brand.\n",
            "inhouse/goal.md": GOAL,
            "inhouse/rules.md": "- never: Oldbrand\n",
            "inhouse/off-limits.md": "",
            "inhouse/facts/own.md": "- Fires to 1300 degrees | https://example.com/specs\n",
            "inhouse/assets.md": "- logo | fixed\n",
            "inhouse/refs/shortlist.md": "- https://example.org | outside | the type\n",
            "inhouse/brief.md": "Tone: stark\n\nPositioning paragraph.\n",
            "inhouse/obvious.md": OBVIOUS,
            "inhouse/story.md": STORY,
            "inhouse/motion.md": MOTION,
            "inhouse/orders.md": ORDERS,
            "inhouse/state.md": "Mode: guided\nBudget: small\nNext step: page\n",
            "inhouse/routes.md": "- /\n- /about/\n",
            "dist/index.html": "<h1>Fires to 1300 degrees</h1><footer>555 0100</footer>",
            "dist/about/index.html": "<h1>About</h1>",
        }
        for candidate in ("1-kiln", "2-type"):
            folder = f"inhouse/directions/{candidate}/"
            files[folder + "DESIGN.md"] = "Dial: ENERGY 2 / RHYTHM 2 / MOTION 1\n"
            for name in ("tokens.css", "desktop.png", "mobile.png", "refs-compare.md"):
                files[folder + name] = "x\n"
        for path, text in files.items():
            self.write(path, text)
        self.run("merge")

    def write(self, path, text):
        full = os.path.join(self.root, path)
        os.makedirs(os.path.dirname(full), exist_ok=True)
        with open(full, "w", encoding="utf-8") as handle:
            handle.write(text)

    def remove(self, path):
        os.remove(os.path.join(self.root, path))

    def read(self, path):
        with open(os.path.join(self.root, path), encoding="utf-8") as handle:
            return handle.read()

    def run(self, *args, env=None):
        done = subprocess.run([sys.executable, SCRIPT, *args], cwd=self.root, env=env,
                              stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
        return done.returncode, done.stdout


class InhouseTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.site = Run(self.tmp.name)

    def assertFails(self, args, line):
        code, out = self.site.run(*args)
        self.assertEqual(code, 1, out)
        self.assertIn(line, out)

    def test_passing_run(self):
        for args in (["goal"], ["research"], ["slice", "inhouse/facts/own.md"], ["story"], ["direction"],
                     ["motion"], ["orders"], ["state"], ["routes", "inhouse/routes.md", "dist"], ["page", "dist"]):
            code, out = self.site.run("check", *args)
            self.assertEqual(code, 0, f"check {args}: {out}")
            self.assertIn("PASS", out)

    def test_no_goal_fails_every_stage(self):
        self.site.remove("inhouse/goal.md")
        self.assertFails(["check", "research"], "missing file: inhouse/goal.md (write it at intake")

    def test_deliverable_not_a_website(self):
        self.site.write("inhouse/goal.md", GOAL.replace(
            "the public website of Northwind Kilns, home page first", "a strategy presentation for investors"))
        self.assertFails(["check", "goal"], "Deliverable is not a website")

    def test_other_deliverables_need_a_decision(self):
        self.site.write("inhouse/goal.md", GOAL.replace("Other deliverables: none", "Other deliverables: a pitch deck"))
        self.assertFails(["check", "goal"], "but has no 'Decided:' line")

    def test_fact_without_source(self):
        self.site.write("inhouse/facts/own.md", "- Fires to 1300 degrees\n")
        self.assertFails(["check", "slice", "inhouse/facts/own.md"], "not a '- <fact> | <source>' line")

    def test_invented_source_when_not_fictional(self):
        self.site.write("inhouse/facts/own.md", "- Fires to 1300 degrees | invented\n")
        self.site.run("merge")
        self.assertFails(["check", "research"], "source 'invented' but inhouse/goal.md says Fictional: no")

    def test_invented_source_when_fictional_needs_a_fictional_line(self):
        self.site.write("inhouse/goal.md", GOAL.replace("Fictional: no", "Fictional: yes"))
        self.site.write("inhouse/facts/own.md", "- Fires to 1300 degrees | invented\n")
        self.site.run("merge")
        self.assertEqual(self.site.run("check", "research")[0], 0)
        self.assertFails(["check", "page", "dist"], "no page says the company is fictional")

    def test_stale_fact_does_not_survive_merge(self):
        self.site.write("inhouse/facts.md", "# Facts\n\n- Ships in 2 days | https://example.com/old\n")
        code, out = self.site.run("merge")
        self.assertEqual(code, 0, out)
        self.assertIn("inhouse/facts.md: 1 facts from 1 files", out)
        self.assertNotIn("Ships in 2 days", self.site.read("inhouse/facts.md"))

    def test_hand_edited_fact_fails_research(self):
        self.site.write("inhouse/facts.md", self.site.read("inhouse/facts.md") + "- Ships in 2 days | https://e.com\n")
        self.assertFails(["check", "research"], "line is in no slice")

    def test_storyboard_block_without_why(self):
        self.site.write("inhouse/story.md", STORY.replace("Why: how do I start?\n", ""))
        self.assertFails(["check", "story"], "storyboard block 'Call' has no 'Why:' line")

    def test_motion_block_missing_a_field(self):
        self.site.write("inhouse/motion.md", MOTION.replace("Reduced motion: shown at once\n", ""))
        self.assertFails(["check", "motion"], "reveal 'Hero rise' has no usable 'Reduced motion:' line")

    def test_order_superseded_by_a_critic(self):
        self.site.write("inhouse/orders.md", ORDERS.replace("Status: open", "Status: superseded by critic round 2"))
        self.assertFails(["check", "orders"], "Only the owner supersedes an order")

    def test_order_expect_broken_on_page(self):
        self.site.write("dist/index.html", "<h1>Fires to 1300 degrees</h1><footer></footer>")
        self.assertFails(["check", "page", "dist"], "owner order O1 (inhouse/orders.md) is nowhere on the site: 555 0100")

    def test_route_dropped_without_approval(self):
        self.site.write("inhouse/routes.md", "- /\n- /about/\n- /checkout/\nDropped: /checkout/\n")
        self.assertFails(["check", "routes", "inhouse/routes.md", "dist"], "route /checkout/ is dropped without approval")
        self.site.write("inhouse/routes.md", "- /\n- /about/\n- /checkout/\nDropped: /checkout/ | approved: owner, gate 4\n")
        self.assertEqual(self.site.run("check", "routes", "inhouse/routes.md", "dist")[0], 0)

    def test_route_missing_from_build(self):
        self.site.write("inhouse/routes.md", "- /\n- /pricing\n")
        self.assertFails(["check", "routes", "inhouse/routes.md", "dist"], "route /pricing is served by the current site")

    def test_prohibition_in_input_with_zero_never_lines(self):
        self.site.write("inhouse/rules.md", "Keep it short.\n")
        self.assertFails(["check", "page", "dist"], "inhouse/input.md says 'Never' but inhouse/rules.md has no never: lines")

    def test_story_with_an_obvious_answer(self):
        # The first real run: every contender sold a padel robot as "the fourth player".
        self.site.write("inhouse/obvious.md", "avoid: fourth player\navoid: Cuarto\n")
        self.site.write("inhouse/story.md", STORY.replace("Fires to 1300 degrees.",
                                                          "The fourth player for your courts."))
        self.assertFails(["check", "story"], 'inhouse/story.md uses an obvious answer from inhouse/obvious.md: '
                                             '"fourth player". Write something a default agent would not')
        self.site.write("inhouse/brief.md", "Tone: stark\n\nWe make CUARTO.\n")
        self.assertFails(["check", "story"], 'inhouse/brief.md uses an obvious answer from inhouse/obvious.md: "Cuarto"')

    def test_obvious_phrase_in_the_owners_material_is_allowed(self):
        # "electric kilns" is on an avoid line but the owner wrote it in input.md.
        self.site.write("inhouse/story.md", STORY.replace("Fires to 1300 degrees.", "Electric kilns, fired to 1300."))
        code, out = self.site.run("check", "story")
        self.assertEqual(code, 0, out)

    def test_obvious_md_missing_or_without_avoid_lines(self):
        self.site.write("inhouse/obvious.md", "## Headlines\n1. Kilns that never let you down.\n")
        self.assertFails(["check", "story"], "inhouse/obvious.md has no 'avoid: <phrase>' line")
        self.site.remove("inhouse/obvious.md")
        self.assertFails(["check", "story"], "missing file: inhouse/obvious.md")

    def test_page_with_an_obvious_answer_split_by_markup(self):
        self.site.write("dist/about/index.html", "<p>Kilns that never <em>let you</em>\ndown.</p>")
        self.assertFails(["check", "page", "dist"], "dist/about/index.html uses an obvious answer from "
                                                    'inhouse/obvious.md: "never let you down"')

    def test_order_expects_a_file(self):
        self.site.write("inhouse/orders.md", ORDERS + "\n## O2\nSaid: \"screenshot at 1440\"\nScope: site\n"
                                                      "Status: done\nExpect: file: shots/desktop-1440.png\n")
        self.assertFails(["check", "page", "dist"], "file required by owner order O2 (inhouse/orders.md) is missing: "
                                                    "shots/desktop-1440.png")
        self.assertFails(["check", "orders"], "O2 is done but its expected file is missing: shots/desktop-1440.png")
        self.site.write("shots/desktop-1440.png", "x")
        self.assertEqual(self.site.run("check", "page", "dist")[0], 0)
        self.assertEqual(self.site.run("check", "orders")[0], 0)

    def test_order_without_expect_warns(self):
        self.site.write("inhouse/orders.md", "## O1\nSaid: \"no deploy\"\nScope: site\nStatus: open\n")
        code, out = self.site.run("check", "orders")
        self.assertEqual(code, 0, out)
        self.assertIn("warning: inhouse/orders.md O1 has no Expect: line", out)

    def test_candidate_without_refs_compare(self):
        self.site.remove("inhouse/directions/2-type/refs-compare.md")
        self.assertFails(["check", "direction"], "candidate 2-type has no refs-compare.md")

    def test_log_report(self):
        self.site.write("inhouse/timeline.md", "- 2026-12-20T10:00:00+00:00 research start\n"
                                                "- 2026-12-20T10:20:00+00:00 research end\n"
                                                "- 2026-12-20T10:20:00+00:00 gate-0 start\n"
                                                "- 2026-12-20T10:45:00+00:00 gate-0 end\n")
        code, out = self.site.run("log", "report")
        self.assertEqual(code, 0, out)
        self.assertIn("| research | 1 | 20 |", out)
        self.assertIn("| total, first start to last line | | 45 |", out)

    def test_log_rejects_a_stage_name_with_a_space(self):
        # 'log report' reads one word per stage, so 'motion spec' would vanish from the table.
        code, out = self.site.run("log", "motion spec", "start")
        self.assertEqual(code, 1, out)
        self.assertIn("stage name has a space: 'motion spec'", out)
        self.assertFalse(os.path.isfile(os.path.join(self.site.root, "inhouse/timeline.md")))
        self.assertEqual(self.site.run("log", "motion-spec", "start")[0], 0)

    def test_paths_exits_zero_with_nothing_installed(self):
        empty = os.path.join(self.tmp.name, "home")
        os.makedirs(empty)
        env = dict(os.environ, HOME=empty, CLAUDE_CONFIG_DIR=os.path.join(empty, ".claude"), XDG_CONFIG_HOME="")
        code, out = self.site.run("paths", env=env)
        self.assertEqual(code, 0, out)
        self.assertIn("optional, not installed: impeccable", out)

    def test_paths_ignores_browser_skill_and_other_model_files(self):
        fake = os.path.join(self.tmp.name, "home")
        for rel in (".agents/skills/agent-browser/SKILL.md", ".claude/rules/pstack-models.md",
                    ".agents/pstack-models.md", ".config/inhouse/models.md"):
            os.makedirs(os.path.dirname(os.path.join(fake, rel)), exist_ok=True)
            open(os.path.join(fake, rel), "w").close()
        env = dict(os.environ, HOME=fake, CLAUDE_CONFIG_DIR=os.path.join(fake, ".claude"), XDG_CONFIG_HOME="")
        code, out = self.site.run("paths", env=env)
        self.assertEqual(code, 0, out)
        self.assertNotIn("agent-browser\t" + fake, out)
        self.assertNotIn("not installed: agent-browser", out)
        self.assertNotIn("pstack", out)
        self.assertIn("model settings\t" + os.path.join(fake, ".config", "inhouse", "models.md"), out)

    def test_paths_boosters_off_reports_none(self):
        skills = os.path.join(self.tmp.name, "skills", "hallmark")
        os.makedirs(skills)
        open(os.path.join(skills, "SKILL.md"), "w").close()
        env = dict(os.environ, INHOUSE_SKILLS_PATH=os.path.dirname(skills), INHOUSE_BOOSTERS="off")
        code, out = self.site.run("paths", env=env)
        self.assertEqual(code, 0, out)
        self.assertIn("optional, not installed: hallmark", out)
        self.assertNotIn("booster\thallmark", out)


if __name__ == "__main__":
    unittest.main()
