# Running seats

Three ways to run several seats at once. Each works with plain subagents. With no subagents, run the seats one after another yourself, each from a clean read of its brief, and keep each seat's output in its own file. When the pstack skill named in a section is installed, read it at the path `paths` printed and run it instead.

Every seat is fresh. A fix, a retry or a follow-up goes to a new seat with the original brief, every later order, and the earlier seat's report. Start seats in the background where the harness allows, and start every independent seat before you wait on any.

A change while a seat runs becomes a new brief. Stop and restart the seat, or queue the brief for its next run. Do not drip extra instructions into a running seat.

## Fan-out

Replaced by `swarm` when installed. Use it for research slices, the remaining pages after the go-ahead, and any job that splits into parts with no shared file.

1. Split the job into slices that share no output file. Name each slice's file before any worker starts, such as `inhouse/facts/<slice>.md` or one page's folder.
2. Give each worker the same brief with its slice filled in: the goal, the files to read, its one output file, the standing lines, and how to check its own output (for a fact slice, `inhouse.py check slice <file>`).
3. Start them all. Wait for completions, not for each in turn.
4. Read each report. Send a failed slice to a fresh worker with the failure.
5. Merge. You merge, never a worker. For facts, run `inhouse.py merge`. For pages, check that the pages share the locked tokens and navigation.

## Bakeoff

Replaced by `arena` when installed. Use it for design directions and for any contested call where built options beat argument.

1. Write one brief. Copy it once per premise and change only the premise line. Identical briefs make the candidates comparable.
2. One designer per premise, each in its own folder, `inhouse/directions/<premise>/`. Mix models or vendors across designers when the harness offers more than one.
3. Write the rubric from `goal.md`, the concept and the picked references before you see any candidate. Four to six criteria, each one a sentence a judge can score 1 to 5. The first criterion is whether the first screen tells the audience what this is in five seconds.
4. The judge built nothing. Give it the candidate frames, the reference screenshots and the rubric. It scores each candidate against the rubric and against the references, axis by axis, and writes `refs-compare.md` in each candidate's folder. When the harness offers another vendor's model, use it for the judge.
5. The scores are evidence for the gate, not the decision. A mix goes to one fresh designer, briefed with the base and the parts to graft.

## Adversarial review

Replaced by `interrogate` when installed. Use it for the function check at critique and for any claim that a later stage rests on.

1. Write the claim in one sentence, such as "the page works from 320 to 2560 wide, has no dead control, and respects reduced motion".
2. Start two or three reviewers who built nothing, each with a different angle: a visitor on a small phone, a keyboard and screen reader user, a visitor on a slow connection or an ultrawide screen. Mix models when you can.
3. Each one tries to break the claim and reports each break with its evidence: the frame, the file and line, the steps.
4. A break counts when a fresh reviewer can reproduce it from the evidence. Each confirmed break is a finding in the review's own `inhouse/critique-<seat>.md`.
