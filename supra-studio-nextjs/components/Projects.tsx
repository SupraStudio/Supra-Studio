import { PROJECTS } from "@/lib/projects";
import { localizeProject } from "@/lib/projects.i18n";
import { getDict, localizedHref, type Lang } from "@/lib/i18n";
import { imgSize } from "@/lib/image-sizes";

export default function Projects({ full = false, lang = "fr" }: { full?: boolean; lang?: Lang }) {
  const t = getDict(lang);
  const projects = PROJECTS.map((p) => localizeProject(p, lang));

  if (!full) {
    // Homepage teaser — previous style: single full-bleed image with
    // category/name/location overlaid directly on the photo.
    return (
      <section className="projects" id="projets">
        <div className="wrap">
          <div className="section-head reveal">
            <div>
              <div className="section-label">
                <span>{t.projectsPage.label}</span>
              </div>
              <h2 className="section-title">{t.projectsPage.title}</h2>
            </div>
            <a href={localizedHref("/projets", lang)} className="link-arrow">
              {t.seeAllProjects}
            </a>
          </div>

          <div className="projects-stack reveal">
            {projects.map((p, i) => (
              <a
                className={`project-teaser${p.wip ? " is-wip" : ""}`}
                href={p.wip ? undefined : localizedHref(`/projets/${p.slug}`, lang)}
                key={i}
              >
                <img {...imgSize(p.img)} src={p.img} alt={`${p.name} — ${p.cat}`} loading="lazy" />
                <div className="overlay" />
                {p.wip && <span className="wip-badge">{t.workInProgress}</span>}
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
    );
  }

  // Page Projets — présentation éditoriale : image large + texte numéroté, en alternance gauche/droite.
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <section className="pj" id="projets">
      <div className="wrap">
        {projects.map((p, i) => (
          <a
            className={`pj-item reveal${p.wip ? " is-wip" : ""}`}
            href={p.wip ? undefined : localizedHref(`/projets/${p.slug}`, lang)}
            key={i}
          >
            <div className="pj-media">
              <img {...imgSize(p.img)} src={p.img} alt={`${p.name} — ${p.cat}`} loading={i === 0 ? "eager" : "lazy"} />
              {p.wip && <span className="wip-badge">{t.workInProgress}</span>}
            </div>
            <div className="pj-text">
              <p className="pj-index">
                <span>{pad(i + 1)}</span>
                <i aria-hidden="true" />
                <span>{pad(projects.length)}</span>
              </p>
              <p className="pj-cat">{p.cat}</p>
              <h2 className="pj-name">{p.name}</h2>
              <p className="pj-loc">{p.location}</p>
              {(p.type || p.surface || p.annee) && (
                <dl className="pj-meta">
                  {p.type && (
                    <div>
                      <dt>{t.projectsPage.typeLabel}</dt>
                      <dd>{p.type}</dd>
                    </div>
                  )}
                  {p.surface && (
                    <div>
                      <dt>{t.projectsPage.surfaceLabel}</dt>
                      <dd>{p.surface}</dd>
                    </div>
                  )}
                  {p.annee && (
                    <div>
                      <dt>{t.projectsPage.yearLabel}</dt>
                      <dd>{p.annee}</dd>
                    </div>
                  )}
                </dl>
              )}
              {!p.wip && <span className="pj-more">{t.projectsPage.discover} <b aria-hidden="true">→</b></span>}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
