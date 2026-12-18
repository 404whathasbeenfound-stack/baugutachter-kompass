// Prüft alle internen Links (href/src, die mit "/" beginnen) in dist/**/*.html
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
  });
}
const files = walk(dist);
const idsCache = new Map();
function idsOf(file) {
  if (!idsCache.has(file)) {
    const html = readFileSync(file, 'utf8');
    idsCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsCache.get(file);
}
function resolve(pathname) {
  const clean = decodeURIComponent(pathname);
  const candidates = [join(dist, clean), join(dist, clean, 'index.html'), join(dist, clean + '.html')];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile());
}

let checked = 0, anchorChecked = 0;
const broken = [];
const external = new Set();
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const url = m[1];
    if (/^(https?:)?\/\//.test(url)) { external.add(url); continue; }
    if (!url.startsWith('/')) { if (url.startsWith('#')) { const id = url.slice(1); if (id && !idsOf(file).has(id)) broken.push({ file: relative(dist, file), url, reason: 'Anker fehlt' }); } continue; }
    checked++;
    const [pathAndQuery, hash] = url.split('#');
    const pathname = pathAndQuery.split('?')[0] || '/';
    const target = resolve(pathname);
    if (!target) { broken.push({ file: relative(dist, file), url, reason: 'Ziel fehlt' }); continue; }
    if (hash && target.endsWith('.html')) { anchorChecked++; if (!idsOf(target).has(decodeURIComponent(hash))) broken.push({ file: relative(dist, file), url, reason: 'Anker fehlt' }); }
  }
}
console.log(`HTML-Dateien: ${files.length}`);
console.log(`Interne Links geprüft: ${checked} (davon mit Anker: ${anchorChecked})`);
console.log(`Kaputte interne Links: ${broken.length}`);
for (const b of broken) console.log('  ✗', b.file, '→', b.url, '(' + b.reason + ')');
console.log(`Externe Link-Ziele (einmalig): ${external.size}`);
for (const e of [...external].sort()) console.log('  ', e);
process.exit(broken.length ? 1 : 0);
