import { ARTICLE_META, withBrand, clampDescription } from "@/lib/seo-meta";
import type { Metadata } from "next";
import { JOURNAL_ARTICLES } from "@/lib/journal";
import { localizeArticle } from "@/lib/journal.i18n";
import { dict, hreflangAlternates, SITE_URL } from "@/lib/i18n";
import JournalDetail, { getArticleBySlug } from "@/components/JournalDetail";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const raw = getArticleBySlug(params.slug);
  if (!raw) return {};
  const article = localizeArticle(raw, "it");
  const url = `${SITE_URL}/it/journal/${article.slug}`;
  const seo = ARTICLE_META[article.slug]?.["it"] ?? ARTICLE_META[article.slug]?.fr;
  const ogTitle = seo?.title ?? (article.metaTitle || article.title);
  const seoDescription = seo?.description ?? clampDescription(article.excerpt);
  return {
    title: withBrand(ogTitle),
    description: seoDescription,
    alternates: hreflangAlternates(`/journal/${article.slug}`, "it"),
    openGraph: {
      title: ogTitle,
      description: seoDescription,
      url,
      siteName: "Supra Studio",
      locale: "it_IT",
      type: "article",
      images: [
        {
          url: `${SITE_URL}${article.cover.replace(/\.webp$/, ".jpg")}`,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
  };
}

export default function JournalDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  return <JournalDetail slug={params.slug} lang="it" />;
}
