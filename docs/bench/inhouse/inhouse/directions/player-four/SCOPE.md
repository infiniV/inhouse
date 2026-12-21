# player-four: proposed scope

## Pages and sections
One page, the home page only (goal.md). The sections are the storyboard's, in order: navigation, Player four (hero), It plays back, Off the glass, The robot, Four ways to play, Safe on a busy court, For clubs, From demo to court, On court now, Team, Book a demo, footer with the fictional line.

How the premise carries through the rest of the page: each screen keeps one huge type object above its drawing.
- The robot: "1.78 m" above the dimensioned elevation.
- Four ways to play: "P4" in the fourth place of a doubles plan.
- Safe on a busy court: "1.5 m" above the safety ring.
- For clubs: "38%" and "14" as the set figure pair.
- From demo to court: "3 h · 3 wk".
- On court now: the club names, set large.
- Team: four names, set large.
- Book a demo: the hero court with P4 waiting at its baseline.

## Stack
Static HTML, CSS and one vanilla JS file. There's no build step and no framework (O2). Fonts are self-hosted woff2 files: Archivo variable and IBM Plex Mono, both OFL. The page opens from `python3 -m http.server`.

## Themes
Only the light theme ships. The blue screens are part of the light theme's rhythm, not a dark mode. A dark theme would put the page next to the category's dark grounds (competitors.md, pattern 2).

## Hero motion idea
One ball crosses the net, bounces, and Cuarto P4 slides two side-steps and returns it in a single 800 ms scene, then the court holds still with the orange return line drawn. In the first five seconds it shows that the machine under the "P4" mark moves and plays back. A ball machine can't do that.

## Assets needed

| Asset | Purpose | How it is made |
|---|---|---|
| Perspective court scene | Hero picture at every width | `scene.js` projects the FIP court (10 x 20 m, 6.95 m service lines, 0.88/0.92 m net, 3 m glass + 1 m fence) through a camera solved from two layout anchors. Built |
| Cuarto P4 illustration, front and side | The product, in hero and elevation | SVG drawn in metres from facts.md (1.78 m, 0.68 m base, telescoping mast, two stereo camera pairs, one arm, quick-release grip, lidar ring). Built |
| Half-court plans, ball machine vs P4 | It plays back | SVG plans at 10 x 10 m with a feed fan and P4's track. Built |
| Side elevation of one point | Off the glass, scroll-driven | SVG at true heights; the ball path, prediction and the 0.15-2.70 m reach bracket come from facts. Built |
| Dimensioned P4 elevation sheet plus gripper crop | The robot | The same SVG robot at large scale, with dimension lines tied to each part and the callouts from story.md |
| Doubles plan with three markers and P4 | Four ways to play | Top-down SVG court with neutral markers (no people drawn) |
| Safety ring and calibration lap plan | Safe on a busy court | Top-down SVG: 1.5 m ring, 0.3 m stop mark, a perimeter trace drawn in 4 minutes of compressed time |
| Pilot booking week (company material) | For clubs | Derived from the company's own pilot numbers, a picture only Cuarto could show. A weekday x hour grid of Pista Norte's bookings with the "before 5 pm on weekdays" block holding 38% of P4 bookings, and Glasshouse Padel's 14 weekday daytime slots a week laid on a court-hours row. It shows only the totals facts.md gives, and is labelled "share of P4 bookings, first 6 months" so it can't be read as a measured hour-by-hour log |
| Reach envelope from court geometry (company material) | The robot / Off the glass | P4's 0.15-2.70 m contact band and 4.2 m/s across the 10 x 10 m half, drawn over the court section with the 3 m glass. The company's own specs set against the real court |
| Map outline of Spain, Portugal and the UK | On court now | SVG simplified from public-domain Natural Earth outlines, with Valencia, Castellón and Leeds marked in date order |
| Wordmark and favicon | Nav, footer, tab | SVG court plan split in four with the fourth square in the P4 accent. Built (`favicon.svg`) |
| Share image (og:image) | Link previews | Rasterised from the hero SVG plus mark at 1200 x 630 (code-built, O1 ruling) |
| People | Team | None. The names are set as type and there are no portraits (assets.md, O1) |
