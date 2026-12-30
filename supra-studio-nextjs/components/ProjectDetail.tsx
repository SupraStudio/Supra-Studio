import { heroResponsive } from "@/lib/responsive";
import { planClass } from "@/lib/plan";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import Contact from "@/components/Contact";
import { PROJECTS } from "@/lib/projects";
import { localizeProject } from "@/lib/projects.i18n";
import { getDict, localizedHref, type Lang } from "@/lib/i18n";
import { imgAlt } from "@/lib/alt";
import { getArticleBySlug } from "@/lib/journal";
import { localizeArticle } from "@/lib/journal.i18n";
import { projectLd, breadcrumbLd, jsonLdScript } from "@/lib/schema";
import { imgSize } from "@/lib/image-sizes";

// Titre « Thème : sous-titre » → libellé discret + titre principal
function splitHeading(h: string): { kicker?: string; title: string } {
  const i = h.indexOf(" : ");
  return i > 0 ? { kicker: h.slice(0, i), title: h.slice(i + 3) } : { title: h };
}

// Bloc d'images : une image pleine largeur, ou paires côte à côte (la première en pleine largeur si le nombre est impair)
function ImageChunk({ srcs, altOf }: { srcs: string[]; altOf: (src: string) => string }) {
  if (srcs.length === 0) return null;
  const wide = srcs.length % 2 === 1 ? [srcs[0]] : [];
  const pairs = srcs.slice(wide.length);
  return (
    <div className="pd-media">
      {wide.map((s) => (
        <figure className={`pd-fig reveal${planClass(s)}`} key={s}>
          <img {...imgSize(s)} src={s} alt={altOf(s)} loading="lazy" />
        </figure>
      ))}
      {pairs.length > 0 && (
        <div className="pd-pair">
          {pairs.map((s) => (
            <figure className={`pd-fig reveal${planClass(s)}`} key={s}>
              <img {...imgSize(s)} src={s} alt={altOf(s)} loading="lazy" />
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug && !p.wip);
}

export default function ProjectDetail({ slug, lang }: { slug: string; lang: Lang }) {
  const raw = getProjectBySlug(slug);
  if (!raw) notFound();
  const project = localizeProject(raw, lang);
  const t = getDict(lang);

  const readMore: Record<Lang, { label: string; cta: string }> = {
    fr: { label: "À lire aussi", cta: "Un projet similaire ? Découvrez nos services" },
    en: { label: "Related reading", cta: "Planning a similar project? Discover our services" },
    it: { label: "Da leggere anche", cta: "Un progetto simile? Scopri i nostri servizi" },
  };
  const relatedArticles = (project.relatedArticles || [])
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .map((a) => localizeArticle(a, lang));

  // Projets « à découvrir aussi » : les suivants dans la liste, en boucle. Chaque projet reçoit ainsi des liens.
  const published = PROJECTS.filter((p) => !p.wip);
  const at = published.findIndex((p) => p.slug === project.slug);
  const others = published
    .map((_, i) => published[(at + 1 + i) % published.length])
    .filter((p) => p.slug !== project.slug)
    .map((p) => localizeProject(p, lang));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript([
          projectLd({
            lang,
            slug: project.slug,
            name: project.name,
            description: (project.description && project.description[0]) || `${project.cat} — ${project.location}`,
            images: project.images,
            location: project.location,
            keywords: project.keywords,
          }),
          breadcrumbLd([
            { name: lang === "fr" ? "Accueil" : "Home", path: localizedHref("/", lang) },
            { name: t.nav.projects, path: localizedHref("/projets", lang) },
            { name: project.name, path: localizedHref(`/projets/${project.slug}`, lang) },
          ]),
        ])}
      />
      <ScrollReveal />
      <Header lang={lang} />
      <main>
        <section className="hero project-hero">
          <div className="hero-media">
            <img {...imgSize(project.images[0])}
              src={project.images[0]}
              {...heroResponsive(project.images[0])}
              alt={imgAlt(project.images[0], `${project.name} — ${project.location}`, lang)}
              fetchPriority="high"
            />
          </div>
          <div className="hero-content">
            <p className="hero-eyebrow">{project.cat}</p>
            <h1 className="hero-title project-hero-title">{project.name}</h1>
            <p className="hero-sub">{project.location}</p>
          </div>
        </section>

        <section className="project-body">
          <div className="wrap">
            <a href={localizedHref("/projets", lang)} className="link-arrow pd-back reveal">
              {t.backToProjects}
            </a>

            {project.longSections ? (
              <div className="pd">
                {(() => {
                  const sections = project.longSections!;
                  const media = Array.from(new Set([project.img, ...(project.gallery || [])]));
                  const rest = media.slice(1);
                  const base = Math.floor(rest.length / sections.length);
                  const extra = rest.length % sections.length;
                  let cursor = 0;
                  const chunks = sections.map((_, i) => {
                    const n = base + (i < extra ? 1 : 0);
                    const c = rest.slice(cursor, cursor + n);
                    cursor += n;
                    return c;
                  });
                  const lead = project.description?.[0] ?? project.programme;
                  const facts: { label: string; value?: string }[] = [
                    { label: t.projectsPage.typeLabel, value: project.type },
                    { label: t.projectsPage.surfaceLabel, value: project.surface },
                    { label: t.projectsPage.yearLabel, value: project.annee },
                    { label: t.projectsPage.locationLabel, value: project.location },
                  ];
                  return (
                    <>
                      <dl className="pd-facts reveal">
                        {facts.filter((f) => f.value).map((f) => (
                          <div key={f.label}>
                            <dt>{f.label}</dt>
                            <dd>{f.value}</dd>
                          </div>
                        ))}
                      </dl>

                      {lead && <p className="pd-lead reveal">{lead}</p>}

                      <figure className={`pd-fig pd-fig-first reveal${planClass(media[0])}`}>
                        <img {...imgSize(media[0])} src={media[0]} alt={imgAlt(media[0], `${project.name} — ${project.location}`, lang)} loading="eager" />
                      </figure>

                      {sections.map((section, i) => {
                        const h = splitHeading(section.heading);
                        return (
                          <div key={i}>
                            <section className="pd-chapter reveal">
                              <div className="pd-chapter-head">
                                <span className="pd-num">{String(i + 1).padStart(2, "0")}</span>
                                {/* Le h2 conserve le titre complet « Thème : sous-titre » (référencement) ; seul l'affichage distingue le thème. */}
                                <h2>
                                  {h.kicker && (
                                    <span className="pd-kicker">
                                      {h.kicker}
                                      <span className="visually-hidden"> : </span>
                                    </span>
                                  )}
                                  <span className="pd-h2-main">{h.title}</span>
                                </h2>
                              </div>
                              <div className="pd-chapter-body">
                                {section.paragraphs.map((para, j) => (
                                  <p key={j}>{para}</p>
                                ))}
                              </div>
                            </section>
                            <ImageChunk srcs={chunks[i]} altOf={(src) => imgAlt(src, `${project.name} — ${h.kicker ?? h.title}`, lang)} />
                          </div>
                        );
                      })}

                      {project.plans && project.plans.length > 0 && (
                        <div className="pd-plans reveal">
                          <div className="section-label">
                            <span>{t.plansLabel}</span>
                          </div>
                          <div className="pd-plans-grid">
                            {project.plans.map((plan, i) => (
                              <figure key={i}>
                                <div className="pd-plan-img">
                                  <img {...imgSize(plan.src)} src={plan.src} alt={`${project.name} — ${plan.caption}`} loading="lazy" />
                                </div>
                                <figcaption>{plan.caption}</figcaption>
                              </figure>
                            ))}
                          </div>
                        </div>
                      )}

                      {(project.locationImage || project.identityTable) && (
                        <div className={`pd-id reveal${project.locationImage && project.identityTable ? "" : " is-single"}`}>
                          {project.locationImage && (
                            <figure className="pd-fig">
                              <img {...imgSize(project.locationImage)} src={project.locationImage} alt={project.location} loading="lazy" />
                            </figure>
                          )}
                          {project.identityTable && (
                            <div className="pd-id-card">
                              <h2>{t.identityCard}</h2>
                              <dl>
                                {project.identityTable.map((row, i) => (
                                  <div key={i}>
                                    <dt>{row.label}</dt>
                                    <dd>{row.value}</dd>
                                  </div>
                                ))}
                              </dl>
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
            ) : (
              <>
                {project.description && (
                  <div className="project-text reveal">
                    {project.description.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                )}

                {project.images.length > 1 && (
                  <div className="project-gallery reveal">
                    {project.images.slice(1).map((img, i) => (
                      <div className="project-gallery-item" key={i}>
                        <img {...imgSize(img)} src={img} alt={imgAlt(img, `${project.name} — ${project.location} (${i + 2})`, lang)} loading="lazy" />
                      </div>
                    ))}
                  </div>
                )}

                {project.gallery && (
                  <div className="project-gallery reveal">
                    {project.gallery.map((img, i) => (
                      <div className="project-gallery-item" key={i}>
                        <img {...imgSize(img)} src={img} alt={imgAlt(img, project.name, lang)} loading="lazy" />
                      </div>
                    ))}
                  </div>
                )}

                {project.plans && (
                  <div className="project-plans reveal">
                    <div className="section-label">
                      <span>{t.plansLabel}</span>
                    </div>
                    <div className="project-plans-grid">
                      {project.plans.map((plan, i) => (
                        <figure key={i}>
                          <img {...imgSize(plan.src)} src={plan.src} alt={plan.caption} loading="lazy" />
                          <figcaption>{plan.caption}</figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                )}

                {project.locationImage && (
                  <div className="project-location reveal">
                    <img {...imgSize(project.locationImage)}
                      src={project.locationImage}
                      alt={project.location}
                      loading="lazy"
                    />
                  </div>
                )}

                {project.identityTable && (
                  <div className="project-identity reveal">
                    <div className="section-label">
                      <span>{t.identityCard}</span>
                    </div>
                    <dl>
                      {project.identityTable.map((row, i) => (
                        <div className="project-identity-row" key={i}>
                          <dt>{row.label}</dt>
                          <dd>{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </>
            )}

            {project.keywords && (
              <div className="project-keywords ja-tags reveal">
                {project.keywords.map((k, i) => (
                  <span key={i}>{k}</span>
                ))}
              </div>
            )}
          </div>
        </section>

        {relatedArticles.length > 0 && (
          <section className="pd-more">
            <div className="wrap">
              <div className="section-label reveal">
                <span>{readMore[lang].label}</span>
              </div>
              <div className="journal-grid journal-grid-compact reveal">
                {relatedArticles.slice(0, 2).map((a) => (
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
              <p className="reveal" style={{ marginTop: "2rem" }}>
                <a href={localizedHref("/services", lang)} className="link-arrow">
                  {readMore[lang].cta}
                </a>
              </p>
            </div>
          </section>
        )}

        {others.length > 0 && (
          <section className="pd-more">
            <div className="wrap">
              <div className="section-label reveal">
                <span>{t.discoverAlso}</span>
              </div>
              <div className="pd-more-grid">
                {others.slice(0, 2).map((p) => (
                  <a className="pd-more-card reveal" href={localizedHref(`/projets/${p.slug}`, lang)} key={p.slug}>
                    <div className="pd-more-media">
                      <img {...imgSize(p.img)} src={p.img} alt={`${p.name} — ${p.cat}`} loading="lazy" />
                    </div>
                    <p className="pd-more-cat">{p.cat}</p>
                    <h3 className="pd-more-name">{p.name}</h3>
                    <p className="pd-more-loc">{p.location}</p>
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
