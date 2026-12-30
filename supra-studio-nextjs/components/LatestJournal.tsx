import { JOURNAL_ARTICLES } from "@/lib/journal";
import { localizeArticle } from "@/lib/journal.i18n";
import { getDict, localizedHref, type Lang } from "@/lib/i18n";
import { imgSize } from "@/lib/image-sizes";

function formatDate(iso: string, lang: Lang) {
  const localeMap: Record<Lang, string> = { fr: "fr-FR", en: "en-GB", it: "it-IT" };
  return new Date(iso).toLocaleDateString(localeMap[lang], { day: "numeric", month: "long", year: "numeric" });
}

// Typographie française : espace insécable avant « ? ! : ; » pour éviter un signe seul en début de ligne.
const fr = (s: string, lang: Lang) =>
  lang === "fr" ? s.replace(/\s+([?!:;»])/g, "\u00A0$1").replace(/«\s+/g, "«\u00A0") : s;

// Section de l'accueil : les trois articles les plus récents (par date, sans tenir compte de l'épinglage).
export default function LatestJournal({ lang = "fr", count = 3 }: { lang?: Lang; count?: number }) {
  const t = getDict(lang);
  const articles = [...JOURNAL_ARTICLES]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, count)
    .map((a) => localizeArticle(a, lang));
  const minutes = (rt?: string) => rt?.match(/\d+/)?.[0];

  return (
    <section className="latest">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="section-label">
              <span>{t.journalPage.label}</span>
            </div>
            <h2 className="section-title">{t.journalPage.latestTitle}</h2>
          </div>
          <a href={localizedHref("/journal", lang)} className="link-arrow">
            {t.journalPage.seeAll}
          </a>
        </div>

        <div className="jl-grid latest-grid">
          {articles.map((a) => {
            const m = minutes(a.readingTime);
            return (
              <a className="jl-card reveal" href={localizedHref(`/journal/${a.slug}`, lang)} key={a.slug}>
                <div className="jl-card-media">
                  <img {...imgSize(a.cover)} src={a.cover} alt={a.title} loading="lazy" />
                </div>
                <p className="jl-meta">
                  <span>{a.category}</span>
                </p>
                <h3 className="jl-card-title">{fr(a.title, lang)}</h3>
                <p className="jl-card-excerpt">{fr(a.excerpt, lang)}</p>
                <p className="jl-foot">
                  <time dateTime={a.date}>{formatDate(a.date, lang)}</time>
                  {m && <span>{m} {t.journalPage.minRead}</span>}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
