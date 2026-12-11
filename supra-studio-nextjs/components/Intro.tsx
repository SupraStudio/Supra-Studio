import { getDict, type Lang } from "@/lib/i18n";

export default function Intro({ lang = "fr" }: { lang?: Lang }) {
  const t = getDict(lang);
  // Typographie française : espaces insécables autour des guillemets (« … ») pour ne pas isoler un guillemet en fin de ligne.
  const quote = lang === "fr" ? t.home.introQuote.replace(/«\s+/g, "«\u00A0").replace(/\s+»/g, "\u00A0»") : t.home.introQuote;
  return (
    <section className="intro">
      <div className="wrap intro-grid reveal">
        <p className="intro-quote">{quote}</p>
        <div className="intro-text">
          <p>{t.home.introText}</p>
        </div>
      </div>
    </section>
  );
}
