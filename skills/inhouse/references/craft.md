# Craft

The bar every designer, builder and critic applies. An installed booster (hallmark, antislop, impeccable) adds to this file and never lowers it.

## The first screen

- One full-bleed picture or one live product moment fills the first screen at every width. The visitor knows what the company makes within five seconds.
- The headline is short, specific to this company, and could not sit on a competitor's site.
- One primary action, the one in `goal.md`, is visible without scrolling.

## Type

- Two families at most. One may be a display face. Body text is 16px or larger on mobile, 17 to 20px on desktop, with a line length of 55 to 80 characters.
- A clear scale with few steps. Size and weight do the work. Boxes, badges and pills do not.
- Headings are set tight. Body text has room, a line height of 1.4 to 1.6.
- Numbers that matter use tabular figures and sit next to what they measure.
- A small caption under a line of text beats a label in a box.

## Colour

- One ground, one text colour, one accent. Add a colour only when it means something new.
- One colour, one meaning, across the whole site. The accent never means "action" on one screen and "warning" on the next.
- Body text reaches a 4.5:1 contrast ratio with its ground. Large text reaches 3:1, and so does each control's boundary or fill against the ground it sits on. Check the real pixels, including text over pictures.
- Write tokens in OKLCH with a hex fallback. Every colour on the page comes from `tokens.css`.
- No colour appears that the owner has not seen at a gate.

## Layout

- Each screen has one job and one focal point. When everything has the same weight, nothing reads.
- Never a dashboard of small, equal tiles. Group related things, give the important one the space, and cut the rest.
- Thin hairlines on one flat ground read as a wireframe. Use real surfaces, real pictures and real space instead.
- Wide screens are part of the design. At 1920 and 2560, content grows or the composition changes. It never sits as a small island in a sea of ground, and a fixed max width never leaves bands at the edge.
- Elements need room to breathe. When it feels zoomed in, the spacing scale is too small for the width.
- Tap targets are at least 44 by 44 CSS px. Nothing overflows sideways from 320 wide up.
- Clean is a result. Do not add a visual to a screen that works without one.

## Imagery

- Real material beats a convincing fake. Use the company's own photos, footage, product screens and data. A rough real picture beats a polished stand-in.
- A stand-in is either real derived material or a visible placeholder. Never a render, stock image or code drawing that pretends to be the product.
- A fictional company has no real material. There, the product may be drawn in code (SVG, canvas, WebGL) when it reads as an illustration or a render, never as a photograph, and the page carries its fictional line.
- Rendered pictures or video usually beat live 3D in the browser. Live 3D earns its weight only when the visitor can do something with it.
- No figure-number captions ("Fig. 3"), no decorative dots, no ornamental grids, no blobs.
- Every picture says what it is when that is not obvious. A reconstruction is labelled as one.
- Images have a weight budget. A hero over 500 KB of media is heavy, and a heavy hero has a poster frame and a fallback.

## Motion

- Motion explains: a build-up, a sequence, cause and effect. It never decorates.
- One scroll-driven idea per page carries more than many small reveals. Pinned build-ups work for a process.
- Reveals are short, 150 to 400ms for elements and up to 800ms for a scene, with one easing family.
- Nothing waits on motion to be read. Text is readable at the first frame.
- Reduced motion shows the end state at once.
- Production builds keep the motion. Check the shipped build, not only the dev server.

## Copy

- Every screen answers the visitor's question "why am I shown this?" for the audience in `goal.md`. A screen without an answer is cut.
- Say what the product does, for whom, in plain words. Show the real product early.
- State a fact once, where it helps. Do not hang status labels ("in testing", "not yet built", "as of <date>") on every screen. When a claim is about the future, say what is being built and stop there.
- No copy that reads like a report or an audit. The visitor is not reading minutes.
- Never imply something the company does not do, such as cloud processing for a local product.
- One call to action per screen at most, worded the way comparable sites word it.
- Numbers come from `inhouse/facts.md`, exactly.

## Slop tells to avoid

- A generic hero: big gradient, vague headline, two buttons, a product mockup floating at an angle.
- Three equal feature cards with icons, repeated down the page.
- Eyebrow labels in small caps over every heading.
- Emoji or icon sets doing the work of a picture.
- Copy with "unlock", "seamless", "elevate", "empower", "revolutionise", "in today's fast-paced world", or three adjectives in a row.
- Fake testimonials, fake logos, fake numbers, lorem ipsum.
- Glassmorphism, neon glows and gradient text with no reason in the direction.
- Every section the same height, the same padding and the same layout.
- A scroll hint, badge or tooltip on every screen.

## Delivery checklist

The critic answers each line PASS or FAIL, with the frame or file that proves it.

1. The first screen is one full-bleed picture or product moment at 390, 1440, 1920 and 2560.
2. From the frames alone, the page is the deliverable in `goal.md`, for its audience, asking its primary action.
3. Every screen answers "why am I shown this?" in its copy.
4. Every claim, number and name is in `inhouse/facts.md`.
5. No dashboard of small equal tiles anywhere.
6. Every colour comes from `tokens.css`, and each colour keeps one meaning.
7. Body text contrast is at least 4.5:1. Large text, and each control's boundary or fill against its ground, at least 3:1.
8. No picture is a convincing fake. Placeholders are visible as placeholders.
9. No figure-number captions, decorative dots or ornamental grids.
10. Wide frames (1920, 2560) are composed, with no small island and no edge bands.
11. No horizontal overflow from 320 up. Tap targets are at least 44 by 44 CSS px.
12. Every reveal is in `inhouse/motion.md`, and reduced motion shows the end state.
13. Motion and media work in the production build.
14. No slop tell from the list above.
15. Body text is 16px or larger at 390 and 17 to 20px at 1440, with lines of 55 to 80 characters and at most two families.
16. A hero over 500 KB of media has a poster frame and a fallback.
17. No rule in `inhouse/rules.md` and no open or done order in `inhouse/orders.md` is broken.
