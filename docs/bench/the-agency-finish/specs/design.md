# Cuarto by Rebote Robotics: landing page design spec

Owner: UI Designer. Built for the frontend developer. Copy comes from the copywriter. Where this spec shows text, it is a placeholder that sets length and tone only, so use the copywriter's words. Brand details not in the brief (logo, palette, stats) are made up here and are fixed for this build.

Target: one static HTML page, no build step, no raster images. Every visual is HTML, CSS or inline SVG.

---

## 0. Direction in one paragraph

**"Night court."** Picture a padel court under floodlights, seen from above. The page is near-black with thin, precise line work, like the white lines on blue turf. There is one saturated colour: **optic yellow**, the colour of a padel ball. It marks only the things that move or that you should act on: the ball, the primary button, live readouts. Everything else is grey and white. The robot appears as a technical line drawing and as a marker on a top-down court diagram, never as a photo. The page is dark by default and has a full light theme. The light theme reads like a printed court plan: white paper with ink lines.

Rules that keep it Linear/Vercel-clean:
- One accent. Optic yellow covers at most ~5% of any viewport. The court blue is only for diagram lines and links, never for big fills.
- Use borders, not shadows, to show depth in dark mode: 1px hairlines plus a slightly lighter surface. In light mode, shadows are soft and small.
- Radii: 6px on controls, 12px on cards, 16px on large panels. Never mix in pill-shaped cards (pills are only for badges and the eyebrow tag).
- No gradients on text. No glassmorphism except the sticky nav blur.
- Numbers, specs and labels go in mono. That mono text is the "instrument" voice.

---

## 1. Layout wireframe

### 1.1 Grid and container

| Token | Value |
|---|---|
| `--container` | 1200px max content width (1120 for text-heavy rows) |
| Grid | 12 columns, 24px gutter (desktop), 8 col / 20px (tablet), 4 col / 16px (mobile) |
| Side padding | 32px desktop, 24px tablet, 20px mobile |
| Section padding (vertical) | `--section-y`: 128px desktop, 96px tablet, 72px mobile |
| Section divider | 1px `--border` hairline full-bleed between sections (no colour bands) |

Spacing scale (4px base): `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128`. These are `--s-1` … `--s-13` in the token block in §6.

### 1.2 Section header pattern (problem, how it works, testimonials, pricing)

```
[01 · THE PROBLEM]           <- eyebrow: mono 12px, uppercase, --text-3, index in --accent-ink
Headline over two lines max  <- H2
Lede, 1-2 sentences, max 56ch <- body-lg, --text-2
                              <- 64px gap (48 tablet, 40 mobile) to section content
```
Left-aligned on all breakpoints except the hero and final CTA, which are centred. Gaps: eyebrow→H2 16px, H2→lede 16px.

### 1.3 Page order (desktop, 1440 viewport)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ NAV  64px sticky  [● rebote]   How it works  Pricing  Players   [◐] [Book a demo] │
├──────────────────────────────────────────────────────────────────────────┤
│ HERO  padding-top 96 / bottom 0                                          │
│              ( ● Now booking at 40 clubs in Spain → )   eyebrow pill     │
│                 The fourth player                        H1 2 lines max  │
│                 who never cancels.                                       │
│            Lede, 1-2 lines, max 560px, centred                           │
│              [ Book a demo ]  [ See how it plays → ]    gap 12           │
│              mono meta: 120 ms read · 140 km/h · 3 h battery             │
│                          ↓ 64px                                          │
│  ┌─ COURT PANEL (1200 × ~600) ──────────────────────────────────────┐    │
│  │ ● LIVE · COURT 3 · RALLY 14            CUARTO v2 · LEVEL 4.0      │    │
│  │      top-down padel court SVG, tilted, ball trajectory animating  │    │
│  │   [Ball 84 km/h]                [Read 120 ms]        [Spin 1.9k]  │    │
│  └───────────────────────────────────────────────────────────────────┘    │
│  panel bleeds into the next section: bottom 25% fades into --bg          │
├──────────────────────────────────────────────────────────────────────────┤
│ PROBLEM  #problem  section-y                                             │
│  header (left)                                                           │
│  ┌─card─┐ ┌─card─┐ ┌─card─┐   3 × span 4, gap 24                        │
├──────────────────────────────────────────────────────────────────────────┤
│ HOW IT WORKS  #how                                                       │
│  header (left)                                                           │
│  ①────────────②────────────③      connector rail, 48px above cards      │
│  ┌─step─┐     ┌─step─┐     ┌─step─┐   3 × span 4, gap 24               │
│  ┌──────────── ROBOT SPEC STRIP (span 12) ───────────────────────────┐   │
│  │ [robot line drawing]  │ 4 spec cells: speed / read / battery / setup │ │
│  └────────────────────────────────────────────────────────────────────┘  │
├──────────────────────────────────────────────────────────────────────────┤
│ TESTIMONIALS  #players                                                   │
│  header (left)                                                           │
│  ┌──── featured quote (span 7, row span 2) ───┐ ┌─ quote (span 5) ─┐     │
│  │                                            │ └──────────────────┘     │
│  │                                            │ ┌─ quote (span 5) ─┐     │
│  └────────────────────────────────────────────┘ └──────────────────┘     │
├──────────────────────────────────────────────────────────────────────────┤
│ PRICING  #pricing                                                        │
│  header (centred, this one only) + billing toggle [Monthly | Yearly −15%]│
│  ┌─tier─┐ ┌─TIER (featured)─┐ ┌─tier─┐  3 × span 4, gap 24, top aligned │
│  mono footnote row: VAT, delivery, warranty                              │
├──────────────────────────────────────────────────────────────────────────┤
│ FINAL CTA  #signup  inside a 16px-radius panel, court-line background    │
│             H2 centred                                                   │
│             lede                                                         │
│        [ email@club.com            ][ Get early access ]  max 480px      │
│             microcopy: no spam line                                      │
├──────────────────────────────────────────────────────────────────────────┤
│ FOOTER  padding 64 / 48    logo + 3 link columns + legal row (mono 12)   │
└──────────────────────────────────────────────────────────────────────────┘
```

Vertical rhythm: hero bottom has no padding because the court panel overlaps into the problem section (the problem section gets `padding-top: 96px` instead of 128). Every other section uses `--section-y` top and bottom.

Anchor IDs: `#how`, `#players`, `#pricing`, `#signup`. Nav links scroll smoothly (turned off under reduced motion) with `scroll-margin-top: 80px`.

---

## 2. Colour palette

### 2.1 Brand colours

| Role | Name | Hex | Use |
|---|---|---|---|
| **Primary** | Ink | `#0A0B0D` | Dark-theme background; light-theme text and primary button |
| **Secondary** | Court Blue | `#5B8CFF` (dark) / `#2557D6` (light) | Court diagram lines, links, focus ring in light theme, the step connector rail |
| **Accent** | Optic Yellow | `#D4F53C` | The ball, primary button fill (dark theme), live dots, featured-tier badge, key numbers |
| **Background** | Night / Paper | `#0A0B0D` dark, `#FAFAF9` light | Page background |

### 2.2 Theme tokens

| Token | Dark (default) | Light | Notes |
|---|---|---|---|
| `--bg` | `#0A0B0D` | `#FAFAF9` | page |
| `--surface-1` | `#111316` | `#FFFFFF` | cards, panels |
| `--surface-2` | `#181A1E` | `#F2F3F4` | insets, input fill, hover |
| `--surface-3` | `#202328` | `#E9EBED` | pressed, toggle track |
| `--border` | `#23262B` | `#E3E5E8` | hairlines, card borders |
| `--border-strong` | `#33373E` | `#CFD3D8` | inputs, hover borders |
| `--text` | `#EDEEF0` | `#0B0C0E` | headings, primary text |
| `--text-2` | `#A0A5AD` | `#51565E` | body, ledes |
| `--text-3` | `#7D828B` | `#6A6F78` | meta, eyebrows, captions |
| `--accent` | `#D4F53C` | `#D4F53C` | fills only in light theme (see rule below) |
| `--accent-hover` | `#E2FF5C` | `#C6E82A` | |
| `--accent-ink` | `#D4F53C` | `#4D6600` | accent used as **text** or thin lines |
| `--on-accent` | `#0A0B0D` | `#0A0B0D` | text on accent fill |
| `--court` | `#5B8CFF` | `#2557D6` | diagram lines, links |
| `--court-line` | `rgba(237,238,240,.14)` | `rgba(11,12,14,.12)` | court markings, background grid |
| `--success` | `#3DD68C` | `#147A4B` | signup success |
| `--danger` | `#FF6B5E` | `#C93A2E` | input error |
| `--btn-primary-bg` | `var(--accent)` | `#0B0C0E` | yellow on dark, ink on light |
| `--btn-primary-fg` | `#0A0B0D` | `#FFFFFF` | |
| `--focus` | `var(--accent)` | `var(--court)` | 2px focus ring |
| `--glow` | `rgba(212,245,60,.10)` | `rgba(212,245,60,.22)` | radial glow behind court panel |

**Light-theme accent rule:** optic yellow on paper is only 1.19:1, so in light mode it **never** carries text and is never the only edge of a control. It appears as a filled ball, a filled badge with ink text (15.9:1), or a highlighter-style underline behind ink text. Primary buttons switch to ink fill.

### 2.3 Contrast checks (WCAG 2.2, measured)

| Pair | Dark | Light | Pass |
|---|---|---|---|
| `--text` on `--bg` | 16.96 | 18.74 | AAA |
| `--text-2` on `--bg` / `--surface-2` | 7.95 / 7.04 | 7.07 / 6.65 | AAA |
| `--text-3` on `--bg` / `--surface-2` | 5.10 / 4.51 | 4.84 / 4.55 | AA (body size OK) |
| `--accent-ink` on `--bg` | 15.87 | 6.25 | AA+ |
| `--court` on `--bg` (links) | 6.23 | 5.89 | AA |
| `--on-accent` on `--accent` (button) | 15.87 | 15.87 | AAA |
| White on ink (light primary button) | n/a | 19.57 | AAA |
| `--danger` on `--surface-2` | 6.24 | 4.58 | AA |
| Focus ring vs `--bg` | 15.87 | 5.89 | ≥3:1 non-text |

Hairline borders (`--border`, 1.4:1 / 1.2:1) are decoration only. Every input also has `--border-strong` plus a label, so nothing depends on a low-contrast edge.

---

## 3. Typography

### 3.1 Pairing

- **Display + UI + body: Geist** (weights 400, 500, 600). It is neutral, engineered, and sits with Vercel/Linear without copying Inter.
- **Data + labels: Geist Mono** (400, 500). Use it for eyebrows, telemetry, prices' unit text, spec cells and footnotes.
- Load: `https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap`, with `<link rel="preconnect">` to both Google font hosts.
- Fallbacks: `Geist, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif` and `"Geist Mono", ui-monospace, "SFMono-Regular", Menlo, monospace`.
- Global: `font-feature-settings: "ss01", "cv11"; -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility;`. Use `font-variant-numeric: tabular-nums` on all prices, telemetry and stats.

### 3.2 Scale

| Style | Size (fluid) | Line height | Weight | Tracking | Use |
|---|---|---|---|---|---|
| Display / H1 | `clamp(44px, 6.4vw, 84px)` | 1.0 | 600 | -0.045em | Hero headline only |
| H2 | `clamp(32px, 4.2vw, 52px)` | 1.08 | 600 | -0.035em | Section headlines, final CTA |
| H3 | `clamp(19px, 1.6vw, 22px)` | 1.3 | 600 | -0.015em | Card titles, tier names |
| Price | `clamp(40px, 4vw, 48px)` | 1.0 | 600 | -0.04em | Pricing figure |
| Stat | `clamp(28px, 3vw, 36px)` | 1.1 | 500 | -0.03em | Spec strip numbers (mono-free, Geist) |
| Body-lg / lede | `clamp(17px, 1.4vw, 20px)` | 1.55 | 400 | -0.01em | Hero & section ledes |
| Body | 16px | 1.6 (26px) | 400 | -0.005em | Card body, quotes (small) |
| Quote-lg | `clamp(20px, 2vw, 26px)` | 1.4 | 500 | -0.02em | Featured testimonial |
| Small | 14px | 1.45 | 400/500 | 0 | Buttons, nav, meta, feature lists |
| Mono label | 12px | 1.4 | 500 | +0.08em, UPPERCASE | Eyebrows, telemetry chips, footnotes |
| Mono data | 13px | 1.4 | 400 | 0 | Spec units, in-diagram labels |

Measure: ledes `max-width: 56ch`, card body `max-width: 44ch`, hero lede `max-width: 560px`. Headlines use `text-wrap: balance` and body text uses `text-wrap: pretty`.

---

## 4. Component specs

### 4.1 Nav (needed by every section)

- Height 64px, `position: sticky; top: 0; z-index: 50`. Background `color-mix(in srgb, var(--bg) 72%, transparent)` with `backdrop-filter: saturate(140%) blur(12px)`. Its 1px `--border` bottom edge appears only after scrollY > 8 (toggle the `.is-scrolled` class).
- Left: logo lockup. Right: links (14px / 500 / `--text-2` → `--text` on hover, 24px gap), then a theme toggle (32×32 icon button), then a small primary button.
- **Logo:** an inline SVG 20×20 ball glyph (a circle r=9 filled `--accent` with one curved seam path, stroke `--bg` 1.5px), then the wordmark "rebote" in Geist 600 18px, tracking -0.04em, `--text`. Optional mono suffix `/ cuarto` in `--text-3` 13px.
- Mobile (<768): the links collapse into a 40×40 menu button. It opens a full-width sheet under the nav (`--surface-1`, border-bottom) with links stacked at 48px row height and the primary button full width at the bottom. Set `aria-expanded` and close it on Esc.

### 4.2 Hero

**Structure:** `<section class="hero">` > `.hero__copy` (centred, max-width 880px) + `.court-panel`.

**Background layers (behind copy, `position:absolute; inset:0; z-index:-1`):**
1. Court-line grid: `background-image: linear-gradient(var(--court-line) 1px, transparent 1px), linear-gradient(90deg, var(--court-line) 1px, transparent 1px); background-size: 64px 64px;`, masked with `mask-image: radial-gradient(ellipse 70% 60% at 50% 0%, #000 30%, transparent 75%)`. At 0.5 opacity this reads as faint floodlit turf.
2. Glow: `radial-gradient(600px 300px at 50% 62%, var(--glow), transparent 70%)` behind the court panel.

**Copy block:**
- Eyebrow pill: 32px tall, padding 0 12px 0 8px, radius 999px, 1px `--border`, bg `--surface-1`. It holds a 6px accent dot (pulsing, see §4.9) + 13px `--text-2` text + an arrow `→` in `--text-3`. On hover the border goes to `--border-strong`. Use a link if the copy has a destination, otherwise a span.
- H1: 24px below the eyebrow. Max 2 lines at desktop and 3 on mobile. Optional: the last word or phrase sits on a highlighter stripe, `background: linear-gradient(transparent 62%, color-mix(in srgb, var(--accent) 35%, transparent) 62% 90%, transparent 90%)`, used once on the whole page.
- Lede: 20px below the H1, `--text-2`.
- CTA row: 32px below the lede, gap 12px. **Primary lg** ("Book a demo") + **Secondary lg** ("See how it plays", which scrolls to `#how`).
- Meta line: 20px below the CTAs, mono 12px uppercase, `--text-3`, items separated by `·` with 10px side margins. Three hard specs, e.g. `120 MS READ · 140 KM/H RETURNS · 3 H PER CHARGE`.

**Court panel (the hero visual, all SVG):**
- 64px below the meta line. Width 100% of the container (1200), `aspect-ratio: 2 / 1` on desktop. Radius 16px, 1px `--border`, bg `--surface-1`, `overflow: hidden`. Dark: `box-shadow: 0 0 0 1px rgba(255,255,255,.02) inset, 0 40px 120px -40px rgba(0,0,0,.8)`.
- **Header bar** (44px, border-bottom `--border`, padding 0 16px, mono 12px uppercase `--text-3`): left `● LIVE · COURT 3 · RALLY 14`, with the dot in accent and pulsing; right `CUARTO v2 · MATCHED TO LEVEL 4.0`. On mobile, hide the right side.
- **Court SVG:** `viewBox="0 0 1000 500"` (a 20 m × 10 m court at 50 units/m). Inside the panel it is placed with `transform: perspective(1400px) rotateX(38deg) scale(.92)` and `transform-origin: 50% 60%` so it reads as a floor plane. Set rotateX to 0 below 768px.
  - Turf: a `rect` with the full viewBox, fill `color-mix(in srgb, var(--court) 10%, var(--surface-1))`.
  - Glass walls: an outer `rect` with stroke `--text-3` 2px plus an inner `rect` inset 6 units with stroke `--court-line` 1px (a double line reads as glass).
  - Lines (stroke `--text` at 0.55 opacity, 2px, `vector-effect: non-scaling-stroke`): service lines at x=152.5 and x=847.5 (6.95 m from the net), centre service line y=250 from x=152.5 to 847.5.
  - Net: a line at x=500 with stroke `--text` 3px, plus two post rects (6×14) at y=-4 and y=490. Add a dashed overlay `stroke-dasharray: 2 4` 1px to suggest mesh.
  - Players: three humans as circles r=16, fill `--surface-2`, stroke `--text-2` 1.5px, each with a mono 11px label below ("A. RUIZ", "M. SOLER", "YOU"). Positions: (230,140), (260,360) on the left half and (760,130) on the right.
  - **Cuarto marker:** a rounded square 34×34 rx 8 at (740,345), fill `--surface-1`, stroke `--accent-ink` 2px, with a 6×6 accent "sensor" square at centre. A 70-unit radius coverage arc (a dashed `--accent-ink` path, 0.35 opacity) shows its reach. Label "CUARTO" in mono 11px `--accent-ink`.
  - **Ball trajectory:** a cubic path from "YOU" (260,360) to Cuarto's landing point near (705,300), `M260 360 C 400 120, 600 110, 705 300`, stroke `--accent` 1.5px, `stroke-dasharray: 4 6`, animated by drawing with `stroke-dashoffset`. The ball is a circle r=7 fill `--accent` with `filter: drop-shadow(0 0 8px var(--accent))`, and it moves along the same path with CSS `offset-path` (2.4s ease-in-out, 1.2s pause, infinite). The return shot is a second path from Cuarto to (300,150), shown after a 0.4s delay, in the same style at 0.6 opacity.
  - **Predicted bounce:** at (705,300), a crosshair (two 12-unit lines) + ring r=10 that scales 0.6→1.6 and fades out each loop. Stroke `--accent-ink`.
- **Telemetry chips** (HTML, absolutely positioned over the panel and not tilted, so they stay sharp): 3 chips, each 28px tall, padding 0 10px, radius 6, bg `color-mix(in srgb, var(--bg) 80%, transparent)`, 1px `--border`, blur 8px. Contents: a mono 12px label in `--text-3` + a value in `--text` (tabular). Values tick by ±2 every loop (JS, optional). Positions: bottom-left 24/24, top-centre-right (top 72, right 28%), bottom-right 24/24. On mobile they leave the panel and sit in a wrapping row under it with 8px gaps.
- **Fade-out:** `::after` on the panel wrapper, bottom 25% height, `linear-gradient(transparent, var(--bg))`. This makes the panel sink into the page.
- Give the court SVG `role="img"` and an `aria-label` like "Top-down view of a padel court: Cuarto, a robot on the right side, returns a ball from one of three human players." Chips are `aria-hidden` if their values animate.

### 4.3 Feature cards (problem section, 3 pain points)

```
┌───────────────────────────────┐  radius 12, 1px --border, bg --surface-1
│ 01                       [ic] │  padding 28 (24 mobile)
│                               │  mono 12 --text-3 index  · icon 40×40 tile top-right
│ Fourth player cancelled       │  H3, margin-top 48
│ again.                        │
│ Body copy, 2-3 lines, --text-2│  body 16/26, margin-top 10
│ ───────────────────────────── │  1px dashed --border, margin 24 0 16
│ 3 OF 10 BOOKINGS · DROPPED    │  mono 12 uppercase: proof stat, figure in --text
└───────────────────────────────┘
```
- Icon tile: 40×40, radius 8, bg `--surface-2`, 1px `--border`. Inside is a 20px line icon (stroke 1.5, `--text-2`, round caps), inline SVG. Suggested icons: (1) a person outline with a slash for "no fourth player", (2) a clock face with a broken arc for "scheduling", (3) a level gauge / mismatched bars for "uneven level".
- Hover (pointer devices only): border goes to `--border-strong`, and a 1px inner top highlight `inset 0 1px 0 rgba(255,255,255,.04)` appears (dark). No lift and no transform, because these cards are not links.
- Equal heights: use a grid row with `align-items: stretch` and push the footer stat to the bottom (`margin-top: auto`).

**Step cards (how it works)** use the same card shell, with these differences:
- Above the cards is a connector rail: a 1px line in `--border-strong` across the three columns at the centre of 28px number nodes. Nodes are 28px circles, 1px `--border-strong`, bg `--bg`, with a mono 12px number. The node of the step in view fills with `--accent` and `--on-accent` text, and the rail segment before it goes to `--court`, driven by IntersectionObserver. With JS off, all nodes show as outline.
- Each step card has a 160px-tall **illustration well** at the top: bg `--surface-2`, radius 8, 1px `--border`, with an inline SVG line drawing (stroke 1.5 `--text-2`, one accent detail each):
  1. *Roll it on court*: the Cuarto side silhouette (see §4.8) at 50% scale next to a court back-wall line. The accent detail is the sensor slit.
  2. *Set the level*: a phone outline (rx 14) showing a segmented slider of 7 ticks with the 4th filled accent, plus mono "LEVEL 4.0".
  3. *Play*: a mini court half with a dashed accent trajectory and ball.
- Then the H3 + body as in the feature card, but with no footer stat. Instead, a mono 12 line `~ 2 MIN`, `~ 30 S`, `90 MIN SESSION` (the time each step takes).

**Robot spec strip** (under the steps, 48px gap): one panel spanning 12 columns, radius 16, 1px border, `--surface-1`. Left 5 cols: a well holding the full-size Cuarto drawing. Right 7 cols: a 2×2 grid of spec cells separated by 1px `--border` lines (not gaps). Each cell has padding 28, a mono label (e.g. `SHOT SPEED`), a Stat number (`140` + mono unit `km/h` in `--text-3`), and one line of `--text-2`.

### 4.4 Testimonial cards

- Same shell as the feature cards (radius 12, border, `--surface-1`, padding 32).
- **Featured** (span 7, spans both rows): a 32px quote mark glyph `“` in `--accent-ink` Geist 600, then Quote-lg text in `--text`, max ~45 words. Footer pinned to the bottom: avatar + name/role + a "proof" chip on the right (`Level 4.5 · Club Alameda`, mono 12, 24px tall, `--surface-2`, radius 6).
- **Standard** (span 5 each): Body-size quote in `--text` (16/26), max ~30 words, then the same footer.
- **Avatar** (no photos): a 40px circle in `--surface-3` holding 2-letter initials in Geist 500 14px `--text`. One avatar per card gets a 2px `--accent` ring offset 2px (only on the featured card).
- Name: 14px 500 `--text`. Role: 14px `--text-3` ("Club owner, Valencia").
- Optional thin row above the grid: mono 12 `--text-3` "4.8 / 5 FROM 212 SESSIONS" (an invented stat, which the copywriter may change).

### 4.5 Pricing table

**Billing toggle** (centred, 32px under the header lede): a segmented control 36px tall, radius 8, track `--surface-2`, 1px `--border`, padding 3. Two options at 14px 500. The selected segment has bg `--surface-1` (dark: `--surface-3`), text `--text`, and a 1px `--border-strong` edge. "Yearly" carries a mini badge `−15%` (mono 11, `--accent-ink`). It is a `role="radiogroup"` with arrow-key support. Switching cross-fades prices (150ms opacity; instant under reduced motion).

**Tier card anatomy** (3 × span 4, gap 24, `align-items: start`):
```
┌────────────────────────────────┐ radius 16, 1px --border, bg --surface-1, padding 32
│ Court Pass            [badge?] │ H3 tier name
│ One-line who-it's-for, --text-2│ 14px, margin-top 6, min-height 2 lines
│                                │
│ €39  / hour                    │ Price (Geist 600 48) + mono 13 unit --text-3
│ billed per session             │ 13px --text-3
│ [ Button full width          ] │ margin-top 24, size md
│ ────────────────────────────── │ 1px --border, margin 28 0 20
│ INCLUDES                       │ mono label 12
│ ✓ feature line 14px --text-2   │ 6-7 rows, 12px gap, check = 16px svg, --text-3
│ ✓ ...                          │ (featured: checks in --accent-ink)
└────────────────────────────────┘
```
- Placeholder tiers (structure only, the copywriter owns names and prices): **Court Pass** (pay per hour at a partner club, for players), **Club** (monthly lease, 1 unit, for venues), **Academy** (custom, multi-unit fleet, drills API, for coaches and chains). The Club tier is **featured**.
- **Featured card:** 1px border in `--accent-ink` at 0.5 opacity (dark) / `--text` (light), bg `--surface-1`, plus a top glow `radial-gradient(400px 120px at 50% 0%, var(--glow), transparent)`. Badge top-right: "Most booked", 24px tall, radius 999, bg `--accent`, text `--on-accent` mono 11 500 uppercase. Its button is **Primary**. The other cards use **Secondary**. The featured card is not scaled up, because everything stays on one baseline (Linear style). On desktop only, the featured card gets `margin-top: -8px; padding-top: 40px` so it rises slightly.
- Custom tier: price slot reads "Custom" in the Price style plus "from 3 units" below it. The button reads "Talk to sales".
- Footnote row under the grid (32px gap): centred, mono 12 `--text-3`, three items separated by `·`: e.g. `PRICES EXCL. VAT · DELIVERY + SETUP INCLUDED · 2-YEAR WARRANTY`.
- Mobile: cards stack with the featured card **first**, and it loses the negative margin. To get this, put the featured card first in the DOM. On desktop (≥1024), give it `order:2` and the other two `order:1` / `order:3` so it sits in the middle. DOM order then matches the mobile reading order.

### 4.6 Buttons (all CTAs)

| Variant | Bg | Text | Border | Hover | Active |
|---|---|---|---|---|---|
| **Primary** | `--btn-primary-bg` | `--btn-primary-fg` | none | dark: `--accent-hover`; light: `#26292E` | `translateY(1px)`, brightness .96 |
| **Secondary** | `--surface-1` | `--text` | 1px `--border-strong` | bg `--surface-2`, border `--text-3` | bg `--surface-3` |
| **Ghost / link** | transparent | `--text-2` | none | `--text`, the arrow moves 2px right | |

| Size | Height | Padding x | Font | Radius | Icon gap |
|---|---|---|---|---|---|
| sm (nav) | 32px | 12px | 14px / 500 | 6px | 6px |
| md (pricing, form) | 40px | 16px | 14px / 500 | 8px | 8px |
| lg (hero, final CTA) | 48px | 20px | 15px / 500 | 8px | 8px |

- Arrow icon: a 14px inline SVG `→`, stroke 1.5. Primary hero buttons get a trailing arrow that moves 2px right on hover (150ms).
- Focus: `outline: 2px solid var(--focus); outline-offset: 2px` on `:focus-visible` only.
- Disabled / loading: opacity .55, `cursor: not-allowed`. The loading state swaps the label for a 14px spinner (a 1.5px ring in `currentColor`, 0.8s linear) and keeps the width (`min-width` set from the initial render) so nothing shifts.
- Touch: the hit area is at least 44×44. Nav sm buttons get an invisible `::before` with an inset of -6px on mobile.
- Mobile: hero CTAs go full width and stack, primary on top, gap 10px.

### 4.7 Final CTA + email signup

- The panel sits inside the container: radius 16, 1px `--border`, bg `--surface-1`, padding 96px 32px (72/24 tablet, 56/20 mobile), `overflow:hidden`, centred text.
- Background art (absolute, `aria-hidden`): the court SVG again, flat, at 0.5 opacity and court lines only. It is centred and scaled so the net line runs vertically through the middle of the panel and the service lines frame the form. Add a soft accent glow at the bottom centre.
- H2 (max 2 lines, max-width 720), then a lede (max 48ch), 16px gap.
- **Form** (32px below the lede): an inline row, max-width 480px, centred, gap 8.
  - Input: height 48, flex 1, radius 8, bg `--surface-2`, 1px `--border-strong`, padding 0 14, 15px `--text`, placeholder `--text-3`. On focus the border goes to `--focus` with `box-shadow: 0 0 0 3px color-mix(in srgb, var(--focus) 25%, transparent)`.
  - Use a visually hidden `<label>` "Email address", plus `type="email" autocomplete="email" required`.
  - Button: Primary lg.
  - Microcopy under the form (12px gap): 13px `--text-3`, e.g. "One email when your city opens. No spam."
- **States:**
  - Error (invalid or empty): input border `--danger`, and a message under the input in 13px `--danger` with a 14px alert icon, `aria-live="polite"`, `aria-invalid="true"`.
  - Loading: the button spinner from §4.6, input `readonly`.
  - Success: the whole form row cross-fades (200ms) into one line of the same height: a 20px check circle in `--success` + "You're on the list. We'll write from rebote.es." in `--text`. Focus moves to that message (`tabindex="-1"`). This is fake-submitted on the client only, and nothing is sent anywhere.
- Mobile: the input and button stack and both go full width.

### 4.8 Cuarto robot drawing (used in step 1 and the spec strip)

The side elevation is an inline SVG, `viewBox="0 0 240 400"`, all strokes 1.5px `currentColor` (`--text-2`), fills `--surface-2`, round joins.
- **Base:** rounded rect 150×34 at (45,330) rx 12. Three wheels as circles r=13 at x=75, 120, 165, y=372, each with a 3-unit hub dot.
- **Mast:** rect 30×200 at (105,130) rx 15. Two thin horizontal seam lines at y=200 and y=260 (`--border-strong`).
- **Sensor head:** rect 76×46 at (82,78) rx 14. The lens slit is a rect 44×4 at (98,99) rx 2, fill `--accent` (the only accent, with a 6px accent glow at 0.6 opacity). A small mono "C4" label at 9px on the side is optional.
- **Arm:** shoulder circle r=9 at (135,150). Upper segment line to (185,120), elbow circle r=6, forearm line to (205,70).
- **Racket:** a padel racket (solid face, no strings): rounded teardrop path ~52 wide × 60 tall centred at (210,40), rotated -20°, with throat + handle rect 8×34. The face holds a perforation grid of ~14 circles r=2.2 in a hex pattern (stroke only).
- **Ball** (optional, for the spec strip): circle r=7 fill `--accent` at (60,60) with a dashed accent arc toward the racket.
- Idle animation (spec strip only, disabled under reduced motion): the arm group rotates -4°→4° about the shoulder (2.8s ease-in-out alternate), and the lens slit opacity pulses .7→1.

### 4.9 Motion

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(.2,.8,.2,1)` | reveals, hovers |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` | ball path |
| `--t-fast` | 150ms | hover, colour |
| `--t-med` | 240ms | toggles, form states |
| `--t-reveal` | 600ms | section reveal |

- Section reveal: elements with `[data-reveal]` go from `opacity:0; translateY(12px)` to rest, staggered 60ms within a group, once, triggered by IntersectionObserver at 15%. Content must be visible with JS off: add a `.js` class on `<html>` first and only hide elements under `.js`.
- Live dot pulse: `box-shadow: 0 0 0 0 → 0 0 0 6px transparent` of accent at 40%, 2s infinite.
- `@media (prefers-reduced-motion: reduce)`: no ball travel (the ball sits statically at the bounce point with the full trajectory drawn), no pulses, no reveals, no smooth scroll, no tilt changes. Every element is shown at its final state.

### 4.10 Theme toggle

- `<html data-theme="dark|light">`. Default: the stored choice in `localStorage("rebote-theme")`, else `prefers-color-scheme`, else **dark**. Set it from a tiny inline script in `<head>` before CSS paints, so there is no flash.
- Button: 32×32, radius 6, ghost. The icon is a half-filled circle (◐) SVG 16px that rotates 180° between themes (240ms). Give it `aria-label="Switch to light theme"` and update the label when the theme changes.
- Theme switch: add `transition: background-color var(--t-med), color var(--t-med), border-color var(--t-med)` to the body and surfaces only during the switch (add and remove a `.theme-anim` class). This avoids transition jank on load.

### 4.11 Footer

Padding 64px top, 48px bottom, `border-top: 1px solid var(--border)`. Desktop grid: logo + a one-line mission (span 4) and three link columns (span 2 each: Product, Company, Legal). Link columns use a mono 12 heading in `--text-3`, then 14px links in `--text-2` with 10px row gaps. Legal row 48px below: mono 12 `--text-3` "© 2026 Rebote Robotics S.L. · Valencia, Spain" left, a theme toggle duplicate optional on the right. Mobile: logo block full width, link columns in 2 cols.

---

## 5. Responsive breakpoints

Write the CSS mobile-first. Breakpoints: `640px` (sm), `768px` (md), `1024px` (lg), `1280px` (xl).

| Range | Name | Container side padding | Grid | `--section-y` |
|---|---|---|---|---|
| < 640 | Mobile (design at 390) | 20px | 4 col / 16 | 72px |
| 640–1023 | Tablet (design at 768) | 24px | 8 col / 20 | 96px |
| 1024–1279 | Desktop | 32px | 12 col / 24 | 128px |
| ≥ 1280 | Wide (design at 1440) | auto-centred 1200 | 12 col / 24 | 128px |

### Section behaviour

| Section | Mobile < 640 | Tablet 640–1023 | Desktop ≥ 1024 |
|---|---|---|---|
| Nav | logo + menu button + theme toggle; links in a sheet | same as mobile until 768, then inline links | inline links + sm primary |
| Hero copy | H1 44px, 3 lines OK; CTAs stacked full width; meta line wraps to 2 lines, centred | H1 ~60px; CTAs inline | H1 84px max; CTAs inline |
| Court panel | flat (no tilt), `aspect-ratio: 2/1`, header shows left side only, chips move below the panel in a wrapping row, ball labels hidden except "CUARTO" | tilt 24deg, chips overlaid, aspect 2/1 | tilt 38deg, chips overlaid, scale .92 |
| Problem cards | 1 column, gap 16 | 1 column with the icon tile left of text (horizontal card) at ≥ 640; switch to 3 columns at ≥ 900 | 3 columns |
| Step cards | 1 column; rail becomes vertical on the left (1px line x=14, nodes stacked at each card's top) | 1 column, vertical rail | 3 columns, horizontal rail |
| Robot spec strip | drawing well on top (240px tall), spec cells 2×2 | drawing left 40%, cells 2×2 right | 5 / 7 split |
| Testimonials | 1 column, featured first | featured full width, 2 standards side by side | 7 / 5 split, featured spans 2 rows |
| Pricing | stacked, featured first, toggle full width | stacked, max-width 560 centred, featured first | 3 columns, featured raised 8px |
| Final CTA | form stacked, panel padding 56/20, H2 32px | form inline | form inline |
| Footer | 2-col links | 4 cols | 4 / 2 / 2 / 2 + spacer |

Text scaling: layouts must hold at 200% zoom (all heights are min-heights, and no fixed-height text containers). Check at 320px wide, where nothing may scroll horizontally. The court panel must not overflow, so `overflow-x: clip` goes on its wrapper only, never on `body`.

---

## 6. Token block (paste-ready)

```css
:root, [data-theme="dark"] {
  color-scheme: dark;
  --bg:#0A0B0D; --surface-1:#111316; --surface-2:#181A1E; --surface-3:#202328;
  --border:#23262B; --border-strong:#33373E;
  --text:#EDEEF0; --text-2:#A0A5AD; --text-3:#7D828B;
  --accent:#D4F53C; --accent-hover:#E2FF5C; --accent-ink:#D4F53C; --on-accent:#0A0B0D;
  --court:#5B8CFF; --court-line:rgba(237,238,240,.14);
  --success:#3DD68C; --danger:#FF6B5E;
  --btn-primary-bg:var(--accent); --btn-primary-fg:#0A0B0D;
  --focus:var(--accent); --glow:rgba(212,245,60,.10);
  --shadow-panel:0 40px 120px -40px rgba(0,0,0,.8);
}
[data-theme="light"] {
  color-scheme: light;
  --bg:#FAFAF9; --surface-1:#FFFFFF; --surface-2:#F2F3F4; --surface-3:#E9EBED;
  --border:#E3E5E8; --border-strong:#CFD3D8;
  --text:#0B0C0E; --text-2:#51565E; --text-3:#6A6F78;
  --accent:#D4F53C; --accent-hover:#C6E82A; --accent-ink:#4D6600; --on-accent:#0A0B0D;
  --court:#2557D6; --court-line:rgba(11,12,14,.12);
  --success:#147A4B; --danger:#C93A2E;
  --btn-primary-bg:#0B0C0E; --btn-primary-fg:#FFFFFF;
  --focus:var(--court); --glow:rgba(212,245,60,.22);
  --shadow-panel:0 24px 60px -24px rgba(11,12,14,.18);
}
:root {
  --font-sans: Geist, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: "Geist Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;
  --fs-h1: clamp(44px, 6.4vw, 84px);  --fs-h2: clamp(32px, 4.2vw, 52px);
  --fs-h3: clamp(19px, 1.6vw, 22px);  --fs-lede: clamp(17px, 1.4vw, 20px);
  --fs-body: 16px; --fs-small: 14px; --fs-mono: 12px;
  --s-1:4px; --s-2:8px; --s-3:12px; --s-4:16px; --s-5:20px; --s-6:24px; --s-7:32px;
  --s-8:40px; --s-9:48px; --s-10:64px; --s-11:80px; --s-12:96px; --s-13:128px;
  --r-sm:6px; --r-md:8px; --r-lg:12px; --r-xl:16px; --r-pill:999px;
  --container:1200px; --gutter:24px; --pad-x:32px; --section-y:128px;
  --ease-out:cubic-bezier(.2,.8,.2,1); --ease-in-out:cubic-bezier(.65,0,.35,1);
  --t-fast:150ms; --t-med:240ms; --t-reveal:600ms;
}
@media (max-width:1023px){ :root{ --gutter:20px; --pad-x:24px; --section-y:96px; } }
@media (max-width:639px) { :root{ --gutter:16px; --pad-x:20px; --section-y:72px; } }
```

---

## 7. Accessibility and QA checklist for the build

- [ ] Use landmarks: `header > nav`, `main`, one `h1`, and section `h2`s in order. Give each section `aria-labelledby` pointing at its H2.
- [ ] Add a skip link ("Skip to content") as the first focusable element, visible on focus.
- [ ] All contrast pairs in §2.3 hold in both themes. Toggle and check the light theme separately.
- [ ] Every interactive element shows a visible `:focus-visible` ring. Tab order follows visual order, and the pricing featured `order:-1` on mobile keeps DOM order matching (put featured first in the DOM and use `order` only on desktop).
- [ ] The billing toggle, menu sheet and form are fully keyboard-operable. The form error and success states are announced.
- [ ] Decorative SVG gets `aria-hidden="true"`. The hero court gets `role="img"` with a label.
- [ ] Reduced motion shows every element in its final, complete state.
- [ ] No horizontal scroll at 320 / 390 / 768 / 1024 / 1440 widths. Nothing clips at 200% zoom.
- [ ] Touch targets are ≥ 44px on mobile.
- [ ] Fonts use `display=swap`, and the fallback stack is metric-close (system-ui), so layout shift is small.
- [ ] No raster images anywhere. Favicon: inline SVG data URI of the ball glyph.
