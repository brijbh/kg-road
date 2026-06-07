You are working on a small offline web app called **PROPTERM** ( _code:Gandhinagar_ ).

Current file:

* `propterm-builder.html`

# Project/Product Codename: **Gandhinagar**

# Project/Product Overview

**PROPTERM**  is an offline cinematic prop-screen builder designed for filmmakers, YouTubers, theatre creators, escape rooms, streamers, indie game creators, and sci-fi/cyberpunk storytellers.

The goal of PROPTERM is NOT to simulate real hacking or security tools.

The goal is to generate believable cinematic storytelling screens that:

* create atmosphere,
* support visual storytelling,
* enhance tension,
* and look convincing on cameras, LED walls, monitors, OBS streams, or stage displays.

PROPTERM should help creators quickly build fictional terminal screens such as:

* fugitive/person search systems,
* surveillance tracking screens,
* satellite uplink consoles,
* secure data transfer systems,
* medical analysis terminals,
* radiation/reactor monitoring systems,
* AI control consoles,
* mission control dashboards,
* sci-fi telemetry screens,
* and cinematic operational displays.

The app must prioritize:

* cinematic realism,
* restrained motion,
* believable systems,
* modular widgets,
* slow/persistent animations,
* exportability,
* offline operation,
* and extensibility.

The visual language should avoid:

* cliché “Hollywood hacker” effects,
* excessive Matrix-style green rain,
* random flashing elements,
* noisy animations,
* unrealistic gibberish text,
* and overly chaotic layouts.

Instead, PROPTERM should feel:

* atmospheric,
* operational,
* purposeful,
* minimal,
* cinematic,
* and believable.

Inspirational direction:

* Sicario
* Arrival
* The Martian
* Interstellar
* Ex Machina
* Blade Runner 2049
* Mission control systems
* Aviation telemetry
* Research labs
* Government operations rooms
* Retro CRT command systems
* Japanese minimalist cyberpunk aesthetics

# Core product philosophy:

Users do not “build hacker terminals.”

## Users build:

* scenes,
* cinematic systems,
* operational displays,
* and storytelling environments.

## The architecture should therefore be:

* scene-first,
* widget-driven,
* layout-based,
* and export-oriented.

### The app should eventually support:

* preset packs,
* multiple aspect ratios,
* fullscreen playback,
* OBS overlays,
* transparent background export,
* audio ambience,
* cinematic themes,
* dual-monitor displays,
* LED-wall playback,
* and advanced animation timelines.

The codebase must be structured with future extensibility in mind.

## Avoid tightly coupling:

* scene logic,
* widget rendering,
* export logic,
* animation systems,
* and layout templates.

The application should remain lightweight and maintainable:

* plain HTML,
* plain CSS,
* plain JavaScript modules,
* offline-first,
* no backend,
* no heavy frameworks.

# README generation:
Please generate a clean README.md that includes:

* project overview,
* screenshots placeholder sections,
* supported scenes,
* architecture overview,
* folder structure,
* local usage instructions,
* export workflow,
* future roadmap,
* safety disclaimer,
* and contribution guidance.

Include clear comments and TODO markers in the codebase showing where:

* new scenes,
* new widgets,
* new layouts,
* and new export modes
  can be added later.

# Goal:
Refactor the current single-file prototype into a clean modular v2 architecture without changing the product into React, Vue, or a heavy build system.

Keep it simple:

* Plain HTML
* Plain CSS
* Plain JavaScript ES modules
* No npm dependency
* No backend
* Must run locally by opening `index.html` in a browser
* Must export standalone HTML prop screens

## Product direction:
PROPTERM is a cinematic prop screen builder for filmmakers, YouTubers, theatre creators, escape rooms, and indie creators. It should not feel like a real hacking tool. It is a safe fake terminal/story screen generator.

Important design change:
The app should move from “terminal theme picker” to a “scene-first, widget-based builder.”

## User flow:

1. User starts with a black cinematic canvas.
2. User selects a scene type, such as:

   * Person Search
   * Surveillance Tracking
   * Data Transfer
   * Medical / Bio Analysis
   * Radiation / Nuclear Alert
   * Satellite / Comms
3. Based on the scene, the app suggests relevant widgets.
4. User can add/remove widgets.
5. Each widget has editable story values.
6. User previews the animated screen.
7. User exports a standalone HTML prop screen.

## Suggested folder structure:

```text
propterm/
├─ index.html
├─ css/
│  ├─ app.css
│  ├─ canvas.css
│  └─ widgets.css
├─ js/
│  ├─ app.js
│  ├─ scene-registry.js
│  ├─ widget-registry.js
│  ├─ canvas-engine.js
│  ├─ export-engine.js
│  ├─ utils.js
│  └─ widgets/
│     ├─ identity-card.js
│     ├─ face-scan.js
│     ├─ operation-log.js
│     ├─ match-score.js
│     ├─ data-fields.js
│     ├─ packet-transfer.js
│     ├─ signal-wave.js
│     ├─ final-alert.js
│     └─ index.js
├─ presets/
│  ├─ person-search.json
│  ├─ satellite-uplink.json
│  └─ data-transfer.json
└─ README.md
```

# Initial v2 scope:
Only implement these 3 scenes first:

1. Person Search
2. Data Transfer
3. Satellite / Comms

Do not implement all scenes yet. Add registry placeholders for future scenes.

## Scene behavior:

## Person Search:
Recommended widgets:

* Identity Card
* Face Scan
* Match Score
* Data Fields
* Operation Log
* Final Alert

### Visual style:

* Investigative
* Dossier-like
* Controlled amber/cyan accents
* Biometric grid
* Match confidence
* Watchlist/fugitive style, but clearly fictional

## Data Transfer:
Recommended widgets:

* Packet Transfer
* Data Fields
* Operation Log
* Final Alert

### Visual style:

* Procedural
* Machine-heavy
* Packet blocks
* Checksum/integrity rows
* Transfer lanes
* Avoid face scan or person-related UI

## Satellite / Comms:
Recommended widgets:

* Signal Wave
* Data Fields
* Operation Log
* Final Alert
* Rotating Globe, Lit up by scan
* World Map

### Visual style:

* Sparse
* Orbital
* Calm
* Signal lock / uplink telemetry
* Dish alignment / frequency / orbit details

# Core architecture requirements:

## Create a scene registry that defines:

* scene id
* scene label
* default accent colors
* recommended widgets
* default widget data
* cinematic personality notes

### Create a widget registry that defines:

* widget id
* widget label
* default values
* configurable fields
* render function
* optional animation behavior

### Create a canvas engine that:

* renders the selected scene
* renders selected widgets
* updates when widget values change
* keeps layout clean and cinematic
* supports future layout templates

### Create an export engine that:

* collects the current scene and widget state
* generates a standalone HTML file
* includes required CSS and JavaScript inline in the exported file
* does not depend on the builder app after export

# Important safety/security requirements:

* Escape all user-entered values before injecting into HTML.
* Do not use `innerHTML` with unsanitized user input.
* The generated screens must contain fake prop data only.
* Do not include real hacking commands, exploit commands, credential prompts, or real security tooling.
* Add comments in README that this is for fictional prop/storytelling use only.

# Technical requirements:

* Keep the app working offline.
* Avoid external font imports for now. Use system fonts and monospace fallbacks.
* Make code easy to extend.
* Add comments where future widgets/scenes can be added.
* Use clear function names.
* Keep each module focused.
* Do not over-engineer.

# Future provisions:
Add TODO comments and structure for:

* More scenes
* More widgets
* Layout templates
* Preset packs
* Fullscreen mode
* OBS overlay mode
* Transparent background export
* Aspect ratio choices: widescreen, ultrawide, vertical monitor, cockpit display
* Audio ambience later
* Theme packs later

Do not redesign into a generic dashboard.
Do not make all scenes look the same.
Each scene must have a visibly different layout personality, not just different text.

# Deliverables:

1. Create the new folder structure.
2. Move/refactor the current single HTML prototype into modular files.
3. Preserve the ability to preview and export a standalone prop screen.
4. Implement the three initial scenes:

   * Person Search
   * Data Transfer
   * Satellite / Comms
5. Add README with local usage instructions.
6. Add clear extension notes for adding future scenes and widgets.

Before making large changes, inspect the existing `propterm-builder.html` and reuse useful parts where possible, but fix the architectural problem where every screen uses the same layout and style.
