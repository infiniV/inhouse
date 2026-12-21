# Critique, gate 1 (storyboard), auto mode

## Goal statement, from story.md alone

Written before reading goal.md. A single-page public website for Cuarto Robotics (fictional) and its padel-playing robot Cuarto P4. It is for padel club owners, plus their head coaches and facility managers. It asks them to book a free 3-hour demo of P4 on one of their own courts.

Against goal.md: the deliverable (one public home page), audience (club owners and academy head coaches; serious amateurs are reached through Fourth Player and Rally) and primary action (book a demo at their club) all match. It does not match the `Not:` line. It is not a deck, investor page, shop or launcher page: lease terms are shown, but nothing is sold from the page, and "It plays back" sets P4 against a ball machine. **The goal test passes.**

## Verdict: FAIL

Checks that pass:
- `INHOUSE_BOOSTERS=off python3 <skill>/scripts/inhouse.py check story` prints PASS (exit 0).
- Every number and claim in every `Copy:` line traces to facts.md. See the fact trace below.
- Rules: the page is a single page, the company is fictional, and the Footer carries the fictional line word for word (facts.md:43). Orders: O1 is met, because every visual is drawn in code. O2 to O4 do not apply at this stage.
- The premises lead with different things: the product drawing (elevation-sheet), type (player-four) and one piece of motion (off-the-glass).

Copy fails three craft.md Copy rules. Owner for all three: `inhouse/story.md`.

1. **Four ways to play, `Rally and Drill:` line.** The line says nothing about what either mode does. Craft says "Say what the product does … in plain words". The line also repeats, almost word for word, the level sentence already in "It plays back" Body ("the coach or player can change the level between points"), which breaks "State a fact once". As a result the screen does not answer the coach's half of its own question ("what does a coach get from it?"). Fix: describe Rally (facts.md:44) and Drill (facts.md:45) in plain words, and keep the 12-levels fact on one screen only.
2. **Book a demo, `Body:` line.** This repeats From demo to court `Step 1:` almost word for word: technician, 3 hours, open slots for members, within 10 working days. That breaks "State a fact once". The screen's question is "what am I committing to?", and the copy never says what the club provides. Fix: state the demo offer once, and on this screen say what the club provides: one court for 3 hours, a 230 V socket within 10 m, and one staff member (facts.md:51).
3. **For clubs, `Body:` and `Body, second paragraph:` lines.** The screen's question is "How does a robot make my courts earn more?". The copy gives only market figures, and its headline only implies that P4 fills off-peak hours. Nothing says what P4 has done at a club or who keeps the add-on money, which breaks "Every screen answers 'why am I shown this?'". The second paragraph also states the three-people-book-a-court idea a third time (it is already in the First screen Body and in Fourth Player), which breaks "State a fact once". Fix: cut the repeat and use the facts that now answer the question. These are the add-on price and the fact that the club keeps the revenue (facts.md:46), 38% of Pista Norte's P4 bookings falling in weekday hours before 5 pm (facts.md:47), and 14 weekday daytime slots a week filled at Glasshouse Padel (facts.md:49).

No slop tell from craft.md was found in the copy. The checks were for banned words, three adjectives in a row, eyebrows, fake logos and numbers, and a generic hero.

## Fact trace (Copy lines → facts.md)

- First screen: Headline facts.md:8, 21. Body facts.md:10, 15, 20, 21. Caption facts.md:52.
- It plays back: Body facts.md:27, 18. Caption right: facts.md:27. The "10 x 10 m half" in Shows is facts.md:11.
- Off the glass: Shows facts.md:53, 55, 56. Body facts.md:15. Step 1 facts.md:14. Step 2 facts.md:16. Step 3 facts.md:56, 26. Step 4 facts.md:12.
- The robot: Body facts.md:9, 10. Height facts.md:12. Base facts.md:13. Speed facts.md:11. Shot facts.md:17. Power facts.md:22. Balls facts.md:23. Racket facts.md:24. Smash caption facts.md:76 (the amateur figure with opposition, 104.5 km/h).
- Four ways to play: facts.md:19, 21, 20, 18, 28.
- Safe on a busy court: facts.md:25, 26.
- For clubs: facts.md:72, 73, 44/27, 34. Caption facts.md:67, with Playtomic named as brief.md requires. FIP's 35 million figure is left off, as brief.md says.
- From demo to court: facts.md:31, 32, 29, 33, 30.
- On court now: facts.md:40, 41, 35.
- Team: facts.md:36 to 39. Company line facts.md:5 to 7.
- Book a demo: facts.md:31, 32, 35, 42. Footer: facts.md:6, 42, 43.

## Minor copy improvements (non-blocking)

- Off the glass, Step 1: "watch your side" goes beyond facts.md:14, which places the cameras on the far back fence and says nothing about what they watch. Keep to "on the back fence at the far end of the court", or add the purpose to the slice `inhouse/facts/company.md`.
- It plays back, `Caption right:` "the ball is met where it lands" is wrong for padel: P4 often meets the ball after the glass, not where it bounces. "met wherever the ball is" is accurate.
- On court now: the Headline "Playing at two clubs" is present tense. Facts say only that Glasshouse's pilot *began* in September 2025 (facts.md:41). Either keep it true by wording it "Running at two clubs since 2025", or confirm in the slice that the pilot is still running. The named pilot contacts (facts.md:50) and the return-booking figure at Pista Norte (facts.md:48) would answer "Has any club like mine run one?" better than dates alone.
- The robot, smash caption: "a radar-gun study of 44 players" reads like a report. "For scale: amateur smashes in play average 104.5 km/h" says the same thing more lightly, with the source kept in a footnote or title.
- The "maps the glass" fact appears twice (Off the glass Step 3, and the Safe setup caption). Keep it on Safe, where setup is the subject.
- From demo to court: in the build, a three-step strip with a drawing above a headline above two lines risks the "three equal cards with icons" tell. It is a real sequence, so let the drawings differ in size or join them as one line.
- `inhouse/gaps.md` is stale. All five gaps it lists are now filled by `inhouse/facts/gaps.md` (facts.md:44 to 51), and the story uses none of them.

## Choices I made

- I treated the repeated sentences as Copy-rule failures, not style notes, because craft.md says "State a fact once" outright and gate 1 requires that the copy clears the Copy rules.
- I passed the goal test even though serious amateurs get no screen of their own, because Fourth Player, Rally and the session report serve them, and the primary action belongs to the club.

## Decisions needed

None.
