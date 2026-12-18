# Baugutachter-Verzeichnis (DACH) – lokaler Astro-Prototyp

**Lokaler Prototyp. Nicht veröffentlicht.** Alle Profile sind Musterprofile (Beispieldaten – Prototyp, keine echte Person/Kanzlei). Kostenangaben sind unverbindliche Orientierungswerte.

## Lokal starten

```bash
cd /workspace/baugutachter-verzeichnis
npm install        # nur beim ersten Mal nötig
npm run dev        # Entwicklungsserver (Standard http://localhost:4321)
# oder: gebaute Version ansehen
npm run build
npm run preview    # liefert dist/ aus, z. B. http://localhost:4321
```

## Prüfen

```bash
npm run build        # astro build + dist/sitemap.xml
npm run check:links  # interne Links in dist/ prüfen
npm run check:muster # Muster-Kennzeichnung, eindeutige Titles/Descriptions, JSON-LD
```

## Struktur

- `src/data/` – staedte.json (5), anlaesse.json (5), gutachter.json (15 Musterprofile), qualifikationen.json (3)
- `src/content/ratgeber/` – 8 Ratgeber (Markdown, Content Collection)
- `src/pages/` – Startseite, stadt/, anlass/, gutachter/, kosten-rechner, ratgeber/, Info- und Rechtsseiten (Entwurf)
- `src/components/`, `src/layouts/`, `src/styles/global.css`
- `scripts/` – Prüfskripte
- `preview-shots/` – Desktop-Screenshots (1280×800)

`site` ist auf `https://example.invalid` gesetzt; `robots.txt` verbietet Indexierung, alle Seiten haben `noindex`.
