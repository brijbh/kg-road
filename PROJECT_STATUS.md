---
app: kg-road
status: paused
updated: 2026-06-08
repo: https://github.com/brijbh/kg-road.git
---

## Summary
PROPTERM (codename Gandhinagar) is an offline, dependency-free HTML/CSS/JS builder for cinematic fictional "prop" screens — person-search, data-transfer, and satellite/comms displays for film, streaming, theatre, and escape rooms — exportable as a single standalone HTML file.

## Recent progress
- Built the scene-first builder foundation: `scene-registry.js`, `widget-registry.js`, and a canvas engine that composes scene layouts into a standalone exported document
- Implemented three fully developed scenes: Person Search (biometric dossier, geo track, match confidence), Data Transfer (packet lanes, integrity matrix, relay topology), and Satellite/Comms (orbit track, dish alignment, signal lock, carrier waveform)
- Added condition presets and animated transfer-lane writing to the Data Transfer scene
- Last commit (2026-06-08) clarified the satellite dish-alignment widget; no activity since — about two months idle

## Next up
Per the README roadmap:
- Additional scene packs (medical, radiation/reactor monitoring, mission control)
- Preset loading/saving, more aspect ratios (widescreen/vertical/cockpit), OBS overlay export, theme packs

## Blockers
None currently — development simply hasn't resumed since early June.
