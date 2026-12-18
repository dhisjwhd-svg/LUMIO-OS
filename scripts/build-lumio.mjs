import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const sourceFile = path.join(root, 'index.html');
const generated = path.join(root, 'generated');
const ignoredDirectories = new Set(['.git', 'node_modules', 'dist', 'build']);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      if (entry.name.startsWith('.') || ignoredDirectories.has(entry.name)) return [];
      const full = path.join(dir, entry.name);
      if (entry.isSymbolicLink()) return [];
      return entry.isDirectory() ? walk(full) : entry.isFile() ? [full] : [];
    });
}

const relative = (file) => path.relative(root, file).split(path.sep).join('/');
const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

if (!fs.existsSync(sourceFile)) throw new Error('index.html is missing; refusing to build.');
const html = fs.readFileSync(sourceFile, 'utf8');
if (!/<html[\s>]/i.test(html) || !/<\/html>\s*$/i.test(html)) {
  throw new Error('index.html is incomplete; refusing to sync copies.');
}

// index.html is canonical. These copies are required by existing hosting/CDN links.
for (const target of ['main.html', 'Assets/lumio-desktop.html']) {
  const destination = path.join(root, target);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  if (!fs.existsSync(destination) || fs.readFileSync(destination, 'utf8') !== html) {
    fs.writeFileSync(destination, html);
    console.log('Synced ' + target);
  }
}

function metadataFor(file) {
  const folder = path.join(path.dirname(file), 'lumio.app.json');
  const sidecar = file.replace(/\.html?$/i, '.lumio.json');
  const metadataPath = fs.existsSync(folder) ? folder : fs.existsSync(sidecar) ? sidecar : null;
  if (!metadataPath) return { data: {}, path: null };
  const data = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Invalid metadata: ' + relative(metadataPath));
  }
  return { data, path: relative(metadataPath) };
}

// App pages are discovered recursively; visibility on the desktop remains opt-in.
const appFiles = walk(path.join(root, 'apps')).filter((file) => /\.html?$/i.test(file));
const apps = appFiles.map((file) => {
  const rel = relative(file);
  const meta = metadataFor(file);
  const base = path.basename(file, path.extname(file));
  const id = String(meta.data.id || slug(rel.replace(/^apps\//, '').replace(/\.html?$/i, '')));
  return {
    id,
    name: String(meta.data.name || base.replace(/[-_]+/g, ' ')),
    path: rel,
    launchable: meta.data.launchable !== false,
    desktop: meta.data.desktop === true,
    category: String(meta.data.category || 'app'),
    icon: typeof meta.data.icon === 'string' ? meta.data.icon : null,
    description: typeof meta.data.description === 'string' ? meta.data.description : null,
    metadata: meta.path
  };
}).sort((a, b) => a.name.localeCompare(b.name) || a.path.localeCompare(b.path));

const ids = new Set();
for (const app of apps) {
  if (!app.id || ids.has(app.id)) throw new Error('Missing or duplicate app ID: ' + app.id + ' (' + app.path + ')');
  ids.add(app.id);
}

// The generated desktop HTML is a deployment copy, not a static asset.
const assetFiles = ['assets', 'Assets'].flatMap((folder) => walk(path.join(root, folder)))
  .filter((file) => !/\.html?$/i.test(file));
const assets = assetFiles.map((file) => ({
  path: relative(file),
  type: path.extname(file).slice(1).toLowerCase() || 'file',
  bytes: fs.statSync(file).size
})).sort((a, b) => a.path.localeCompare(b.path));

fs.mkdirSync(generated, { recursive: true });
const stamp = {
  generatedAt: new Date().toISOString(),
  revision: process.env.GITHUB_SHA || 'local',
  sourceOfTruth: 'index.html'
};
fs.writeFileSync(
  path.join(generated, 'app-manifest.json'),
  JSON.stringify({ ...stamp, count: apps.length, apps }, null, 2) + '\n'
);
fs.writeFileSync(
  path.join(generated, 'asset-manifest.json'),
  JSON.stringify({ ...stamp, count: assets.length, assets }, null, 2) + '\n'
);
console.log('Lumio build complete: ' + apps.length + ' app pages discovered, ' + assets.length + ' static assets indexed.');
