import staedteData from '../data/staedte.json';
import anlaesseData from '../data/anlaesse.json';
import gutachterData from '../data/gutachter.json';
import qualifikationenData from '../data/qualifikationen.json';

export interface Stadt {
  slug: string; name: string; bundesland: string; plz: string; plzHinweis: string;
  kurz: string; intro: string; bestand: { titel: string; text: string }[]; ratgeber: string[];
}
export interface Faq { q: string; a: string }
export interface Anlass {
  slug: string; name: string; kurz: string; icon: string; teaser: string; umfang: string;
  leistungen: string[]; checkliste: string[]; fragen: string[]; ratgeber: string[]; faq: Faq[];
}
export interface Qualifikation { key: string; label: string; kurz: string; badge: string; beschreibung: string; pruefung: string; geeignet: string }
export interface Gutachter {
  slug: string; name: string; stadt: string; stadtteil: string; qualifikation: string; sachgebiet: string;
  bestellungsart: string; bestellungsbehoerde: string; region: string; anlaesse: string[]; schwerpunkte: string[];
  beschreibung: string; leistungen: string[];
  kontakt: { telefon: string; email: string; website: string; adresse: string };
  verifizierung: { status: string; hinweis: string; stand: string };
  muster: boolean;
}

export const staedte = staedteData as Stadt[];
export const anlaesse = anlaesseData as Anlass[];
export const gutachter = gutachterData as Gutachter[];
export const qualifikationen = qualifikationenData as Qualifikation[];

export const SITE_NAME = 'Baugutachter-Verzeichnis';
export const MUSTER_LABEL = 'Musterprofil (Beispieldaten – Prototyp, keine echte Person/Kanzlei)';

export const stadtBySlug = (slug: string) => staedte.find((s) => s.slug === slug);
export const anlassBySlug = (slug: string) => anlaesse.find((a) => a.slug === slug);
export const qualifikationByKey = (key: string) => qualifikationen.find((q) => q.key === key);
export const gutachterByStadt = (slug: string) => gutachter.filter((g) => g.stadt === slug);
export const gutachterByAnlass = (slug: string) => gutachter.filter((g) => g.anlaesse.includes(slug));

export const stadtUrl = (slug: string) => `/stadt/${slug}/`;
export const anlassUrl = (slug: string) => `/anlass/${slug}/`;
export const profilUrl = (slug: string) => `/gutachter/${slug}/`;
export const ratgeberUrl = (slug: string) => `/ratgeber/${slug}/`;

export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function breadcrumbLd(items: { name: string; url: string }[], site: URL | undefined) {
  const base = site ?? new URL('https://example.invalid');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: new URL(it.url, base).href,
    })),
  };
}

export function faqLd(faq: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}
