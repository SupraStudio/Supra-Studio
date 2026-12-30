import type { Metadata } from "next";
import PageSchema from "@/components/PageSchema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import StudioHero from "@/components/StudioHero";
import Vision from "@/components/Vision";
import Studio from "@/components/Studio";
import SplitTwo from "@/components/SplitTwo";
import Reviews from "@/components/Reviews";
import RelatedLinks from "@/components/RelatedLinks";
import Contact from "@/components/Contact";
import { dict, hreflangAlternates, getDict } from "@/lib/i18n";

export const metadata: Metadata = { ...dict.fr.meta.studio, alternates: hreflangAlternates("/studio", "fr") };

export default function StudioPage() {
  const t = getDict("fr");
  return (
    <>
      <ScrollReveal />
      <PageSchema lang="fr" page="studio" />
      <Header lang="fr" />
      <main>
        <StudioHero lang="fr" />
        <Vision lang="fr" />
        <Studio full lang="fr" />
        <SplitTwo lang="fr" />
        <Reviews lang="fr" ids={["louis-guiter", "gui-hun"]} variant="compact" title={t.reviews.studioTitle} />
        <RelatedLinks lang="fr" page="studio" />
        <Contact lang="fr" />
      </main>
      <Footer lang="fr" />
    </>
  );
}
