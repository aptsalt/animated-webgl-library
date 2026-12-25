# Animated WebGL Library

> Three.js (WebGL) visualizations that make digital interfaces feel alive — not loud, just present.

**130 animation pages in plain HTML and JavaScript. No build step: each page loads Three.js r128 from a CDN. CI opens every HTML page in headless Chrome.**

## Run it locally

```bash
git clone https://github.com/aptsalt/animated-webgl-library
cd animated-webgl-library
python3 -m http.server 8000   # then open http://localhost:8000
```

Use a local server rather than opening files directly: a few pages use ES module imports.

To run the same checks as CI (Node 20+ and Google Chrome):

```bash
node .github/scripts/check-links.mjs
npm install --no-save --no-package-lock playwright-core
node .github/scripts/smoke-pages.mjs   # set CHROME_PATH if Chrome is elsewhere
```

The smoke test fails on script errors, missing local files and blank Three.js renders. It runs in a software renderer, so it says nothing about frame rate.

---

## Examples

These are static captures — the real thing moves.

### Butterfly Effect
*Small changes, infinite consequences*

[![Butterfly Effect](previews/butterfly-effect.png)](https://aptsalt.github.io/animated-webgl-library/50-journeys/butterfly-effect.html)

Butterfly-like shapes drift across the canvas with subtle trail effects. Each wing beat influences nearby particles. Use as a background for creative tools, portfolio sites, or anywhere you want quiet organic motion.

### Pendulum Souls
*Life swinging through time's rhythm*

[![Pendulum Souls](previews/pendulum-souls.png)](https://aptsalt.github.io/animated-webgl-library/50-journeys/pendulum-souls.html)

Stick figures suspended on swinging pendulum lines — each figure moves at a slightly different phase, creating a hypnotic wave of human motion. Works well as a sidebar or header accent animation for productivity apps or music interfaces.

### Sand People
*Beings of endless reformation*

[![Sand People](previews/sand-people.png)](https://aptsalt.github.io/animated-webgl-library/50-journeys/sand-people.html)

A human figure composed entirely of sand particles — constantly dispersing and reforming. The figure never fully dissolves and never fully solidifies. This is the "conscience stripped to basic" idea at its most literal: a person as a cloud of matter that holds shape through will alone. Strong as a video filler or behind a text-heavy page.

### Hive Mind
*Interconnected streams of consciousness*

[![Hive Mind](previews/hive-mind.png)](https://aptsalt.github.io/animated-webgl-library/50-journeys/hive-mind.html)

Multiple stick figures connected by a living network of lines — nodes pulse, connections strengthen and fade as figures move through space. Represents collective thought. Use behind collaboration tools, team dashboards, or any interface where "connected people" is the core metaphor.

> **Click any image above to see the live demo.** Every collection is linked from the landing page: [aptsalt.github.io/animated-webgl-library](https://aptsalt.github.io/animated-webgl-library/)

---

## Philosophy

Plain interfaces are dead interfaces. A chat window with a white background and blinking cursor feels like talking to a vending machine. A dashboard with nothing but data grids feels like staring at a spreadsheet. These are functional — but they are not *human*.

This library exists because **ambient motion is what separates a living space from a screenshot**.

### The Problem with Most Animation Libraries

They demand attention. Hero animations, loading spinners, scroll-triggered reveals — they all say *"look at me."* That is the opposite of what ambient design should do. A good environment animation is like background music in a cafe: you notice when it is gone, not when it is there.

### What This Library Does Differently

Every visualization here is designed to sit in the **periphery of attention**:

- **Background animations** that breathe behind your content — particle fields, ink flows, drift patterns
- **Corner/edge animations** that give life to dead zones of a layout — breathing circles, growth lines, ripple effects
- **Human figure silhouettes** built from particles, lines, and geometric primitives — not realistic, but recognizably human. The "image of conscience stripped to basic"
- **Environmental storytelling** through motion — a lone wanderer crossing the viewport, smoke rising, constellations forming

None of these fight your UI for attention. They coexist with it.

---

## Use Cases

### 1. Make AI Chat Interfaces Feel Human

The biggest UX failure of every AI chat product: it looks and feels like a terminal. A user is supposed to have a *conversation*, but the interface communicates nothing. No warmth, no presence, no environment.

Drop `drift-patterns.html` or `breathing-circle.html` behind your chat. The conversation now happens *inside* a space, not on a blank page. The AI feels less like a function call and more like something present in the room.

```
Your app
+-- chat-container (z-index: 1)
|   +-- messages, input, etc.
+-- webgl-background (z-index: 0, position: fixed)
    +-- drift-patterns.html (iframe or extracted canvas)
```

### 2. Background Ambience for Any Web App

Dashboards, landing pages, portfolios, documentation sites — anywhere a static background makes the page feel lifeless:

| Animation | Best For |
|-----------|----------|
| `drift-patterns.html` | Minimal, professional backgrounds |
| `ink-flow.html` | Creative/artistic sites |
| `particle-beings.html` | Tech-forward dashboards |
| `breathing-circle.html` | Wellness/meditation apps |
| `constellation-beings.html` | Data/science platforms |
| `river-flow.html` | Content-heavy reading pages |
| `growth-forest.html` | Education platforms |
| `smoke-figures.html` | Storytelling/narrative sites |

### 3. Corner and Edge Animations

Not every page needs a full-screen background. Sometimes you want motion in just one corner — a subtle breathing element beside a logo, a particle system anchoring a sidebar, a growth animation framing a card.

A page placed in an iframe can be:
- Constrained to a `<div>` of any size
- Clipped with `overflow: hidden` and `border-radius`
- Scaled down, though pages with on-screen controls need more room
- Positioned absolutely in any corner of your layout

```html
<div style="position: absolute; bottom: 0; right: 0; width: 300px; height: 300px; overflow: hidden; opacity: 0.4;">
  <iframe src="breathing-circle.html" style="width: 100%; height: 100%; border: none;"></iframe>
</div>
```

### 4. Low-Compute Storytelling for Video and Film

Each visualization is a **narrative moment of its own**. A figure walking. Smoke rising. A constellation forming from scattered dots. A phoenix rising from particles.

These are not meant to replace 3D renders or motion graphics. They are meant to be **fillers** — the 2-3 second transitions between scenes, the background behind a title card, the ambient loop during a podcast recording.

Why this works for video production:
- **Runs in a browser** — screen-record it, no render farm needed (needs network access for Three.js)
- **Continuous motion** — the scenes keep moving, so you can cut any length (they are not seamless loops)
- **Multiple stories from one codebase** — `lone-wanderer.html`, `bridge-walkers.html`, `phoenix-rise.html`, `metamorphosis.html` are each a complete visual narrative
- **Stripped-down human figures** — not photorealistic, not cartoon. Abstract silhouettes that represent the *idea* of a person. Conscience reduced to geometry. Works as visual metaphor in documentary, essay films, music videos, and motion poetry
- **The Life Journey series** (`core-files/human-figure/life-journey/`) tells a human story from `01-newborn-emergence` through `20-departing-transcending` — each a standalone scene

### 5. Ambient Environments for Productivity Tools

Note-taking apps, code editors, project management tools — any workspace that benefits from "a room that feels occupied" rather than a blank void.

The animations at 20-40% opacity behind content create the digital equivalent of working in a cafe with ambient life around you versus working in a sterile white room.

---

## What is Inside

```
animated-webgl-library/
|
+-- 50-journeys/                    # 59 Three.js visualization pages
|   +-- breathing-circle.html       # Concentric circles that breathe
|   +-- lone-wanderer.html          # Solitary figure crossing landscape
|   +-- phoenix-rise.html           # Particle figure rising from dissolution
|   +-- ink-flow.html               # Organic ink spreading on canvas
|   +-- smoke-figures.html          # Smoke forming human silhouettes
|   +-- fractal-beings.html         # Fractal geometry forming figures
|   +-- constellation-beings.html   # Stars connecting into human forms
|   +-- metamorphosis.html          # Shape transformation sequences
|   +-- river-flow.html             # Flowing water with particle currents
|   +-- shadow-work-cave.html       # Confronting inner shadows
|   +-- emotion-ocean.html          # Tidal emotional landscapes
|   +-- memory-constellation.html   # Memories as star maps
|   +-- spiral-dance.html           # Spiral motion patterns
|   +-- string-theory.html          # Connected vibrating strings
|   +-- ... (59 pages)
|   +-- lib/
|       +-- theme-system.js         # Shared theme/color system
|
+-- core-files/                     # Framework and documentation
|   +-- lib/                        # Core engines
|   |   +-- psychology-engine.js    # Experimental state rules
|   |   +-- therapeutic-protocols.js# Experimental protocols
|   |   +-- assessment-metrics.js   # Engagement measurement
|   |   +-- analytics-dashboard.js  # Usage analytics
|   |   +-- audio-engine.js         # Sound integration
|   |   +-- biometric.js            # Biometric input support
|   |   +-- shaders.js              # Custom WebGL shaders
|   |   +-- theme-system.js         # Color/mood theme system
|   |
|   +-- human-figure/               # Human silhouette library
|   |   +-- particle-being-library.js  # Particle-based human figures
|   |   +-- aesthetic/              # Artistic figure compositions
|   |   |   +-- solitary-walker.html
|   |   |   +-- shadow-figures.html
|   |   |   +-- crowd-formation.html
|   |   |   +-- ...
|   |   +-- motion/                 # 30 motion study pages
|   |   |   +-- human-figure-1-rising.html
|   |   |   +-- human-figure-11-dancing.html
|   |   |   +-- human-figure-24-particle-explosion.html
|   |   |   +-- human-figure-30-liquid-metal.html
|   |   |   +-- ...
|   |   +-- life-journey/           # Birth-to-wisdom narrative series
|   |       +-- 01-newborn-emergence.html
|   |       +-- 02-toddler-exploration.html
|   |       +-- 03-child-playing.html
|   |       +-- 16-elderly-wisdom.html
|   |       +-- ...
|   |
|   +-- DESIGN_SYSTEM.md            # Concept notes, mostly not built
|   +-- INTEGRATION_GUIDE.md
|   +-- PSYCHOLOGICAL_FRAMEWORK.md
|   +-- THEME_SYSTEM_INTEGRATION_GUIDE.md
|
+-- human-figure/life-journey/      # 13 more scenes, 8 of them outdoor (21 to 28)
    +-- 21-river-journey.html
    +-- 22-mountain-climber.html
    +-- 23-ocean-swimmer.html
    +-- ...
```

---

## Quick Start

### As a Background (iframe)

```html
<style>
  .ambient-bg {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    z-index: 0;
    opacity: 0.3;
    pointer-events: none;
  }
  .content {
    position: relative;
    z-index: 1;
  }
</style>

<iframe class="ambient-bg" src="50-journeys/drift-patterns.html" frameborder="0"></iframe>
<div class="content">
  <!-- your actual UI here -->
</div>
```

### As a Corner Element

```html
<div style="position: fixed; bottom: 0; right: 0; width: 250px; height: 250px; overflow: hidden; border-radius: 50%; opacity: 0.25; pointer-events: none;">
  <iframe src="50-journeys/breathing-circle.html" style="width: 400px; height: 400px; border: none; margin-left: -75px; margin-top: -75px;"></iframe>
</div>
```

### Extract the Canvas Directly

Each page is an HTML document with inline code, using Three.js r128 from cdnjs. Some also load a shared script (`particle-being-library.js` or `lib/theme-system.js`). You can:
1. Copy the `<script>` block into your own page
2. Point the renderer at your own `<canvas>` element
3. Adjust colors, speeds, particle counts to match your design system

```javascript
// Most visualizations follow this pattern:
const renderer = new THREE.WebGLRenderer({
  canvas: document.getElementById("your-canvas"),
  antialias: true,
  alpha: true  // transparent background — layer over your UI
});
```

### For Video Production

1. Open any page from the local server above
2. Resize the window to your target resolution (1920x1080, 4K, vertical, etc.)
3. Screen-record with OBS, ScreenFlow, or browser DevTools recorder
4. Use as background plate, transition, or ambient loop in your editor

---

## Design Principles

1. **Periphery, not center** — Animations occupy the edges of attention. They should be noticeable when someone looks for them, invisible when someone is focused on content.

2. **Organic, not mechanical** — Motion is mostly driven by sine waves and small random drift. Things breathe, drift, and flow.

3. **Abstract human, not realistic** — Human figures are particles, lines, and geometry. This is deliberate. A photorealistic figure demands narrative context. An abstract silhouette *is* the narrative — it represents the idea of a person, a conscience, an observer.

4. **No build step** — No package manager and no framework. Open the HTML file in a browser with network access.

5. **Low compute, high presence** — Simple geometry and particle systems, intended as background processes rather than GPU benchmarks.

---

## Customization

Most pages can be tuned by editing these in the source:

| Parameter | Where to Find It | What It Controls |
|-----------|-------------------|------------------|
| Particle count | `createXxx()` function | Density and complexity |
| Colors | Material definitions | Mood and brand alignment |
| Opacity | Material `opacity` property | How subtle or prominent |
| Speed | `time += 0.01` increment | Animation pace |
| Scale | Camera `position.z` | How zoomed in or out |
| Background | `scene.background` | Base canvas color |

Set `alpha: true` on the renderer and remove `scene.background` to make most scenes transparent — ready to layer over your existing UI.

---

## The Human Figure System

`particle-being-library.js` turns a set of points or a mesh into a particle silhouette. The motion studies in `core-files/human-figure/motion/` explore variations such as:

- **Rising** — figure emerging from scattered particles into form
- **Dissolving** — figure breaking apart into dust
- **Walking** — locomotion cycle from connected nodes
- **Dancing** — rhythmic motion patterns
- **Morphing** — figure transforming between poses
- **Constellation** — figure formed by connecting stars
- **Liquid Metal** — fluid metallic figure transformations
- **Pixel Art** — low-resolution figure studies
- **Double Exposure** — overlapping transparent figures

These are the "image of conscience stripped to basic" — a person reduced to their essential geometry. Useful anywhere you need to represent *a human* without the baggage of realism: meditation apps, philosophical content, documentary visuals, abstract storytelling.

---

## The Life Journey Series

A complete human narrative told through particle animations:

| Scene | Stage |
|-------|-------|
| `01-newborn-emergence` | First breath, particles coalescing into form |
| `02-toddler-exploration` | Uncertain steps, discovering boundaries |
| `03-child-playing` | Free movement, joy as physics |
| `11-athlete-competing` | Peak performance, controlled energy |
| `16-elderly-wisdom` | Settled particles, stillness as strength |
| `21-river-journey` | Life as flowing water |
| `22-mountain-climber` | Overcoming resistance |
| `24-sky-diver` | Letting go |

Each scene works standalone or sequenced together for a long-form visual narrative.

---

## Technical Details

- **Dependencies**: Three.js r128, loaded from cdnjs (can be vendored). Some gallery pages also load Google Fonts
- **Browser support**: a browser with WebGL
- **Build**: none. Pushing to `main` publishes the repository to GitHub Pages
- **Checks**: CI verifies local file references and loads every HTML page in headless Chrome

---

## Experimental: adaptive modules

`core-files/lib/` holds shared scripts. Five pages in `50-journeys/` use `shaders.js`, `audio-engine.js` and `biometric.js`:
breathing-universe, emotion-ocean, growth-forest, memory-constellation and shadow-work-cave.
They run on simulated biometric data. Only breathing-universe offers camera and microphone input, behind a consent dialog.

The biometric detectors are simplified sketches and the emotion logic is a set of hand-written rules.
`psychology-engine.js`, `therapeutic-protocols.js`, `assessment-metrics.js` and `analytics-dashboard.js` are not used by any page.
None of this is clinically validated.

---

## License

Use these in your projects — commercial, personal, whatever. (There is no LICENSE file yet.)

---

*Built for people who believe digital spaces should feel like spaces, not spreadsheets.*
