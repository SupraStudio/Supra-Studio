import { getArticleBySlug } from "@/lib/journal";
import { localizeArticle } from "@/lib/journal.i18n";
import { imgSize } from "@/lib/image-sizes";
import { localizedHref, type Lang } from "@/lib/i18n";

// Bloc « Pour aller plus loin » : cartes d'articles + liens vers Services / Projets.
// Sert au maillage interne des pages Services, Studio et FAQ.
type Page = "services" | "studio" | "faq";

const ARTICLES: Record<Page, string[]> = {
  services: [
    "cout-renovation-appartement-paris-budget-complet",
    "honoraires-architecte-interieur-paris",
    "etapes-renovation-appartement-paris-par-ou-commencer",
    "architecte-avant-achat-appartement-paris-faisabilite",
  ],
  studio: [
    "pourquoi-choisir-supra-studio-architecte-interieur-paysagiste-paris",
    "choisir-architecte-interieur-paris",
  ],
  faq: [
    "honoraires-architecte-interieur-paris",
    "cout-renovation-appartement-paris-budget-complet",
    "etapes-renovation-appartement-paris-par-ou-commencer",
    "declaration-prealable-travaux-paris",
  ],
};

const TEXT: Record<Lang, { label: string; services: string; projects: string; journal: string; faq: string; studio: string }> = {
  fr: { label: "Pour aller plus loin", services: "Découvrir nos services", projects: "Voir nos réalisations", journal: "Tous les articles du Journal", faq: "Questions fréquentes", studio: "Découvrir le studio" },
  en: { label: "Going further", services: "Discover our services", projects: "See our projects", journal: "All Journal articles", faq: "Frequently asked questions", studio: "Discover the studio" },
  it: { label: "Per approfondire", services: "Scopri i nostri servizi", projects: "Vedi i nostri progetti", journal: "Tutti gli articoli del Journal", faq: "Domande frequenti", studio: "Scopri lo studio" },
};

export default function RelatedLinks({ lang, page }: { lang: Lang; page: Page }) {
  const t = TEXT[lang];
  const articles = ARTICLES[page]
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .map((a) => localizeArticle(a, lang));

  return (
    <section className="pd-more">
      <div className="wrap">
        <div className="section-label reveal">
          <span>{t.label}</span>
        </div>
        <div className="journal-grid journal-grid-compact reveal">
          {articles.map((a) => (
            <a className="journal-card" href={localizedHref(`/journal/${a.slug}`, lang)} key={a.slug}>
              <div className="journal-card-media">
                <img {...imgSize(a.cover)} src={a.cover} alt={a.title} loading="lazy" />
              </div>
              <div className="journal-card-body">
                <p className="journal-meta">
                  <span className="journal-category">{a.category}</span>
                </p>
                <h3 className="journal-card-title">{a.title}</h3>
              </div>
            </a>
          ))}
        </div>
        <p className="reveal" style={{ marginTop: "2rem", display: "flex", flexWrap: "wrap", gap: "1.5rem 2.5rem" }}>
          {page !== "services" && (
            <a href={localizedHref("/services", lang)} className="link-arrow">{t.services}</a>
          )}
          <a href={localizedHref("/projets", lang)} className="link-arrow">{t.projects}</a>
          <a href={localizedHref("/journal", lang)} className="link-arrow">{t.journal}</a>
          {page !== "faq" && (
            <a href={localizedHref("/faq", lang)} className="link-arrow">{t.faq}</a>
          )}
          {page === "services" && (
            <a href={localizedHref("/studio", lang)} className="link-arrow">{t.studio}</a>
          )}
        </p>
      </div>
    </section>
  );
}
