# Product

<!-- impeccable:product-schema 1 -->

> Headless run. No interview was possible, so every fact below is **inferred** from the one-line brief ("A robotics company that builds robots that play padel... fictional: invent its name, its product, its people and every other detail"). The brief explicitly authorises inventing names, people, numbers and details; they are fiction, not claims about a real company.

## Platform

web

## Stack

delegated: static HTML/CSS/JS in one `index.html`, no build step, served with `python3 -m http.server` (inferred: the bench requires a static page that opens without a build).

## Users

(inferred) Two audiences landing on one page:
- **Padel club owners and managers** in Spain, Italy, Sweden and the UK who run 4 to 16 glass courts and lose bookings when a doubles match is one player short, and who have empty courts at 7am and 3pm.
- **Club players and coaches** who want a partner that feeds, returns and plays off the glass at their level, any hour.
Their job: decide whether a robot can earn its court time, then book a demo at their club.

## Product Purpose

(invented) **Rebote** (Valencia, founded 2023) builds **Cuarto**, a court robot that plays the fourth position in a padel doubles match, or rallies one-on-one in drill mode. It reads the ball off the back and side glass, which is the skill that makes padel different from tennis. Success: clubs fill short matches and dead hours; players get a partner that never cancels.

## Positioning

(invented) Ball machines only feed. Cuarto plays the walls: it tracks rebounds off the glass and returns them, moves on the court as a doubles partner, and sets its level by the club's 1-to-7 rating. "The fourth that never cancels."

## Operating Context

(invented) Installed on a standard 20 x 10 m glass padel court. Rolls on a low wheeled base along the baseline and net zone; a single racket arm; ceiling-free stereo cameras on two masts. Booked through the club's existing court-booking app as "+ Cuarto". Charges on a dock behind the back glass between matches.

## Capabilities and Constraints

(invented, consistent across the page)
- Play modes: Doubles fourth, Drill (feeding/rallying), Match-play singles on half court.
- Levels 1.0 to 5.5 on the common 1-7 padel scale; it does not play at pro level and the page must not claim it does.
- Shot set: drive, revés, bandeja, víbora-lite, lob, chiquita; returns off back glass and side glass; does not smash a por tres (out-of-court) ball.
- Top speed 4.2 m/s on court, ball speed up to 95 km/h, 6 h per charge, 38 kg.
- Commercial model: leased to clubs per court per month; demo visits book via form.
- Undecided: price is not shown publicly; the page asks clubs to book a demo.

## Brand Commitments

(invented) Name **Rebote** (Spanish: rebound). Product **Cuarto** (the fourth). Voice: plain, club-floor Spanish-English, a little dry, speaks padel to padel people. No hype words, no "revolutionary", no "AI-powered".

## Evidence on Hand

None real. No photos, logos, customers, press or testimonials exist. All visuals are drawn in code. Any figure or quote on the page is fiction authored for this exercise and the site footer says so.

## Product Principles

1. Padel is played off the walls; everything we show proves the robot reads the glass.
2. The robot serves the match, not the spectacle: it fills a slot, plays at your level, and leaves.
3. Speak to clubs in court-hours and bookings, to players in shots and levels.
4. Never claim pro-level play.

## Accessibility & Inclusion

WCAG 2.2 AA; respects reduced motion; works by keyboard.
