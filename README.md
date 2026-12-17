# Anemone BD 🪸

Offline bilingual (EN/বাংলা) field guide to the sea anemones of Bangladesh — factory run #663 (2026-12-17, 14:00 slot).

## Problem
Sea anemones around Saint Martin's Island and the delta are little-known; visitors may touch or collect them. This guide teaches identification and look-don't-touch behaviour, fully offline.

## Features
- Guide: 6 source-labelled fact cards (EN/বাংলা toggle)
- Species: 7 WoRMS Bangladeshi-EEZ-listed anemones, search + habitat filter
- Identify: 7 clue-to-species checks
- Habitat checker: rocky / sand-mud / estuary / freshwater guidance
- Sighting log: localStorage, validation, JSON export/import (general area only)
- Quiz: 8 questions with scoring

## Stack
Vanilla HTML/CSS/JS, no dependencies, no network requests. `js/core.js` holds pure logic + data; `js/app.js` renders.

## Prerequisites / Install / Dev
Any modern browser. Open `index.html`, or serve: `python3 -m http.server`.

## Environment
No env vars, no secrets, no API keys.

## Testing
- `node tests/run-tests.js` — 23/23 unit tests passed (2026-12-17)
- `node tests/smoke.mjs` — 26/26 headless-Chromium smoke checks (1280px + 390px, 0 errors, 0 network)

## Deployment
GitHub Pages (main branch, root) — static files only.

## Limitations
Species list follows WoRMS EEZ source records; field ID of anemones often needs expert examination. Educational only — not a collecting or medical guide. Saint Martin's Island is an Ecologically Critical Area (since 1999); do not touch or collect marine life.

## Status
Built and tested 2026-12-17. Sources: WoRMS (marinespecies.org) Bangladeshi EEZ list; Marine Biodiversity Portal reporting on Saint Martin's rocky habitats; general cnidarian biology.
