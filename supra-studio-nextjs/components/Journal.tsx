import { getSortedArticles } from "@/lib/journal";
import { localizeArticle } from "@/lib/journal.i18n";
import { getDict, localizedHref, type Lang } from "@/lib/i18n";
import { imgSize } from "@/lib/image-sizes";

function formatDate(iso: string, lang: Lang) {
  const localeMap: Record<Lang, string> = { fr: "fr-FR", en: "en-GB", it: "it-IT" };
  return new Date(iso).toLocaleDateString(localeMap[lang], {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Typographie française : espace insécable avant « ? ! : ; » pour éviter un signe seul en début de ligne.
const fr = (s: string, lang: Lang) =>
  lang === "fr" ? s.replace(/\s+([?!:;»])/g, "\u00A0$1").replace(/«\s+/g, "«\u00A0") : s;

export default function Journal({ lang = "fr" }: { lang?: Lang }) {
  const t = getDict(lang);
  const articles = getSortedArticles().map((a) => localizeArticle(a, lang));
  const [featured, ...rest] = articles;
  // La durée est stockée sous la forme « 8 min » : on n'en garde que le nombre.
  const minutes = (rt?: string) => rt?.match(/\d+/)?.[0];

  if (!featured) {
    return (
      <section className="jl">
        <div className="wrap">
          <p className="journal-empty reveal">{t.journalPage.empty}</p>
        </div>
      </section>
    );
  }

  const fMin = minutes(featured.readingTime);

  return (
    <section className="jl">
      <div className="wrap">
        <a className="jl-featured reveal" href={localizedHref(`/journal/${featured.slug}`, lang)}>
          <div className="jl-featured-media">
            <img {...imgSize(featured.cover)} src={featured.cover} alt={featured.title} loading="eager" />
          </div>
          <div className="jl-featured-text">
            <p className="jl-kicker">{t.journalPage.featured}</p>
            <p className="jl-meta">
              <span>{featured.category}</span>
              <i aria-hidden="true" />
              <time dateTime={featured.date}>{formatDate(featured.date, lang)}</time>
            </p>
            <h2 className="jl-featured-title">{fr(featured.title, lang)}</h2>
            <p className="jl-featured-excerpt">{fr(featured.excerpt, lang)}</p>
            <p className="jl-foot">
              {fMin && <span>{fMin} {t.journalPage.minRead}</span>}
              <span className="jl-more">{t.journalPage.readMore}</span>
            </p>
          </div>
        </a>

        {rest.length > 0 && (
          <>
            <div className="section-label jl-label reveal">
              <span>{t.journalPage.allArticles} · {articles.length}</span>
            </div>
            <div className="jl-grid">
              {rest.map((a) => {
                const m = minutes(a.readingTime);
                return (
                  <a className="jl-card reveal" href={localizedHref(`/journal/${a.slug}`, lang)} key={a.slug}>
                    <div className="jl-card-media">
                      <img {...imgSize(a.cover)} src={a.cover} alt={a.title} loading="lazy" />
                    </div>
                    <p className="jl-meta">
                      <span>{a.category}</span>
                    </p>
                    <h2 className="jl-card-title">{fr(a.title, lang)}</h2>
                    <p className="jl-card-excerpt">{fr(a.excerpt, lang)}</p>
                    <p className="jl-foot">
                      <time dateTime={a.date}>{formatDate(a.date, lang)}</time>
                      {m && <span>{m} {t.journalPage.minRead}</span>}
                    </p>
                  </a>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
