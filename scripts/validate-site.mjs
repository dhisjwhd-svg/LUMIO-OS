import fs from 'node:fs';
import vm from 'node:vm';

const entrypoints = ['index.html', 'main.html', 'Assets/lumio-desktop.html'];
const contents = entrypoints.map((file) => fs.readFileSync(file, 'utf8'));
const [html] = contents;

for (const generated of ['generated/app-manifest.json', 'generated/asset-manifest.json']) {
  if (!fs.existsSync(generated)) fail('Missing generated registry: ' + generated + ' (run scripts/build-lumio.mjs first)');
}
if (fs.existsSync('generated/app-manifest.json')) {
  const registry = JSON.parse(fs.readFileSync('generated/app-manifest.json', 'utf8'));
  if (!Array.isArray(registry.apps)) fail('Generated app manifest has no apps array');
  for (const app of registry.apps) {
    if (!app.path || !fs.existsSync(app.path)) fail('App manifest points to missing module: ' + app.path);
  }
}
if (fs.existsSync('generated/asset-manifest.json')) {
  const registry = JSON.parse(fs.readFileSync('generated/asset-manifest.json', 'utf8'));
  if (!Array.isArray(registry.assets)) fail('Generated asset manifest has no assets array');
  for (const asset of registry.assets) {
    if (!asset.path || !fs.existsSync(asset.path)) fail('Asset manifest points to missing file: ' + asset.path);
  }
}

function fail(message) {
  console.error('Lumio validation failed:', message);
  process.exitCode = 1;
}

for (let i = 1; i < contents.length; i += 1) {
  if (contents[i] !== html) fail(entrypoints[i] + ' is out of sync with index.html');
}

const required = [
  'id="search"', 'id="apps"', 'id="viewer"', 'id="viewerHome"',
  'id="closeApp"', 'id="toolOverlay"', 'id="toolTitle"',
  'id="toolContent"', 'id="openActivity"', 'id="docArchiveTitle"',
  'class="grid nest-grid"', 'class="nest-image"',
  'async function loadAppDocument(url)', 'frame.srcdoc=source',
  "const latestAssetsRevision='main'",
  'LUMIO_LIVE_BOOTSTRAPPED',
  'raw.githubusercontent.com/dhisjwhd-svg/LUMIO-OS/main/index.html',
  "const repository=match[1],revision=match[2];",
  "activeProvider='raw'",
  'raw.githubusercontent.com/dhisjwhd-svg/',
  'source=source',
  'lumio-assets|LUMIO-OS',
  'Niche.html?v=20261218-ribbon-image-fix-4',
  'taps>=3', 'nicheGateForm', 'lumio-niche-remember'
];
for (const token of required) {
  if (!html.includes(token)) fail('Missing required Lumio feature: ' + token);
}


const readme = fs.readFileSync('README.md', 'utf8');
if (!readme.includes('https://dhisjwhd-svg.github.io/LUMIO-OS/?v=20261218-ribbon-image-fix-4')) fail('README live URL must use the current Lumio release cache version');

const viewerMarkupIndex = html.indexOf('<section class="viewer"');
const mainCloseIndex = html.indexOf('</main>');
if (mainCloseIndex < 0 || viewerMarkupIndex < 0 || viewerMarkupIndex < mainCloseIndex) fail('Lumio app viewer must live outside the animated width-constrained shell so fixed positioning uses the browser viewport');

const viewerCss = html.match(/\.viewer\{[^}]+\}/)?.[0] || '';
if (!viewerCss.includes('height:100dvh') || !viewerCss.includes('width:100vw') || !viewerCss.includes('max-width:none') || !viewerCss.includes('min-height:0') || !viewerCss.includes('overflow:hidden')) fail('Lumio app viewer must cover the full browser viewport without inheriting the shell width');
const frameCss = html.match(/\.viewer-frame\{[^}]+\}/)?.[0] || '';
if (!frameCss.includes('height:0') || !frameCss.includes('min-width:0') || !frameCss.includes('min-height:0') || !frameCss.includes('flex:1 1 0%')) fail('Lumio app iframe must use a constrained zero-basis flex layout');

const niche = fs.readFileSync('apps/Niche.html', 'utf8');
const ribbonPoster = 'assets/images/ribbon-hero.jpg';
if (!fs.existsSync(ribbonPoster) || fs.statSync(ribbonPoster).size < 10000) fail('Ribbon Hero poster asset is missing or incomplete');
if (!niche.includes('https://dhisjwhd-svg.github.io/LUMIO-OS/assets/images/ribbon-hero.jpg') || !niche.includes('fetchpriority="high"') || !niche.includes('dataset.fallback')) fail('Ribbon Hero poster must use the hosted image, eager loading, and a fallback source');
if (!/<title>Niches — Lumio<\/title>/.test(niche)) fail('Niche page title is missing');
if (!niche.includes('id="quickAccessSwitch"')) fail('Niche quick-access toggle is missing');
const heroStart = niche.indexOf('<section class="hero">');
const quickAccessAt = niche.indexOf('<div class="quick-access" id="quickAccess"');
const directoryAt = niche.indexOf('<section class="directory');
if (!(heroStart >= 0 && quickAccessAt > heroStart && quickAccessAt < directoryAt)) fail('Niche quick access must sit beneath the gate controls inside the hero');

if (!/font-weight:800/.test(niche) || !/\.line-sweep/.test(niche) || !/editorialDraw/.test(niche)) fail('Niche bold title or drawn animated lines are missing');
if (!niche.includes('hero-art') || !niche.includes('visual-caption')) fail('Niche opening screen must include its refreshed SVG hero artwork and caption');
for (const token of ['Enter', 'id="nicheDirectory"', 'editorialRise', 'heroExit', 'directoryEnter', 'lineGlide']) {
  if (!niche.includes(token)) fail('Niche page is missing its restored control or animation: ' + token);
}

for (const token of ["data-category=\"apps\"","data-category=\"devices\"","data-category=\"anime\"","data-category=\"movies\"","data-category=\"books\"","data-category=\"music\"","data-panel=\"movies\"","data-panel=\"apps\"","data-panel=\"devices\"","data-panel=\"anime\"","data-panel=\"books\"","data-panel=\"music\"","empty-collection","id=\"categoryDetail\""]) { if (!niche.includes(token)) fail('Niche category hub is missing: ' + token); }
if (!niche.includes('Synthetiq Player') || !niche.includes('Shionami')) fail('Niche Apps page must retain Synthetiq Player and Shionami detail pages');
if (/<div class="landing-index"/.test(niche) || />\s*06\s*<\/strong>/.test(niche)) fail('Niche landing must not show the collection counter');
if (!niche.includes('hero-art') || !niche.includes('visual-caption')) fail('Niche opening screen must include the refreshed SVG hero artwork');

if (!niche.includes('<section class="hero">') || !niche.includes('id="nicheDirectory"')) fail('Niche hero and category directory must both be present');
if ((niche.match(/class="category-card" data-category=/g) || []).length !== 6) fail('Niche Studio must preserve exactly six category cards');
if (!/grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/.test(niche) || !niche.includes('prefers-reduced-motion:reduce')) fail('Niche Studio responsive grid or reduced-motion support is missing');
if (niche.includes('data-launch=') || niche.includes('<a class="resource-card') || niche.includes('<button class="resource-card')) fail('Niche category sections must remain empty of app buttons and links');

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const seen = new Set();
for (const id of ids) {
  if (seen.has(id)) fail('Duplicate HTML id: ' + id);
  seen.add(id);
}

const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
for (let i = 0; i < scripts.length; i += 1) {
  try {
    new vm.Script(scripts[i][1], { filename: 'index.html:inline-script-' + (i + 1) });
  } catch (error) {
    fail('Inline JavaScript ' + (i + 1) + ' has a syntax error: ' + error.message);
  }
}

const appCards = [...html.matchAll(/<(?:button|a)\b[^>]*class=["'][^"']*\bapp\b[^"']*["'][^>]*>/gi)];
if (appCards.length < 6) fail('Expected at least six visible app cards; found ' + appCards.length);

const nestSection = html.match(/<section class="nest-section"[\s\S]*?<\/section>/);
if (!nestSection || !/<div class="grid nest-grid">[\s\S]*?<a class="app nest-app"/.test(nestSection[0])) {
  fail('Nest must render as a normal app card inside its own responsive grid');
}
if (!/\.nest-image\s*\{[^}]*object-fit:\s*contain/i.test(html)) {
  fail('Nest artwork must use contain sizing so the full icon remains visible');
}

const expectedAppPages = ['TFF.html', 'Netflix.html', 'Spotify.html', 'Steam.html',
  'Discord.html', 'Directory.html'];
for (const page of expectedAppPages) {
  const modulePrefix = 'data-module="https://cdn.jsdelivr.net/gh/dhisjwhd-svg/LUMIO-OS@';
  const moduleSuffix = '/apps/' + page + '?v=20261218-niche-pages-4"';
  if (!html.split(modulePrefix).some((part) => part.startsWith('main' + moduleSuffix))) {
    fail('App must launch from the versioned main-branch HTML module: ' + page);
  }
}

if (!/<meta name="viewport"/i.test(html) || !/<\/html>\s*$/i.test(html)) {
  fail('HTML document shell or responsive viewport metadata is missing');
}

if (process.exitCode) process.exit(process.exitCode);
console.log('Lumio validation passed: synchronized entrypoints, generated app and asset registries, live auto-update bootstrap, versioned app modules, Niche gate and pinned animation, app viewer, unique IDs, valid inline JavaScript, and Nest layout.');

const nicheSource = fs.readFileSync('apps/Niche.html', 'utf8');
for (const token of ['id="openSynthetiq"', 'id="synthetiqPage"', 'id="backToApps"', 'id="openShionami"', 'id="shionamiPage"', 'const enterAppPage=', 'const exitAppPage=']) {
  if (!nicheSource.includes(token)) fail('Niche app detail navigation is missing: ' + token);
}
