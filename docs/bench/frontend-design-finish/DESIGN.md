# Design plan: Falta Uno

## Subject (proposed, since the brief leaves it open)

- Company: Falta Uno, Valencia. The name is what padel players say when a doubles game is one player short ("falta uno" = "one missing").
- Product: Cuarto, a robot that fills the fourth spot in a doubles match. Clubs install it; players book it alongside a court.
- Audience: padel club owners and managers (they pay), with players as the second reader.
- Primary job: get a club to request a two-week trial.

Vernacular to build from: the 20 x 10 m court, blue turf with white lines, the glass back walls the ball plays off, black mesh side fences, the optic-yellow ball, shot names (bandeja, víbora, chiquita, globo, salida de pared, por tres), the level scale players use to match themselves (1.0 to 7.0).

## Tokens (first pass)

Color
- Pista `#1F4FA0` court-turf blue. Hero and closing background.
- Línea `#F6F8FB` court-line white. Light sections and type on blue.
- Vidrio `#CFE5DC` the green tint at the edge of tempered glass. Wall marks, quiet panels.
- Noche `#0F2142` deep navy (not grey-black). Body text on light.
- Bola `#E3EE4E` optic yellow. Only the ball and the one primary action.

Type
- Archivo variable, one family. Display set wide (wdth 125, wght 800) the way court-side signage and kit lettering run wide; body at wdth 100, wght 400; small data at wdth 75 (condensed) instead of a monospace.
- Scale (ratio 1.333 from 18px body): 13.5 / 18 / 24 / 32 / 42.6 / 56.8 / 75.8. Body line-height 1.55, measure under 68ch.

Layout
- Left aligned on a 12-column grid. Sections stack; no card grids.

```
[wordmark]                         [How it plays] [Clubs] [Pricing] [Request a trial]
+----------------------------------------------------------------------------------+
| The fourth player,                                                               |
| on call.                        (wide display, 2 lines)     short intro + 2 CTAs |
| +------------------------------------------------------------------------------+ |
| |  top-down court, 2:1. a live rally plays: serve, glass, bandeja, point       | |
| +------------------------------------------------------------------------------+ |
|  current shot name ............................ legend: Marta + Cuarto v Iker+Sol|
+----------------------------------------------------------------------------------+
| How a booking works   1 book  2 arrive  3 play  4 leave with the match           |
| Shots it plays        rows: name | what it does | side-view trajectory           |
| Set its level         slider 1.5–6.0 -> live description of how it plays        |
| Spec                  plain two-column table                                     |
| For clubs: pricing    two ruled columns, not cards                               |
| People                three names with one line each                             |
| Where to play it      list of clubs and cities                                   |
| Questions             details/summary                                            |
| [blue] Request a two-week trial — form                                           |
+----------------------------------------------------------------------------------+
```
Mobile: the court rotates to portrait (10 x 20), as it would look standing behind the baseline.

Principles
- The court is the page's one bold move. Everything after it is quiet, ruled and readable.
- Every line, number and border means something on a padel court or in the content.
- Copy is plain and specific: say what Cuarto does, at what level, for what price.

## Review against the brief (what I changed and why)

Worked the generic version of "padel robotics startup site": near-black hero, neon ball-green accent, a 3D robot render, a stats strip ("14 clubs · 3,200 matches"), three feature cards, mono labels, CTAs ending in arrows.

- Color: optic yellow on black is exactly default #2 (near-black + one acid accent). Changed to court-turf blue as the ground, with yellow kept to the ball and one button, which is how the colors actually sit on a court.
- Hero: dropped the stats strip I first sketched under the headline. Replaced the robot "portrait" with the top-down court and a scripted rally, because what makes padel padel is the ball coming off the glass, and only a moving diagram shows that.
- Shot list: first sketch numbered them 01–06. Shots are not a sequence, so no numbers; each gets a side-view trajectory instead. Only the booking flow (a real sequence) is numbered.
- Small labels: swapped a mono face for Archivo condensed, and sentence case throughout. No eyebrows over headings.
- Pricing: two ruled columns instead of rounded shadow cards.
- Removed: a decorative ball-texture background pattern (Chanel rule).

## Notes for next time
- Tried: court-as-hero with a scripted rally, one variable family using width as the expressive axis.
