# Off the glass: proposed scope

## Pages

There is one page, the home page (rules.md, goal.md). It has the twelve storyboard screens in storyboard order, with the copy exactly as written. Each screen hangs off a moment of the same single point:

| Screen | Moment of the point it hangs off |
|---|---|
| Navigation | none; the thin bar, solid after the first screen |
| Player four (hero) | the whole point played once in 800 ms, holding on P4's contact |
| It plays back | where the ball is met: the plan view of P4's track against one fixed origin |
| Off the glass | the point slowed down: contact, bounce, glass, return (pinned, scroll-driven) |
| The robot | the strike: the dimensioned elevation of P4 frozen at contact, reach band 0.15–2.70 m |
| Four ways to play | the next point: a doubles plan with P4 sliding into the fourth place |
| Safe on a busy court | the net it never crosses: the plan with the 1.5 m ring and the calibration lap |
| For clubs | the court booked: the booking row, with the 38% and 14-slot figures set large |
| From demo to court | the court arriving: the three-step strip, its line running left to right |
| On court now | the courts it plays on: the outline map, with marks appearing in date order |
| Team | no drawing (storyboard: names set large) |
| Book a demo | the ball at rest: the hero court, empty, P4 waiting at its baseline |
| Footer | wordmark, city, email, links, fictional line |

The study built here covers the navigation, the hero, "It plays back", "Off the glass" and a minimal footer.

## Stack

- Static HTML, CSS and ES modules. No build step (O2), and it runs from `python3 -m http.server`.
- Canvas 2D for the side elevations, through one shared renderer and camera in metres. Inline SVG for the plans and the map.
- Fonts: Schibsted Grotesk and IBM Plex Mono, Google-hosted via `<link>` for the study. Production would self-host the woff2 subsets so the page renders the same offline.
- No libraries, no WebGL. Live 3D would add weight without giving the visitor anything to do (craft.md).

## Themes

The page ships light only: a day ground, with one night section ("Off the glass", and later "The robot" on its darker ground, as the storyboard asks). There is no dark-mode toggle. The night ground is a section ground, not a theme.

## Hero motion idea

One padel point, simulated from the court's real geometry, plays once in 800 ms: the ball leaves the far racket, clears the 0.88 m net, bounces, comes off the 3 m back glass, and Cuarto P4 takes two steps and meets it. The scene then holds still on P4's contact, with its return drawn dashed back over the net, so the first frame a club owner reads is an opponent playing back, not a launcher.

## Assets

Every asset is drawn in code (O1). None is a photo, render, stock image or generated image.

| Asset | Purpose | How it is made |
|---|---|---|
| **The one point** (company-derived) | The page's spine: one rally computed from FIP geometry (20 m court, 0.88 m net, 6.95 m service line, 3 m glass + 1 m fence, ball restitution from the FIP drop test) and P4's own facts (contact 0.15–2.70 m, 1.78 m height). No other company can draw its product on this exact point. | `js/point.js` simulation, rendered by `js/draw.js` on canvas. Built. |
| **One origin against many** (company-derived) | Shows a feeder against a player in one picture: the fan from a single point against P4's track over the 10 x 10 m half. | Inline SVG in metres. Built. |
| P4 side elevation | The product, as a to-scale illustration labelled as drawn in code. | Canvas silhouette from the spec (footprint 0.68 m, 1.78 m standing, omni wheels, telescoping mast, regulation racket). Built. |
| **Reach band on the glass** (company-derived) | "The robot": the 0.15–2.70 m contact band drawn against the 3 m glass and 1 m fence, so the reach reads against the wall it plays off. | The same renderer, frozen at contact, with dimension lines. To build. |
| P4 dimensioned elevation, front and side, with gripper crop | "The robot": every callout attached to its part. | SVG line drawing on the night ground. Dimension lines draw on entry (300 ms each). To build. |
| Doubles plan, three markers plus P4 | "Four ways to play": the company's name made literal. | SVG plan, with P4 sliding into the fourth place (400 ms). To build. |
| Safety plan: 1.5 m ring, 0.3 m stop, calibration lap | "Safe on a busy court". | SVG plan with a perimeter trace (800 ms) and then the ring. To build. |
| **Booking row with P4 added at 8 euros per player per hour** (company-derived) | "For clubs": the pilot facts (38% of Pista Norte's P4 bookings on weekdays before 5 pm; 14 weekday daytime slots a week at Glasshouse) set beside a drawn weekday-morning booking. | HTML and SVG, with figures as type. Only facts.md numbers, no invented distribution. To build. |
| Demo-to-court strip | "From demo to court": three line drawings on one running line. | SVG, drawn left to right (250 ms each). To build. |
| Outline map of Spain, Portugal and the UK, with Valencia, Castellón and Leeds | "On court now". | Simplified SVG outline traced by hand in code, not from a map tile. Marks appear in date order. To build. |
| Wordmark and favicon | Identity: a quartered square with the fourth quarter filled, for "Cuarto" (fourth). | Inline SVG, plus `favicon.svg`. Built as a stand-in. |
| Share image (og:image) | Link previews. | An HTML composition of the hero's held frame, rasterised from our own code. To build, and to check against O1 at review. |

## Not built in this study

The robot, Four ways to play, Safe on a busy court, For clubs, From demo to court, On court now, Team and Book a demo are not built. The nav links point to their future anchors (`#the-robot`, `#on-court`, `#for-clubs`, `#team`), and "Book a demo" points to `#book`, where the form will be.
