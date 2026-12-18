// Prüft Kennzeichnung der Musterprofile, eindeutige Titles/Descriptions, JSON-LD, lang, Label von Musterdaten
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
const dist = new URL('../dist/', import.meta.url).pathname;
function walk(dir) { return readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; }); }
const files = walk(dist);
const titles = new Map(), descs = new Map();
const problems = [];
const LABEL = 'Musterprofil (Beispieldaten – Prototyp, keine echte Person/Kanzlei)';
let profilePages = 0, ldPages = 0, profileCards = 0, unlabeledCards = 0;
for (const f of files) {
  const rel = relative(dist, f);
  const html = readFileSync(f, 'utf8');
  if (!/<html lang="de">/.test(html)) problems.push(rel + ': lang="de" fehlt');
  const t = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const d = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!t) problems.push(rel + ': title fehlt'); else { if (titles.has(t)) problems.push(rel + ': doppelter title wie ' + titles.get(t)); titles.set(t, rel); }
  if (!d) problems.push(rel + ': description fehlt'); else { if (descs.has(d)) problems.push(rel + ': doppelte description wie ' + descs.get(d)); descs.set(d, rel); }
  if (!/<h1[\s>]/.test(html)) problems.push(rel + ': h1 fehlt');
  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (lds.length) ldPages++;
  for (const ld of lds) { try { JSON.parse(ld[1]); } catch { problems.push(rel + ': JSON-LD ungültig'); } }
  if (rel.startsWith('gutachter/')) {
    profilePages++;
    if (!html.includes(LABEL)) problems.push(rel + ': Muster-Kennzeichnung fehlt');
    if (!/disabled[^>]*>Anfrage senden \(Demo – deaktiviert\)/.test(html)) problems.push(rel + ': deaktivierter CTA fehlt');
  }
  for (const card of html.matchAll(/<article class="card profile-card"[\s\S]*?<\/article>/g)) {
    profileCards++;
    if (!card[0].includes('Musterprofil (Beispieldaten)')) unlabeledCards++;
  }
  // Keine externen Ressourcen (CSS/JS/Fonts von CDNs)
  for (const m of html.matchAll(/<(?:link|script)(?![^>]*rel="canonical")[^>]+(?:href|src)="(https?:[^"]+)"/g)) problems.push(rel + ': externe Ressource ' + m[1]);
}
if (unlabeledCards) problems.push(unlabeledCards + ' Profilkarten ohne Muster-Kennzeichnung');
console.log(`HTML-Dateien: ${files.length}; eindeutige Titles: ${titles.size}; eindeutige Descriptions: ${descs.size}`);
console.log(`Profilseiten: ${profilePages}; Profilkarten gesamt: ${profileCards}; Seiten mit JSON-LD: ${ldPages}`);
console.log(`Probleme: ${problems.length}`);
problems.forEach((p) => console.log('  ✗', p));
process.exit(problems.length ? 1 : 0);
