# LUMIO-OS

A browser-based app hub and desktop-style launcher built with HTML, CSS, JavaScript, and SVG.

**Live site:** https://dhisjwhd-svg.github.io/LUMIO-OS/

## Current home screen

The GitHub Pages site is served from `index.html`. It includes:

- A responsive Lumio home screen with a floating featured-app display.
- Searchable app cards for Netflix, Spotify, Steam, Synthetiq Player, Discord, and Directory.
- A The Forged Flowers page inside the Lumio app viewer.
- A Synthetiq Player companion page with official mobile-store links and module-import instructions (the native player itself runs on mobile, not inside the browser desktop).
- A Nest document shortcut that opens the saved Google Docs archive.
- TikTok and Instagram profile links.
- Recently opened app shortcut and a live clock/date card.
- Settings for light/dark appearance, accent color, reduced motion, dashboard clock, and compact cards.
- An App Store panel for adding up to 30 custom HTTPS web-app links to the local browser library.
- Activity tracking for Lumio app launches, session duration, and library actions, with JSON export/import and clear-history controls.

## How it works

Lumio runs in the browser; it does not replace the computer's operating system. Preferences, custom app links, recent-app state, and activity history are stored locally in the browser. They are not synced to a server by this page.

App modules and artwork are hosted separately in the [lumio-assets repository](https://github.com/dhisjwhd-svg/lumio-assets). Some external sites may refuse to load inside an embedded frame or may require their own sign-in and permissions.

## Project files

- `index.html` — canonical GitHub Pages entry point.
- `main.html` — kept in sync with the live entry point for direct links.
- `Assets/lumio-desktop.html` — kept in sync with the live entry point.
- `.github/workflows/pages.yml` — validates and publishes the repository to GitHub Pages using current official Actions releases.

## Updating Lumio

Edit `index.html` for home-screen changes. When updating the launcher, keep `main.html` and `Assets/lumio-desktop.html` synchronized so direct links do not serve an older interface. App modules and image assets belong in the [lumio-assets repository](https://github.com/dhisjwhd-svg/lumio-assets).


## Source-of-truth note

The deployed home page is self-contained in `index.html`; `main.html` and `Assets/lumio-desktop.html` are synchronized copies. The older `Assets/lumio-enhancements.css`, `Assets/lumio-enhancements.js`, and `Assets/lumio-pc.css` files are legacy experiments and are intentionally not loaded by the current page because their selectors target a different desktop layout. Do not add them as stylesheets or scripts unless they are first ported and tested against the current markup.
