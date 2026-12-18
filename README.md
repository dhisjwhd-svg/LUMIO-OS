# Lumio OS

A browser-based desktop and app hub built with HTML, CSS, JavaScript, and SVG.

**Live site:** https://dhisjwhd-svg.github.io/LUMIO-OS/?v=20261218-niche-home-screen-9

## Repository map

| Path | Purpose | Editing rule |
| --- | --- | --- |
| `index.html` | Canonical Lumio desktop source and entry point | Edit this file for desktop changes |
| `apps/` | Standalone app pages and Niche experience | Keep app modules self-contained |
| `Assets/` | Shared desktop styles, scripts, and required compatibility copy | Put shared static resources here |
| `assets/` | Optional additional static assets | Keep images, icons, and fonts organized by type |
| `scripts/` | Build and validation tooling | Update when build behavior changes |
| `generated/` | Automatically generated app and asset registries | Never edit by hand |
| `.github/workflows/` | GitHub Actions build and Pages deployment | Keep deployment gated by validation |
| `docs/` | Contributor and architecture notes | Update when repository conventions change |

## Source-of-truth rules

- `index.html` is the only canonical desktop source.
- `main.html` and `Assets/lumio-desktop.html` are synchronized deployment/compatibility copies. Do not edit them independently.
- Files under `generated/` are build outputs. Do not edit them manually.
- App modules live under `apps/`; shared desktop CSS and JavaScript live under `Assets/`.
- Existing module URLs and directory names are kept stable because the desktop and CDN references depend on them.

## Build and deployment

Every push to `main` runs `scripts/build-lumio.mjs`, validates the result with `scripts/validate-site.mjs`, then publishes the repository through GitHub Pages. The build uses Node.js built-in modules; no package installation is required.

To run the checks locally:

```bash
node scripts/build-lumio.mjs
node scripts/validate-site.mjs
```

The build script discovers app HTML files recursively, validates unique app IDs, synchronizes the compatibility entrypoints, and regenerates both manifests. The asset manifest excludes HTML app pages and generated desktop copies so it lists static resources rather than duplicate documents.

## Adding an app

1. Add a self-contained HTML page under `apps/`.
2. Give it a descriptive filename; preserve existing filenames when updating an existing module.
3. Optionally add a same-name `.lumio.json` file, or a folder-level `lumio.app.json`, for its ID, display name, category, icon, description, and launch settings.
4. Use a unique app ID. Desktop visibility is opt-in with `"desktop": true`.
5. Update the desktop launch card only when the app should be visible there.
6. Push to `main`; the workflow regenerates the manifests and deploys after validation.

Example metadata:

```json
{
  "id": "my-app",
  "name": "My App",
  "category": "utility",
  "icon": "assets/icons/my-app.svg",
  "description": "A short description",
  "launchable": true,
  "desktop": false
}
```

## Adding shared assets

- Use `assets/images/` for image files.
- Use `assets/icons/` for SVG and icon files.
- Use `assets/fonts/` for licensed font files.
- Keep shared desktop CSS and JavaScript in `Assets/`.
- Prefer relative paths and avoid renaming assets already referenced by deployed pages.

## Safety and maintenance

- Do not delete or rename app modules, asset files, branches, or compatibility entrypoints without checking references first.
- Keep app visibility explicit; discovering a module must not automatically add a desktop icon.
- Keep validation in the deployment path. A failed validation must prevent publishing.
- Browser embeds depend on the destination site's frame and sign-in policies; Lumio cannot override those restrictions.
