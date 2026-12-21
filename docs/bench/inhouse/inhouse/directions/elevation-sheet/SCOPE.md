# Elevation sheet — proposed scope

## Pages and sections

One page, the home page only (`goal.md`, `rules.md`). The 13 storyboard blocks, in order, with the copy from `inhouse/story.md` unchanged:

| Block | Ground | What this direction does with it |
|---|---|---|
| Navigation | clear, then stone | Wordmark, four links, Book a demo. Gains a ground after the hero. Built. |
| Player four (hero) | stone | End elevation of the court from behind the far glass, to scale, with P4 behind the net. One 800 ms point. Built. |
| It plays back | stone | Two same-size half-court plans: one origin against many. Built. |
| Off the glass | graphite sheet | Pinned side elevation, four scroll steps, captions at their moments. Built. |
| The robot | graphite sheet, continued | The large dimensioned front and side elevations of P4, with dimension lines extending to each callout (300 ms each, staggered). Then the two full-screen close crops that define this direction: the gripper holding a regulation racket, and a turf wheel on sand-filled grass. |
| Four ways to play | stone | A large doubles plan: three ink markers, and P4 slides into fourth place in the accent. Match, Rally and Drill as two short text entries in one column beside it. |
| Safe on a busy court | stone | Top-down plan: the calibration lap traces the perimeter, then the 1.5 m ring and the 0.3 m stop mark. |
| For clubs | paper | The 38% and 14-slot figures set large as type, the market line small, and the drawn booking row with P4 added at 8 euros. |
| From demo to court | stone-2 panel | Agility's three-step strip, with our own line drawings at different sizes (the demo court largest) joined by one line. |
| On court now | stone | Two clubs set as type, beside a line map of Spain, Portugal and the UK with three marks. |
| Team | stone | Four names large, roles in `ink-2`, no portraits. |
| Book a demo | stone | Form on the left; the hero's court on the right, empty except for P4 waiting at its baseline. |
| Footer | stone | Wordmark, city, email as text, links, fictional line. |

Nav anchors (`#robot`, `#on-court`, `#clubs`, `#team`, `#demo`) point to sections this bakeoff build does not include yet. They resolve once the full page is built.

## Stack

- Static HTML, one CSS file and `tokens.css`, two plain scripts (`drawing.js` builds geometry in metres; `main.js` runs the scenes). No framework, no build step, no network dependency. It opens from `python3 -m http.server` in this folder (O2).
- Fonts are self-hosted woff2 in `fonts/`: Archivo (variable) and IBM Plex Mono 400/500, both downloaded from Google Fonts under the SIL OFL.
- The SVG is generated at runtime and rebuilt on resize, so every drawing is fitted to its frame at any width. Each drawing container has an `aria-label` that describes the drawing and every number on it.
- Themes: one light theme (stone sheet) with dark-sheet sections. No user dark-mode toggle ships: the dark sheet is part of the page's rhythm, not a preference.

## Hero motion idea

A ball crosses the net, bounces, and Cuarto P4 slides two steps sideways and plays it back. The return draws as a vermilion line while the incoming path stays as a dashed trace, all in one 800 ms scene. The scene then holds as a finished drawing: P4 at the end of its swing and both paths on the sheet, with the 1.78 m, 0.88 m, 3 m, 1 m and 10 m dimensions in place, and the key plan showing the same point from above.

## Assets

Every asset is made in code (O1). Nothing is photographed, generated or downloaded except the fonts and, if approved, public-domain map outlines.

| Asset | Purpose | How it is made |
|---|---|---|
| P4 front and side elevation, at three scales | Hero, Off the glass, The robot, Book a demo | `drawing.js` `p4Front` / `p4Side`: parametric SVG in metres from the facts (1.78 m, 0.68 m base, telescoping mast, one arm, two stereo pairs, four omni wheels, lidar ring, battery bays, ball intake). Built. |
| P4 plan symbol | It plays back, Four ways to play, Safe on a busy court | `p4Plan`, true size. Built. |
| Court end elevation, side elevation and half-court plan | Hero, Off the glass, It plays back | From FIP geometry in `facts.md`. Built. |
| Key plan (10 × 20 m with the viewer's position) | Hero caption row | Built. |
| Gripper close crop, a whole screen | The robot | SVG at about 1:2. The quick-release grip in the accent around a regulation handle (45.5 cm racket, 26 cm wide, 38 mm thick), with the 9–13 mm perforations and the wrist cord drawn. A dimension line carries "A racket change takes 30 seconds". |
| Turf wheel close crop, a whole screen | The robot | SVG section through one omnidirectional wheel: rollers with turf treads, standing on a cut-away of sand-filled artificial grass (the grass blades and sand layer drawn as a section, not decoration). It carries 4.2 m/s. |
| Reach envelope (company material) | The robot or Off the glass | P4's own numbers as a picture only Cuarto can show: the 0.15–2.70 m contact band swept across the full 10 × 10 m half, with the 4.2 m/s coverage as one plan and one elevation. |
| Calibration lap and safety ring (company material) | Safe on a busy court | The 4-minute calibration lap as one dashed trace around the 10 × 20 m perimeter, the 1.5 m lidar ring and the 0.3 m stop, all to scale. |
| Pilot proportion bar (company material) | For clubs | Pista Norte's 38% of P4 bookings made on weekdays before 5 pm, drawn as one proportional bar against the whole. A single fact, so nothing about its distribution is invented. |
| Booking row | For clubs | HTML/SVG row: a weekday-morning court booking with "P4 added, 8 euros per player per hour". Visibly a drawing of a booking, not a screenshot of a real system. |
| Demo-to-court strip | From demo to court | Three line drawings joined by one line: the demo court (largest), a lease document, P4 on court. |
| Map outline of Spain, Portugal and the UK | On court now | Simplified coastline paths traced from public-domain Natural Earth 1:50m data, with three marks (Valencia, Castellón, Leeds). If the data cannot be used, a labelled schematic outline instead. |
| Wordmark and favicon | Nav, footer, tab | Court plan split into four, with the fourth quarter in the accent. `favicon.svg` built. |
| Share image (og:image) | Link previews | The hero's finished frame rendered from our own SVG to PNG at 1200 × 630. This is an export of our own code, which `decisions.md` rules is allowed under O1. |
