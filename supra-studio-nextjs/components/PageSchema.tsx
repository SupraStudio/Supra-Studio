import { getDict, localizedHref, type Lang } from "@/lib/i18n";
import { PROJECTS } from "@/lib/projects";
import { localizeProject } from "@/lib/projects.i18n";
import { getSortedArticles } from "@/lib/journal";
import { localizeArticle } from "@/lib/journal.i18n";
import {
  breadcrumbLd,
  jsonLdScript,
  pageLd,
  servicesLd,
  webSiteLd,
  type MainPage,
} from "@/lib/schema";

// Données structurées (JSON-LD) des pages principales : fil d'Ariane + type de page adapté.
const PATH: Record<Exclude<MainPage, "home">, string> = {
  studio: "/studio",
  services: "/services",
  projects: "/projets",
  journal: "/journal",
  faq: "/faq",
  contact: "/contact",
};
const HOME_LABEL: Record<Lang, string> = { fr: "Accueil", en: "Home", it: "Home" };

export default function PageSchema({ lang, page }: { lang: Lang; page: MainPage }) {
  const t = getDict(lang);
  const meta = t.meta[page];
  const blocks: object[] = [];

  if (page === "home") {
    blocks.push(webSiteLd(lang, meta.description));
  } else {
    const path = PATH[page];
    const name =
      page === "faq" ? "FAQ" : t.nav[page === "projects" ? "projects" : (page as "studio" | "services" | "journal" | "contact")];
    blocks.push(
      breadcrumbLd([
        { name: HOME_LABEL[lang], path: localizedHref("/", lang) },
        { name, path: localizedHref(path, lang) },
      ])
    );
    if (page === "studio") blocks.push(pageLd({ type: "AboutPage", lang, path, name: meta.title, description: meta.description }));
    if (page === "contact") blocks.push(pageLd({ type: "ContactPage", lang, path, name: meta.title, description: meta.description }));
    if (page === "services")
      blocks.push(
        servicesLd({
          lang,
          description: meta.description,
          services: t.servicesPage.steps.map((s) => ({ name: s.title, description: s.body })),
        })
      );
    if (page === "projects")
      blocks.push(
        pageLd({
          type: "CollectionPage",
          lang,
          path,
          name: meta.title,
          description: meta.description,
          items: PROJECTS.filter((p) => !p.wip).map((p) => localizeProject(p, lang)).map((p) => ({ name: p.name, path: localizedHref(`/projets/${p.slug}`, lang) })),
        })
      );
    if (page === "journal")
      blocks.push(
        pageLd({
          type: "CollectionPage",
          lang,
          path,
          name: meta.title,
          description: meta.description,
          items: getSortedArticles()
            .map((a) => localizeArticle(a, lang))
            .map((a) => ({ name: a.title, path: localizedHref(`/journal/${a.slug}`, lang) })),
        })
      );
  }

  return (
    <>
      {blocks.map((b, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(b)} />
      ))}
    </>
  );
}
