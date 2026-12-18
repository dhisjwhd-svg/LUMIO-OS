# Lumio OS repository architecture

## Runtime flow

1. GitHub Pages serves the root `index.html`.
2. The desktop opens app modules from `apps/` using their existing versioned URLs.
3. Shared desktop enhancements are maintained in `Assets/lumio-enhancements.css`, `Assets/lumio-enhancements.js`, and `Assets/lumio-pc.css`.
4. The build script creates manifests and synchronizes the two compatibility copies.
5. The validator checks required desktop/Niche features, app module paths, generated manifests, unique IDs, and inline JavaScript syntax.
6. GitHub Actions uploads and deploys the site only after the checks pass.

## File ownership

| Area | Owns |
| --- | --- |
| Desktop shell | `index.html` |
| App experiences | `apps/*.html` |
| Shared desktop enhancements | `Assets/*.css`, `Assets/*.js` |
| Build tooling | `scripts/*.mjs` |
| Generated indexes | `generated/*.json` |
| Deployment | `.github/workflows/pages.yml` |

## Why the duplicate HTML files remain

`main.html` and `Assets/lumio-desktop.html` are generated from `index.html`. Existing deployment and external references may still request those paths. They are retained for compatibility, not treated as separate sources.

## Change checklist

- Edit the canonical source, not a generated copy.
- Preserve current app paths and public URLs.
- Run the build and validator.
- Review the generated manifest diff.
- Confirm the GitHub Pages workflow succeeds before sharing the live URL.
