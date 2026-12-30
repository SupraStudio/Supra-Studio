import { heroResponsive } from "@/lib/responsive";
import { QUICK_ANSWERS, QUICK_LABEL } from "@/lib/quick-answers";
import { planClass } from "@/lib/plan";
import { notFound } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import Contact from "@/components/Contact";
import JournalToc from "@/components/JournalToc";
import ArticleProgress from "@/components/ArticleProgress";
import { getArticleBySlug, getSortedArticles } from "@/lib/journal";
import { localizeArticle } from "@/lib/journal.i18n";
import { PROJECTS } from "@/lib/projects";
import { localizeProject } from "@/lib/projects.i18n";
import { getDict, localizedHref, type Lang } from "@/lib/i18n";
import { articleLd, breadcrumbLd, jsonLdScript } from "@/lib/schema";
import { imgSize } from "@/lib/image-sizes";

export { getArticleBySlug };

function formatDate(iso: string, lang: Lang) {
  const localeMap: Record<Lang, string> = { fr: "fr-FR", en: "en-GB", it: "it-IT" };
  return new Date(iso).toLocaleDateString(localeMap[lang], {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Petit parseur pour **gras**, *italique* et [texte](url) à l'intérieur d'un paragraphe.
function renderRichText(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.filter(Boolean).map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    const italic = part.match(/^\*([^*]+)\*$/);
    if (italic) return <em key={i}>{italic[1]}</em>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const external = href.startsWith("http");
      return (
        <a
          key={i}
          href={href}
          className="journal-inline-link"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {label}
        </a>
      );
    }
    return part;
  });
}


// Typographie française : espace insécable avant « ? ! : ; » et dans les guillemets « ».
// Évite qu'un point d'interrogation ou un deux-points se retrouve seul en début de ligne.
function frTypo<T>(value: T, lang: Lang): T {
  if (lang !== "fr") return value;
  const fix = (v: unknown): unknown => {
    if (typeof v === "string") {
      return v.replace(/ ([?!:;»])/g, "\u00a0$1").replace(/(«) /g, "$1\u00a0");
    }
    if (Array.isArray(v)) return v.map(fix);
    if (v && typeof v === "object") {
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fix(x)]));
    }
    return v;
  };
  return fix(value) as T;
}

// --- Mise en page éditoriale ---------------------------------------------------------
// Le contenu des articles reste inchangé (paragraphes en texte simple) : la mise en forme
// est déduite de leur structure.
//  - dernière section dont tous les paragraphes commencent par une **question** → FAQ en accordéon ;
//  - paragraphe commençant par une **question** et contenant un lien → encadré d'invitation ;
//  - paragraphe entièrement en *italique* → note de bas d'article (mention légale).
const QA_RE = /^\*\*([^*]+)\*\*\s*([\s\S]*)$/;

function isFaqSection(paragraphs: string[]) {
  return paragraphs.length >= 3 && paragraphs.every((p) => QA_RE.test(p));
}

function ArticleParagraph({ text }: { text: string }) {
  if (/^\*[^*]+\*$/.test(text)) {
    return <p className="ja-note">{renderRichText(text)}</p>;
  }
  if (QA_RE.test(text) && /\]\(/.test(text)) {
    return (
      <aside className="ja-callout">
        <p>{renderRichText(text)}</p>
      </aside>
    );
  }
  return <p>{renderRichText(text)}</p>;
}

function ArticleFaq({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="ja-faq">
      {paragraphs.map((para, i) => {
        const m = para.match(QA_RE);
        if (!m) return null;
        return (
          <details className="ja-faq-item" key={i}>
            <summary>
              <span>{m[1]}</span>
              <i className="ja-faq-plus" aria-hidden="true" />
            </summary>
            <div className="ja-faq-a">
              <p>{renderRichText(m[2])}</p>
            </div>
          </details>
        );
      })}
    </div>
  );
}

// Certains anciens articles numérotent leurs titres à la main (« 1. … ») : la numérotation est désormais automatique.
const cleanHeading = (h: string) => h.replace(/^\d+\.\s*/, "");

function ArticleImage({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className={`ja-fig${planClass(src)}`}>
      <img {...imgSize(src)} src={src} alt={alt} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function JournalDetail({ slug, lang }: { slug: string; lang: Lang }) {
  const raw = getArticleBySlug(slug);
  if (!raw) notFound();
  const article = frTypo(localizeArticle(raw, lang), lang);
  const t = getDict(lang);
  // La durée est stockée sous la forme « 8 min » : on n'en garde que le nombre.
  const readingMinutes = article.readingTime?.match(/\d+/)?.[0];

  const others = getSortedArticles()
    .filter((a) => a.slug !== article.slug)
    .map((a) => localizeArticle(a, lang));

  const relatedProjects = (article.relatedProjects || [])
    .map((slug) => PROJECTS.find((p) => p.slug === slug && !p.wip))
    .filter((p): p is (typeof PROJECTS)[number] => Boolean(p))
    .map((p) => localizeProject(p, lang));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript([
          articleLd({
            lang,
            slug: article.slug,
            title: article.title,
            description: article.excerpt,
            date: article.date,
            cover: article.cover,
            keywords: article.keywords,
            section: article.category,
          }),
          breadcrumbLd([
            { name: lang === "fr" ? "Accueil" : "Home", path: localizedHref("/", lang) },
            { name: t.nav.journal, path: localizedHref("/journal", lang) },
            { name: article.title, path: localizedHref(`/journal/${article.slug}`, lang) },
          ]),
        ])}
      />
      <ScrollReveal />
      <ArticleProgress />
      <Header lang={lang} />
      <main>
        <section className="hero journal-hero">
          <div className="hero-media">
            <img {...imgSize(article.heroImage || article.cover)}
              src={article.heroImage || article.cover}
              {...heroResponsive(article.heroImage || article.cover)}
              alt={article.title}
              fetchPriority="high"
            />
          </div>
          <div className="hero-content">
            <p className="hero-eyebrow">{article.category}</p>
            <h1 className="hero-title journal-hero-title">{article.title}</h1>
            <p className="hero-sub">
              {t.journalPage.publishedOn} {formatDate(article.date, lang)}
              {readingMinutes && <> · {readingMinutes} {t.journalPage.minRead}</>}
            </p>
          </div>
        </section>

        <section className="ja">
          <div className="wrap">
            <div className="ja-layout">
              <aside className="ja-rail">
                <a href={localizedHref("/journal", lang)} className="link-arrow">
                  {t.journalPage.backToJournal}
                </a>
                {article.sections && article.sections.length >= 3 && (
                  <JournalToc
                    label={t.journalPage.toc}
                    items={article.sections.map((s, i) => ({ id: `section-${i + 1}`, label: cleanHeading(s.heading) }))}
                  />
                )}
              </aside>

              <article className="ja-main">
                {article.intro && <p className="ja-lead">{renderRichText(article.intro)}</p>}

                {QUICK_ANSWERS[article.slug]?.[lang] && (
                  <aside className="ja-brief" aria-label={QUICK_LABEL[lang]}>
                    <p className="ja-brief-label">{QUICK_LABEL[lang]}</p>
                    <p className="ja-brief-text">{renderRichText(QUICK_ANSWERS[article.slug][lang] as string)}</p>
                  </aside>
                )}

                {article.sections ? (
                  article.sections.map((section, i) => (
                    <section className="ja-section reveal" id={`section-${i + 1}`} key={i}>
                      <span className="ja-num">{String(i + 1).padStart(2, "0")}</span>
                      <h2>{cleanHeading(section.heading)}</h2>
                      {i === article.sections!.length - 1 && isFaqSection(section.paragraphs) ? (
                        <ArticleFaq paragraphs={section.paragraphs} />
                      ) : (
                        <>
                          {section.paragraphs.map((para, j) => (
                            <Fragment key={j}>
                              <ArticleParagraph text={para} />
                              {section.image && section.image.afterParagraph === j && (
                                <ArticleImage
                                  src={section.image.src}
                                  alt={section.image.caption || section.heading}
                                  caption={section.image.caption}
                                />
                              )}
                            </Fragment>
                          ))}
                          {section.image && section.image.afterParagraph === undefined && (
                            <ArticleImage
                              src={section.image.src}
                              alt={section.image.caption || section.heading}
                              caption={section.image.caption}
                            />
                          )}
                        </>
                      )}
                    </section>
                  ))
                ) : (
                  article.content && (
                    <div className="ja-section reveal">
                      {article.content.map((para, i) => (
                        <ArticleParagraph text={para} key={i} />
                      ))}
                    </div>
                  )
                )}

                {article.keywords && (
                  <div className="project-keywords ja-tags reveal">
                    {article.keywords.map((k, i) => (
                      <span key={i}>{k}</span>
                    ))}
                  </div>
                )}
              </article>
            </div>
          </div>
        </section>

        {relatedProjects.length > 0 && (
          <section className="project-others">
            <div className="wrap">
              <div className="section-label reveal">
                <span>{t.journalPage.relatedProjects}</span>
              </div>
              <div className="projects-stack reveal">
                {relatedProjects.map((p) => (
                  <a
                    className="project-teaser"
                    href={localizedHref(`/projets/${p.slug}`, lang)}
                    key={p.slug}
                  >
                    <img {...imgSize(p.img)} src={p.img} alt={`${p.name} — ${p.cat}`} loading="lazy" />
                    <div className="overlay" />
                    <div className="info">
                      <p className="cat">{p.cat}</p>
                      <p className="name">{p.name}</p>
                      <p className="location">{p.location}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {others.length > 0 && (
          <section className="project-others">
            <div className="wrap">
              <div className="section-label reveal">
                <span>{t.journalPage.discoverAlso}</span>
              </div>
              <div className="journal-grid journal-grid-compact reveal">
                {others.slice(0, 2).map((a) => (
                  <a
                    className="journal-card"
                    href={localizedHref(`/journal/${a.slug}`, lang)}
                    key={a.slug}
                  >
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
            </div>
          </section>
        )}

        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
