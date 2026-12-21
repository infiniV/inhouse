# Critique, gate 1 (storyboard), round 2, auto mode

## Goal statement, from story.md alone

Written before reading goal.md. This is a one-page public website for Cuarto Robotics, a fictional company, and its padel-playing robot, Cuarto P4. It is for padel club owners and managers and for academy head coaches. Players who would book time against the robot are a second audience. It asks them to book a free demo of P4 on one of their own courts.

Against goal.md, the Deliverable (the home page only), the Audience and the Primary action (book a demo at their club) all match. It does not match the `Not:` line. Lease terms are shown, but nothing is sold from the page. "It plays back" sets P4 against a ball machine. **The goal test passes.**

## Verdict: PASS

- From the project root, `INHOUSE_BOOSTERS=off python3 <skill>/scripts/inhouse.py check story` prints PASS and exits 0.
- Rules: the site is a single page, and the company is fictional. The Footer carries the fictional line word for word (facts.md:43). Order O1 holds because every visual is drawn in code. O2 to O4 do not apply at this stage.
- The premises lead with different things: the product drawing, the type, and one piece of motion.
- No slop tell found. I checked for banned words, three adjectives in a row, eyebrows, fake numbers or logos, and a generic hero.

## The three earlier findings

1. **Four ways to play, `Rally and Drill:`. Fixed.** Both modes are now described in plain words, from facts.md:44 (Rally) and facts.md:45 (Drill; "at the chosen pace" is a subset of the fact). The 12-levels fact now appears only in It plays back.
2. **Book a demo, `Body:`. Fixed.** The line now says what the club provides: one court for 3 hours, a 230 V socket within 10 m and one staff member (facts.md:51). The demo offer appears once, in From demo to court Step 1 (facts.md:31, 32). "We bring the rest" follows from facts.md:31 and 51 and adds no new claim.
3. **For clubs, `Body:` lines. Fixed.** The copy now answers "how does a robot make my courts earn more?":
   - the add-on is 8 euros per player per hour, the club sets the price and keeps the revenue, and the booking goes through the club's existing system (facts.md:46, 34);
   - 38% of Pista Norte's P4 bookings fell on weekdays before 5 pm (facts.md:47);
   - Glasshouse Padel filled 14 weekday daytime slots a week (facts.md:49).

   The third repeat of the idea that three people book a court is gone.

## Changed Copy lines, checked against facts.md

All changed lines trace to facts.md. None adds an unsourced claim or number.

- **Off the glass**
  - Step 1 now ends at "on the back fence at the far end of the court" (facts.md:14).
  - Step 3 now covers only the glass, the fence and the rule that the ball stays in play (facts.md:56, 57). "Maps the glass" now appears only on the Safe screen (facts.md:26).
- **It plays back:** Caption right reads "met wherever it is", which matches facts.md:27.
- **The robot:** the smash caption reads "amateur smashes in play measured 104.5 km/h on a radar gun". That is the amateur figure with opposition in facts.md:76.
- **For clubs:** Headline, Body, second paragraph, market line and caption trace to facts.md:46, 34, 47, 49, 72, 73 and 67.
- **On court now**
  - Headline "Two pilot clubs since 2025" (facts.md:40, 41).
  - "22 of the 31 members … within 30 days" (facts.md:48).
  - Pilot contacts Marta Segura and Daniel Whitcombe (facts.md:50).
  - Caption (facts.md:35).
- **From demo to court:** Step 1 adds "It is free, and scheduled within 10 working days of your request" (facts.md:31, 32).
- **Book a demo:** Body (facts.md:51). Sent message (facts.md:32).

## Non-blocking notes (new, minor)

- Two things are said twice. "Free" appears in the Book a demo headline and in Step 1. "Within 10 working days" appears in Step 1 and in the sent message, but the sent message shows only after the form is submitted. Both are acceptable as they stand.
- Four ways to play, Shows calls Rally and Drill "short text entries". That entry is now two sentences. In the build, give Fourth Player the space so the column does not outweigh the plan.

## Choices I made

- I did not count the sent message as a repeat of Step 1, because it is a confirmation shown after the form is sent and not copy on the screen.
- I accepted "We bring the rest" as a summary of facts.md:31 and 51, not a new claim.
- I did not reopen the round 1 taste notes. All of them were addressed in the story.

## Decisions needed

None.
