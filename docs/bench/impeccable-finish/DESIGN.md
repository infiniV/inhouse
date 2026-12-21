---
name: Rebote
description: Valencian azulejo tile panel carrying a padel court that the ball rebounds off.
colors:
  tin-glaze: "#f2f5f8"
  tin-glaze-shade: "#e4eaf2"
  cobalt: "#1b3a8c"
  cobalt-ink: "#142b6b"
  cobalt-mid: "#3f5fb3"
  cobalt-wash: "#8fa6dc"
  cobalt-pale: "#c9d5ef"
  antimony: "#f2b519"
  antimony-deep: "#9a6700"
  manganese: "#4a2638"
  error-red: "#9c1f2e"
typography:
  display:
    fontFamily: "Rozha One, Bodoni 72, Didot, serif"
    fontSize: "clamp(2.9rem, 6vw, 5.4rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Rozha One, Bodoni 72, Didot, serif"
    fontSize: "clamp(2.2rem, 4.4vw, 4rem)"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 700
rounded:
  tile: "2px"
  sm: "3px"
  md: "4px"
spacing:
  frieze: "26px"
  tile: "72px"
  gap: "clamp(16px, 2vw, 28px)"
  section: "clamp(40px, 5vw, 72px)"
components:
  button-primary:
    backgroundColor: "{colors.antimony}"
    textColor: "{colors.cobalt-ink}"
    rounded: "{rounded.md}"
    padding: "16px 22px"
  button-secondary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.tin-glaze}"
    rounded: "{rounded.md}"
    padding: "11px 16px"
  input:
    backgroundColor: "#ffffff"
    textColor: "{colors.cobalt-ink}"
    rounded: "{rounded.sm}"
    padding: "11px 12px"
---

# Design System: Rebote

## Overview
**Creative North Star: "The Club Wall Panel"**

The site is a run of Valencian azulejo panels, the painted cobalt tile signs on club and shop walls in the city Rebote comes from. Each section is a panel of tin-glaze tiles framed by a painted frieze, and the drawings on them (the court, the robot, the rally) are brushed in cobalt the way a tile painter would. The court is drawn in plan to the real 20 x 10 m spec, because the product's whole claim is that it reads padel's glass walls.

It rejects the category default for robotics: near-black pages, glowing renders, neon accents.

**Key Characteristics:**
- Tin-glaze white ground with a visible 72px grout grid.
- Cobalt as committed colour: it floods the court, the level tool, the club-day fills and the closing panel.
- Antimony yellow only for the ball and the primary action.
- Fat-face painted lettering for headings, a sturdy grotesk for reading.

## Colors
One cobalt family on tin glaze, with yellow kept for the ball and the action.

### Primary
- **Cobalt** (#1b3a8c): headings, court field, filled states, closing panel.
- **Cobalt Ink** (#142b6b): body text, court surround, strokes.

### Secondary
- **Antimony** (#f2b519): the ball, primary buttons, the level readout numeral, the frieze centres.
- **Antimony Deep** (#9a6700): focus ring, timestamp numerals on light ground.

### Neutral
- **Tin Glaze** (#f2f5f8): page and panel ground.
- **Cobalt Wash / Pale / Mid** (#8fa6dc / #c9d5ef / #3f5fb3): hatching, drill slots, highlighted table rows, secondary text on tile.
- **Manganese** (#4a2638): small notes, simulation labels, the net.

### Named Rules
**The Ball Rule.** Yellow means the ball or the thing you press. Nothing decorative is yellow except the frieze's painted dots.

## Typography
**Display Font:** Rozha One, a fat-face with ball terminals, standing in for hand-painted sign capitals.
**Body Font:** Schibsted Grotesk (variable 400–900), plain and sturdy.

### Hierarchy
- **Display** (400, clamp(2.9rem, 6vw, 5.4rem), 0.95): the hero line only.
- **Headline** (400, clamp(2.2rem, 4.4vw, 4rem), 1.0, max 18ch): section titles.
- **Title** (Rozha 1.35–2rem): plaque title, shot names, timestamps, slot times.
- **Body** (400, 1.0625rem, 1.55, measure <= 58–70ch).
- **Label** (700, 0.85–0.95rem): form labels, table heads, control labels.

**The Proportional Punctuation Rule.** Do not set tabular figures on Schibsted running text: its tnum feature widens the period and comma. Tabular figures are for Rozha numerals only.

## Layout
Panels sit in a 1440px max container with a 26px painted frieze (18px under 860px). Inner padding clamp(20px, 3vw, 44px). Grids are 12-column fractions (8/4 hero, 7/5 and 5/7 splits). Breakpoints: 1100px (hero stacks), 860px (all splits stack, nav links hide), 560px (court redraws in portrait). Sections are separated by bare tile ground, clamp(40px, 5vw, 72px).

## Elevation & Depth
Mostly flat; depth comes from tile borders and frames.
**Shadow Vocabulary:**
- `0 6px 14px -6px rgba(20,43,107,.45)`: primary button on light ground.
- `0 14px 30px -18px rgba(20,43,107,.6)`: court stage.
- Plaque: `0 0 0 9px #8fa6dc` ring outside a 6px tin-glaze outline, plus `0 18px 34px -20px rgba(20,43,107,.55)`.

## Shapes
Near-square everywhere: 2–4px radii. Borders 2–3px cobalt for frames and rules, 1.5px cobalt-wash for row dividers, dotted cobalt-wash for soft separators.

## Components
- **Frieze panel** (signature): `border-image: url(assets/frieze.svg) 26 round`, cobalt cells with a white disc and yellow centre, diamond rosette corners.
- **Plaque**: tin-glaze box, 3px cobalt border, glaze outline and wash ring; holds the demo form.
- **Primary button**: antimony fill, 2px cobalt-ink border, 4px radius; hover lifts 1px and brightens; busy state turns cobalt-pale with progress cursor.
- **Segmented control**: 2px cobalt frame; pressed segment fills cobalt with tin-glaze text.
- **Inputs**: white, 2px cobalt-wash border; hover cobalt-mid; focus cobalt border plus 3px antimony ring; invalid error-red border with message below.
- **Court plan**: SVG drawn in metres from site.js, landscape above 560px, portrait below; glass as hatching, mesh as dotted line, ball with offset shadow for height.
- **Club-day board**: 3px cobalt frame of slots; fill encodes state (cobalt = 3 + Cuarto, pale = drill, glaze = four players, hatched = empty) and the slot text repeats it.

## Do's and Don'ts
### Do:
- **Do** frame every content panel with the frieze and keep the grout grid on the ground.
- **Do** draw subjects in cobalt line with the brush filter, glass as hatching.
- **Do** label any demonstration data as simulated or synthetic in manganese italic.
### Don't:
- **Don't** use yellow for decoration; it is the ball and the action.
- **Don't** add eyebrow labels above headings or numbered section markers.
- **Don't** move to a dark ground; the scene is a club desk in daylight.
