// Kopiert die von @astrojs/sitemap erzeugte Sitemap zusätzlich nach dist/sitemap.xml
import { copyFileSync, existsSync } from 'node:fs';
const src = new URL('../dist/sitemap-0.xml', import.meta.url);
const dst = new URL('../dist/sitemap.xml', import.meta.url);
if (!existsSync(src)) { console.error('dist/sitemap-0.xml fehlt'); process.exit(1); }
copyFileSync(src, dst);
console.log('[sitemap] dist/sitemap.xml erstellt (Basis: https://example.invalid)');
