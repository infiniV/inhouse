# Bench rules (same for every contender)

- The brief is brief.md in this folder, word for word. Nothing else about the company is given.
- Zero-shot: ask no questions and wait for nobody. Make every decision yourself.
- Work only inside your own run folder. Leave the other folders alone.
- Use only the skill named in your task, read from the path given. Do not load any other design, copy or UI skill (no hallmark, antislop, impeccable, taste or frontend-design skill unless it is the one named). agent-browser, or any headless browser, is allowed for screenshots and checks.
- No image generation tools and no stock photo downloads. Build every visual in code (HTML, CSS, SVG, canvas, WebGL) or go without.
- No deploy, no push, no purchase, no paid API.
- The site must open from a static local server in the run folder (for example `python3 -m http.server`) with no build step, or include a one-line build command in TIMING.md.
- Timing: the first command you run is `date -u +%FT%TZ`. Write it as `Start:` in TIMING.md. When the page and the screenshots are done, write `End:` the same way, plus `Agents:` with the number of subagents you started (0 if none).
- Screenshots: full-page `shots/desktop-1440.png` (1440 wide) and `shots/mobile-390.png` (390 wide), taken from the local server after all fonts and animations settle.
