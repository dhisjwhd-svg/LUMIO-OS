# LUMIO-OS

A browser-based app hub and desktop-style launcher built with HTML, CSS, JavaScript, and SVG. The production launcher preserves the full Niche experience: its six category pages and dedicated app detail pages.

**Live site:** https://dhisjwhd-svg.github.io/LUMIO-OS/?v=20261218-niche-editorial-home-2

## Source of truth

- `index.html` is the only canonical desktop source.
- `main.html` and `Assets/lumio-desktop.html` are generated copies; do not edit them independently.
- GitHub Actions rebuilds both copies whenever `main` changes.

## Automatic build system

Every push to `main` runs `scripts/build-lumio.mjs` before validation and deployment. It recursively discovers HTML modules under `apps/`, including nested folders; reads optional metadata into `generated/app-manifest.json`; indexes files under `assets/` and `Assets/` into `generated/asset-manifest.json`; regenerates the secondary entrypoints from `index.html`; commits generated outputs back to the repository; and deploys only after validation.

The build uses Node's built-in modules only. No package install or external service is required.

## Adding an app

Add an HTML page anywhere under `apps/`. It is automatically discovered on the next push. Optional metadata can be placed in `lumio.app.json` in the app folder, or in a same-name `.lumio.json` beside a single HTML file.

Example metadata:

```json
{
  "id": "my-app",
  "name": "My App",
  "category": "media",
  "icon": "assets/apps/my-app.svg",
  "description": "A short description",
  "launchable": true,
  "desktop": false
}
```

Use a unique `id`. The `desktop` flag is opt-in so private pages and internal modules do not suddenly appear as desktop cards. Discovery updates the registry; adding a visible desktop card remains an intentional UI change.

## Adding assets

Put files in `assets/` or `Assets/`. Nested folders are scanned automatically. The asset manifest records each relative path, file type, and byte size.

## Validation and deployment

The build fails safely if the canonical HTML is incomplete, metadata JSON is invalid, or app IDs collide. The existing validator checks the desktop, app viewer, Niche gate, unique IDs, JavaScript syntax, and generated manifest paths. GitHub Pages deploys only after both stages pass.

## Browser behavior

Lumio runs in the browser; it does not replace the computer's operating system. Preferences, custom app links, recent-app state, and activity history are stored locally in the browser. External sites may refuse to load inside embedded frames or require their own sign-in and permissions.
