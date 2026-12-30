import type { Metadata } from "next";
import { PROJECT_META, withBrand } from "@/lib/seo-meta";
import { PROJECTS } from "@/lib/projects";
import { dict, hreflangAlternates } from "@/lib/i18n";
import ProjectDetail, { getProjectBySlug } from "@/components/ProjectDetail";

export function generateStaticParams() {
  return PROJECTS.filter((p) => !p.wip).map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  const seo = PROJECT_META[project.slug]?.["en"];
  return {
    title: seo ? withBrand(seo.title) : `${project.name} — Supra Studio`,
    description: seo?.description ?? `${project.cat} — ${project.name}, ${project.location}. ${dict.en.meta.projectSuffix}`,
    alternates: hreflangAlternates(`/projets/${project.slug}`, "en"),
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  return <ProjectDetail slug={params.slug} lang="en" />;
}
