# LUMIO OS

**A browser-based desktop environment and modular app hub.**

Lumio brings a desktop-style interface, standalone app experiences, and a collection of connected tools together in one web project. It is built with HTML, CSS, JavaScript, and SVG, with GitHub Pages providing the public deployment.

<p align="center">
  <a href="https://dhisjwhd-svg.github.io/LUMIO-OS/?v=20261218-niche-home-screen-9"><strong>Launch Lumio OS ↗</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/dhisjwhd-svg/LUMIO-OS/issues">Report an issue</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/dhisjwhd-svg/LUMIO-OS/tree/main/apps">Explore the apps</a>
</p>

<p align="center">
  <img alt="HTML" src="https://img.shields.io/badge/HTML5- E34F26?logo=html5&logoColor=white" />
  <img alt="CSS" src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript- F7DF1E?logo=javascript&logoColor=111111" />
  <img alt="SVG" src="https://img.shields.io/badge/Graphics-SVG-FFB13B?logo=svg&logoColor=111111" />
  <a href="https://github.com/dhisjwhd-svg/LUMIO-OS/actions/workflows/pages.yml"><img alt="Build and deploy" src="https://github.com/dhisjwhd-svg/LUMIO-OS/actions/workflows/pages.yml/badge.svg" /></a>
  <a href="https://github.com/dhisjwhd-svg/LUMIO-OS/blob/main/LICENSE"><img alt="License" src="https://img.shields.io/badge/License-Not%20specified-lightgrey" /></a>
</p>

---

## What is Lumio?

Lumio is an independent web-based desktop project. It is designed to feel like a focused digital environment rather than a conventional collection of unrelated webpages.

The project combines:

- A central desktop and launcher experience.
- A set of individual app pages that can be opened from the Lumio interface.
- Niche, a dedicated discovery experience with separate category views.
- Shared interface enhancements and responsive styling.
- A small build system that keeps the published entrypoints and project registries synchronized.

Lumio runs in a modern web browser. It is not a replacement for Windows, macOS, ChromeOS, or another installed operating system. Some app experiences rely on third-party websites or services and therefore follow those services' own availability, login, and embedding rules.

## Explore Lumio

**[Open the live experience](https://dhisjwhd-svg.github.io/LUMIO-OS/?v=20261218-niche-home-screen-9)**

The repository is the source for the deployed project. The live site may be ahead of, or briefly behind, a local copy while a deployment is running.

## App directory

The `apps/` directory contains the standalone HTML experiences used by Lumio. Each page has its own interface and behavior.

| App | What it contains | Source |
| --- | --- | --- |
| **Niche** | A discovery hub with six distinct sections: Apps, Devices, Anime, Movies & Shows, Manga & Books, and Music & Artists. | [Niche.html](apps/Niche.html) |
| **Netflix** | A streaming-library-style interface with title browsing and module-import functionality. | [Netflix.html](apps/Netflix.html) |
| **Spotify** | A music-library-style experience. | [Spotify.html](apps/Spotify.html) |
| **Steam** | A game-library-style interface with featured content. | [Steam.html](apps/Steam.html) |
| **Discord** | A Discord-oriented interface with a one-time connection setup flow. | [Discord.html](apps/Discord.html) |
| **Directory Terminal** | A directory and logbook interface for verified entries. | [Directory.html](apps/Directory.html) |
| **The Forged Flowers** | A dedicated community/profile page. | [TFF.html](apps/TFF.html) |

App pages are separate modules; their presence in the repository does not automatically mean they appear as desktop shortcuts. The launcher and app navigation determine what is visible and how each module is opened.

## Project structure

The repository is organized by responsibility. Existing public paths are intentionally retained because the launcher and external references may depend on them.

```text
LUMIO-OS/
├── .github/
│   └── workflows/
│       └── pages.yml             # Build, validate, and deploy workflow
│
├── Assets/
│   ├── lumio-enhancements.css    # Shared interface styling
│   ├── lumio-enhancements.js     # Shared interface behavior
│   ├── lumio-pc.css              # Desktop-specific styling
│   └── lumio-desktop.html        # Generated compatibility copy
│
├── apps/
│   ├── Directory.html
│   ├── Discord.html
│   ├── Netflix.html
│   ├── Niche.html
│   ├── Spotify.html
│   ├── Steam.html
│   └── TFF.html
│
├── docs/
│   ├── CONTRIBUTING.md           # Contribution workflow
│   └── REPOSITORY-ARCHITECTURE.md
│
├── generated/
│   ├── app-manifest.json         # Generated app registry
│   └── asset-manifest.json       # Generated static asset registry
│
├── scripts/
│   ├── build-lumio.mjs           # Synchronize and index project files
│   └── validate-site.mjs         # Pre-deployment checks
│
├── index.html                   # Canonical desktop source
├── main.html                    # Generated compatibility copy
├── README.md
└── .gitignore
```

### Where things belong

| Location | Responsibility |
| --- | --- |
| `index.html` | Canonical source for the main Lumio desktop and launcher. |
| `apps/` | Standalone app experiences and Niche. |
| `Assets/` | Shared desktop CSS, JavaScript, and the generated compatibility page. |
| `generated/` | Build-generated JSON registries. |
| `scripts/` | Build and validation automation. |
| `docs/` | Project architecture and contributor documentation. |
| `.github/workflows/` | Automated checks and GitHub Pages deployment. |

## How the project is built

Lumio intentionally uses a lightweight web stack:

| Technology | Role |
| --- | --- |
| HTML | Page structure and app modules |
| CSS | Layout, responsive behavior, and visual styling |
| JavaScript | Navigation, interface behavior, and app interactions |
| SVG | Scalable interface graphics and visual elements |
| Node.js | Build scripts and repository validation |
| GitHub Actions | Automated build and deployment |
| GitHub Pages | Public hosting |

The build uses Node.js built-in modules. There is currently no package installation step or frontend framework requirement.

## Source-of-truth rules

A few files have similar names, but they do not have equal ownership.

- **Edit `index.html` for desktop changes.** It is the canonical desktop source.
- **Do not independently edit `main.html` or `Assets/lumio-desktop.html`.** The build script synchronizes these compatibility copies from `index.html`.
- **Do not hand-edit files in `generated/`.** They are rebuilt from the repository contents.
- **Edit the relevant page under `apps/` for app-specific changes.**
- **Keep existing filenames and paths stable** unless every launcher, import, and deployment reference has been checked and updated.

This avoids the different copies of Lumio drifting out of sync.

## Run Lumio locally

You can work with the project directly from a local clone.

### 1. Clone the repository

```bash
git clone https://github.com/dhisjwhd-svg/LUMIO-OS.git
cd LUMIO-OS
```

### 2. Open the project

Open `index.html` in a modern browser, or serve the repository through a local static web server.

Some browser features behave differently when a page is opened through `file://`. A local web server is the better choice when testing fetch requests, module loading, or browser security behavior.

### 3. Run the build and validation scripts

Install a current Node.js release if it is not already available, then run:

```bash
node scripts/build-lumio.mjs
node scripts/validate-site.mjs
```

The first command synchronizes generated entrypoints and rebuilds the app and asset manifests. The second checks required project structure and features before deployment.

## Add an app module

App modules are discovered recursively under `apps/`. Adding a page to the repository registers it in the generated app manifest; it does not automatically create a desktop shortcut.

1. Create a standalone HTML page inside `apps/`.
2. Give the file a descriptive, stable name.
3. Add optional metadata in a sibling `.lumio.json` file, or a folder-level `lumio.app.json`.
4. Ensure the app ID is unique.
5. Add or update a launcher entry only if the app should be visible in the desktop interface.
6. Run the build and validation commands.
7. Commit and push the change.

### Optional app metadata

Example `my-app.lumio.json`:

```json
{
  "id": "my-app",
  "name": "My App",
  "category": "utility",
  "icon": "assets/icons/my-app.svg",
  "description": "A short description of the app.",
  "launchable": true,
  "desktop": false
}
```

| Field | Purpose |
| --- | --- |
| `id` | Unique identifier used in the app registry. |
| `name` | Human-readable app name. |
| `category` | App grouping or type. |
| `icon` | Optional icon path. |
| `description` | Optional short description. |
| `launchable` | Whether the module is marked as launchable. |
| `desktop` | Whether the module is marked for desktop visibility. |

The metadata is descriptive build information. The actual launcher integration still needs to be implemented in the desktop interface.

## Add or update shared assets

Keep shared resources in predictable locations and preserve existing paths that are already referenced by the app.

Suggested conventions for new files:

```text
assets/
├── images/
├── icons/
└── fonts/
```

- Prefer SVG for scalable icons and interface artwork.
- Use descriptive filenames.
- Keep shared desktop styling and behavior in the existing `Assets/` resources.
- Use relative paths when practical.
- Only add fonts that you have permission to distribute.
- Check references before renaming or deleting existing assets.

## Automated deployment

The workflow in [`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs when changes are pushed to `main`, or when manually started from the Actions tab.

The pipeline:

1. Checks out the repository.
2. Sets up Node.js.
3. Runs the Lumio build script.
4. Synchronizes the generated compatibility entrypoints and registries.
5. Commits generated changes when needed.
6. Runs the site validator.
7. Uploads the Pages artifact.
8. Deploys the site to GitHub Pages.

A deployment is only considered successful when the workflow completes and the Pages deployment reports success. A commit by itself does not mean the live website has updated.

**[View workflow runs](https://github.com/dhisjwhd-svg/LUMIO-OS/actions)**

## Validation

The validation script checks important project invariants, including:

- Generated app and asset manifests exist and contain valid paths.
- The desktop compatibility copies match `index.html`.
- Required desktop and app-viewer elements remain present.
- Required Niche sections and navigation features are retained.
- HTML IDs are unique in the desktop source.
- Inline JavaScript parses successfully.
- Required app module references remain available.

If a validation check fails, fix the source issue before publishing. Do not bypass the check just to get a deployment through.

## Development guidelines

To keep Lumio stable as it grows:

- Make focused changes instead of rewriting unrelated parts of the desktop.
- Preserve app-specific pages and their navigation.
- Check both standalone app pages and their embedded/launcher behavior.
- Test responsive layouts at more than one viewport size.
- Keep controls functional and avoid adding interface clutter.
- Respect browser security restrictions and third-party service policies.
- Update documentation when the project structure or build behavior changes.
- Verify the actual deployed version after every release.

For more detail, see the [repository architecture](docs/REPOSITORY-ARCHITECTURE.md) and [contribution guide](docs/CONTRIBUTING.md).

## Known browser limitations

Lumio runs inside the browser's security model. It cannot force third-party websites to allow iframe embedding, bypass sign-in requirements, or override provider restrictions. Features that depend on external services may change when those services change their own websites or policies.

Local file behavior can also differ from behavior on a hosted origin. For accurate testing, use a local static server and verify the deployed site separately.

## Contributing

Suggestions, bug reports, and focused improvements are welcome.

- [Open an issue](https://github.com/dhisjwhd-svg/LUMIO-OS/issues)
- [Browse the source](https://github.com/dhisjwhd-svg/LUMIO-OS)
- [Read the contribution guide](docs/CONTRIBUTING.md)

When reporting a bug, include the page or app affected, the browser and device, steps to reproduce the issue, and what you expected to happen. Avoid posting passwords, private account information, or other sensitive data.

## Project status

Lumio is an actively developed personal project. Features, app modules, and the interface may change as development continues. The GitHub repository is the canonical place to review the source and track changes.

---

<p align="center">
  <strong>LUMIO OS</strong><br />
  A desktop-style web environment, built one module at a time.
</p>
