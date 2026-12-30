import { PROJECTS } from "@/lib/projects";
import { JOURNAL_ARTICLES } from "@/lib/journal";
import { SITE_URL, LOCALE_PREFIX, LOCALES } from "@/lib/i18n";

// Plan du site : dates de mise à jour réelles, images des projets et des articles, alternatives de langue.
// Écrit comme une route (et non avec sitemap.ts) car Next 14 ne sait pas déclarer les images dans le sitemap.
export const dynamic = "force-static";

// Dernière modification de CONTENU des pages (pas la date de build). À mettre à jour quand une page change vraiment.
const PAGE_DATES: Record<string, string> = {
  "/studio": "2026-12-30",
  "/services": "2026-12-30",
  "/faq": "2026-12-30",
  "/contact": "2026-12-24",
  "/mentions-legales": "2026-12-24",
  "/politique-confidentialite": "2026-12-24",
};
const PROJECTS_DATE = "2026-12-30";

const newestArticle = JOURNAL_ARTICLES.map((a) => a.date).sort().at(-1) ?? PROJECTS_DATE;
const maxDate = (...d: string[]) => d.sort().at(-1) as string;

type Item = { path: string; lastmod: string; priority: number; freq: string; images: string[] };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const abs = (p: string) => `${SITE_URL}${p}`;
const urlFor = (path: string, lang: (typeof LOCALES)[number]) => {
  const prefix = LOCALE_PREFIX[lang];
  return path === "/" ? `${SITE_URL}${prefix || ""}` : `${SITE_URL}${prefix}${path}`;
};

function items(): Item[] {
  const list: Item[] = [
    { path: "/", lastmod: maxDate(newestArticle, PROJECTS_DATE), priority: 1, freq: "weekly", images: [] },
    { path: "/projets", lastmod: PROJECTS_DATE, priority: 0.6, freq: "monthly", images: [] },
    { path: "/journal", lastmod: maxDate(newestArticle, PROJECTS_DATE), priority: 0.6, freq: "weekly", images: [] },
    ...Object.entries(PAGE_DATES).map(([path, lastmod]) => ({ path, lastmod, priority: 0.6, freq: "monthly", images: [] as string[] })),
  ];
  for (const p of PROJECTS.filter((x) => !x.wip)) {
    const imgs = [p.img, ...(p.images ?? []), ...(p.gallery ?? []), ...(p.plans ?? []).map((x) => x.src)];
    list.push({ path: `/projets/${p.slug}`, lastmod: PROJECTS_DATE, priority: 0.8, freq: "monthly", images: [...new Set(imgs)] });
  }
  for (const a of JOURNAL_ARTICLES) {
    const imgs = [a.cover, ...(a.sections ?? []).flatMap((s) => (s.image ? [s.image.src] : []))];
    list.push({ path: `/journal/${a.slug}`, lastmod: a.date, priority: 0.8, freq: "monthly", images: [...new Set(imgs)] });
  }
  return list;
}

export function GET() {
  const xml: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];
  for (const it of items()) {
    const alts = [
      ...LOCALES.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(urlFor(it.path, l))}"/>`),
      `<xhtml:link rel="alternate" hreflang="x-default" href="${esc(urlFor(it.path, "fr"))}"/>`,
    ].join("");
    const imgs = it.images.map((src) => `<image:image><image:loc>${esc(abs(src))}</image:loc></image:image>`).join("");
    for (const lang of LOCALES) {
      xml.push(
        `<url><loc>${esc(urlFor(it.path, lang))}</loc><lastmod>${it.lastmod}</lastmod><changefreq>${it.freq}</changefreq><priority>${it.priority}</priority>${alts}${imgs}</url>`
      );
    }
  }
  xml.push("</urlset>");
  return new Response(xml.join("\n"), {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}
