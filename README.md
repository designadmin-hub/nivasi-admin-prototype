# Nivasi Admin · Service Provider prototype

A clickable prototype of the redesigned Nivasi admin screens for a service provider.

**Open it:** https://designadmin-hub.github.io/nivasi-admin-prototype/

## What's in it
- **Service Provider · View**: read-only summary of the provider.
- **Service Provider · Edit**: the full form. Save checks the required fields and updates the View screen.
- **Orders & delivery**: Allow Order and the new Allow Pre-order, with Order Acceptance (auto, within a time of placement, or before delivery start) and the escalation summary.
- **Set Business Hours**: the hours that "Accept Orders Within" counts, with a worked example.
- **Sub-categories**: separate lists for regular orders and pre-orders.
- A **Prototype** button (bottom right) jumps to each screen and to the design states (AP1–AP4, SC2, SP1b, BH1–BH5).

Changes are kept only until the page is reloaded. The provider's contact details are sample data.

## Run it locally
```bash
python3 tools/build.py
python3 -m http.server 8790 --directory dist
```
Then open http://localhost:8790/local.html

## How it's built
Plain JavaScript with Preact and htm loaded from a CDN, no build tools. `tools/build.py` joins `src/` into `dist/app.js`.
`docs/` holds the GitHub Pages copy of the built site.
