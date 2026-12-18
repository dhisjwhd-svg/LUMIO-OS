import fs from 'node:fs';
import vm from 'node:vm';

const entrypoints = ['index.html', 'main.html', 'Assets/lumio-desktop.html'];
const contents = entrypoints.map((file) => fs.readFileSync(file, 'utf8'));
const [html] = contents;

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
  'data-name="synthetiq-player"', 'data-title="Synthetiq Player"',
  'apps/Synthetiq-Player.html'
];
for (const token of required) {
  if (!html.includes(token)) fail('Missing required home-screen element: ' + token);
}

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

const expectedAppPages = [
  'TFF.html', 'Netflix.html', 'Spotify.html', 'Steam.html',
  'Synthetiq-Player.html', 'Discord.html', 'Directory.html'
];
for (const page of expectedAppPages) {
  if (!html.includes('https://dhisjwhd-svg.github.io/LUMIO-OS/apps/' + page + '?v=pages-apps-1')) {
    fail('App must launch as a hosted HTML page: ' + page);
  }
}
if (!html.includes("const latestAssetsRevision='8590e75a9eda275493751fb199b9830cf2d1c1cc'")) {
  fail('The pinned assets revision is required for custom app CDN fallback');
}
if (!html.includes("raw.githubusercontent.com/'+assetsOwner+'/'+assetsRepo+'/'+revision+'/")) {
  fail('GitHub Raw fallback must remain available for custom app modules');
}

if (!/<meta name="viewport"/i.test(html) || !/<\/html>\s*$/i.test(html)) {
  fail('HTML document shell or responsive viewport metadata is missing');
}

if (process.exitCode) process.exit(process.exitCode);
console.log('Lumio validation passed: synchronized entrypoints, required UI, six app cards, unique IDs, valid inline JavaScript, and Nest layout.');
