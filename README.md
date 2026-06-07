# PROPTERM

PROPTERM, codename **Gandhinagar**, is an offline cinematic prop-screen builder for film, video, theatre, escape rooms, streams, and fictional interactive experiences.

It creates atmospheric operational displays. It is not a hacking simulator, security product, monitoring platform, or interface to live systems.

## Screenshots

### Builder

_Screenshot placeholder: scene-first builder with widget controls and live preview._

### Person Search

_Screenshot placeholder: investigative dossier and biometric layout._

### Data Transfer

_Screenshot placeholder: packet lanes, integrity values, and procedural log._

### Satellite / Comms

_Screenshot placeholder: orbital map, scanning globe, signal wave, and uplink telemetry._

## Current Focus: Person Search

Person Search is the current fully developed scene. It includes:

- Editable system and fictional agency identity
- Compact subject dossier
- Local-only subject image upload with inline export
- Biometric scanner treatment and scan line
- Animated match confidence
- 16:9 fictional Geo Track vector map
- Last-known marker, current pulsing beacon, and route trail
- Editable movement timeline
- Slow investigative operation log
- Typed final outcome alert

## Data Transfer

Data Transfer is a denser tense-copy scene for fictional archive backups, payload mirrors, and guarded relay operations. It includes:

- Multi-lane transfer core with animated packet blocks
- Payload size, throughput, ETA, transfer window, and checksum
- Editable payload manifest with file sizes and states
- Integrity matrix with verification, retries, drift, and checksum rows
- Fictional relay route topology with source, relay, and destination nodes
- Risk monitor with trace risk, channel stability, exposure, failsafe, and window remaining
- Expanded operation log and final outcome state

## Satellite / Comms

Satellite / Comms is an activity-driven uplink scene for fictional acquisition, lock, transmit, degraded-link, and failed-link moments. It includes:

- Uplink mode and primary operator action controls
- Editable operator command text
- Orbit track with pass window, ground station, satellite marker, and scan cone
- Dish alignment with azimuth, elevation, drift, and calibration state
- Signal lock confidence, SNR, packet loss, and carrier state
- Frequency, band, modulation, protocol, and fictional encryption labels
- Animated carrier waveform
- Editable decoded telemetry frames
- Comms operation log and final outcome state

Medical, radiation, surveillance, mission control, and other scene families are planned.

## Architecture

PROPTERM uses plain HTML, CSS, and JavaScript with no package installation, backend, framework, tracking, or cloud dependency.

- `scene-registry.js` defines scene identity, layout personality, accents, recommended widgets, and default fictional data.
- `widget-registry.js` exposes focused widget definitions.
- `canvas-engine.js` composes scene-specific layouts and produces a complete standalone HTML document.
- `export-engine.js` downloads the current generated document.
- `app.js` owns builder state and connects controls to the preview.

The scripts use one ordered `Propterm` browser namespace. This keeps responsibilities modular while allowing `index.html` to work when opened directly from `file://`, where browsers commonly block external ES-module imports.

## Folder Structure

```text
.
|-- index.html
|-- css/
|   |-- app.css
|   |-- canvas.css
|   `-- widgets.css
|-- js/
|   |-- app.js
|   |-- canvas-engine.js
|   |-- export-engine.js
|   |-- scene-registry.js
|   |-- utils.js
|   |-- widget-registry.js
|   `-- widgets/
|       |-- data-fields.js
|       |-- decode-stream.js
|       |-- dish-alignment.js
|       |-- face-scan.js
|       |-- final-alert.js
|       |-- frequency-panel.js
|       |-- geo-track.js
|       |-- identity-card.js
|       |-- integrity-matrix.js
|       |-- index.js
|       |-- match-score.js
|       |-- movement-timeline.js
|       |-- operation-log.js
|       |-- packet-transfer.js
|       |-- payload-manifest.js
|       |-- relay-route.js
|       |-- risk-monitor.js
|       |-- signal-lock.js
|       |-- signal-wave.js
|       `-- uplink-control.js
|-- presets/
|   |-- data-transfer.json
|   |-- person-search.json
|   `-- satellite-uplink.json
|-- project-overview.md
`-- propterm-builder.html
```

`propterm-builder.html` is retained as the original v1 prototype and design reference.

## Local Usage

1. Open `index.html` in a modern desktop browser.
2. Select one of the three scenes.
3. Enable or disable recommended widgets.
4. Edit the fictional story values.
5. In Person Search, optionally upload a PNG, JPEG, WebP, or GIF subject image under 5 MB.
6. Choose automatic or triggered playback.
7. Use **Fullscreen** for local playback or **Export HTML** for a standalone prop screen.

No local server or internet connection is required. System fonts are used so all visuals remain offline.
Uploaded images are read in the browser as data URLs, remain local, and can be cleared or replaced.

## Export Workflow

The preview and export use the same canvas engine:

1. The current scene, enabled widgets, story values, and playback mode are collected.
2. Widget renderers escape user-entered values before adding them to markup.
3. Any uploaded Person Search image is embedded as an inline data URL.
4. Scene-specific CSS and runtime animation are placed inline.
5. The browser downloads one standalone `.html` file.

The exported file does not reference the builder, external fonts, remote scripts, or online assets.

## Extending PROPTERM

### Add a scene

Add a scene definition to `js/scene-registry.js`, including a unique `id`, layout, accent colors, recommended widget IDs, and fictional defaults. Add a corresponding layout branch in `js/canvas-engine.js` only when the scene needs a genuinely different composition.

### Add a widget

Create a focused definition under `js/widgets/`, add its script before `widget-registry.js` in `index.html`, and provide fields plus a render function. Widget renderers must escape every editable value.

### Add a layout

Keep layout composition in `canvas-engine.js`. Widgets should render their own content, not decide where they appear.

### Add an export mode

Extend `export-engine.js` and keep generated files self-contained. Future modes may adjust backgrounds, dimensions, or playback behavior without coupling those choices to scene definitions.

## Roadmap

- Additional scene packs
- Layout templates
- Preset loading and saving
- Widescreen, ultrawide, vertical, and cockpit aspect ratios
- OBS overlay and transparent-background exports
- Dual-monitor and LED-wall playback
- Optional offline ambience
- Theme packs
- Advanced animation timelines

## Safety

PROPTERM is for fictional storytelling and visual set dressing only.

- Do not use real personal records or sensitive data.
- Do not add real exploit commands, credential prompts, attack workflows, or operational security tooling.
- Exported screens must remain clearly fictional and non-destructive.
- PROPTERM does not connect to, scan, monitor, or control any real system.

## Contributing

Keep contributions offline-first, dependency-free, restrained, and scene-oriented. New displays should support storytelling instead of imitating a real attack tool.

Before submitting a change:

1. Open `index.html` directly and test all three scenes.
2. Verify edited text is escaped in the preview and export.
3. Confirm exported HTML works without the project folder.
4. Avoid unrelated framework, backend, analytics, or dependency additions.
