// Données structurées (schema.org / JSON-LD) des pages Journal et Projets.
// Les images de partage restent en JPG (compatibilité réseaux sociaux) : on repasse de .webp à .jpg.
import { SITE_URL, localizedHref, type Lang } from "@/lib/i18n";

const ORG = {
  "@type": "Organization",
  name: "Supra Studio",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/icons/logo-supra-studio-architecte-interieur-paysagiste.svg`,
};

const abs = (path: string) => `${SITE_URL}${path}`;
const shareImage = (src: string) => abs(src.replace(/\.webp$/, ".jpg"));
const LANG_TAG: Record<Lang, string> = { fr: "fr-FR", en: "en-GB", it: "it-IT" };

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function articleLd(opts: {
  lang: Lang;
  slug: string;
  title: string;
  description: string;
  date: string;
  cover: string;
  keywords?: string[];
  section?: string;
}) {
  const url = abs(localizedHref(`/journal/${opts.slug}`, opts.lang));
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: opts.title,
    description: opts.description,
    image: [shareImage(opts.cover)],
    datePublished: opts.date,
    dateModified: opts.date,
    inLanguage: LANG_TAG[opts.lang],
    ...(opts.section ? { articleSection: opts.section } : {}),
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(", ") } : {}),
    author: ORG,
    publisher: ORG,
  };
}

export function projectLd(opts: {
  lang: Lang;
  slug: string;
  name: string;
  description: string;
  images: string[];
  location?: string;
  keywords?: string[];
}) {
  const url = abs(localizedHref(`/projets/${opts.slug}`, opts.lang));
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    name: opts.name,
    description: opts.description,
    image: opts.images.slice(0, 6).map(shareImage),
    inLanguage: LANG_TAG[opts.lang],
    ...(opts.location ? { locationCreated: { "@type": "Place", name: opts.location } } : {}),
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(", ") } : {}),
    creator: ORG,
  };
}

export function jsonLdScript(data: unknown) {
  // « < » échappé pour qu'aucun contenu ne puisse fermer la balise <script>.
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
