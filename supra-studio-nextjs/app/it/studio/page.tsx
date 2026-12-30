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

export const metadata: Metadata = { ...dict.it.meta.studio, alternates: hreflangAlternates("/studio", "it") };

export default function StudioPage() {
  const t = getDict("it");
  return (
    <>
      <ScrollReveal />
      <PageSchema lang="it" page="studio" />
      <Header lang="it" />
      <main>
        <StudioHero lang="it" />
        <Vision lang="it" />
        <Studio full lang="it" />
        <SplitTwo lang="it" />
        <Reviews lang="it" ids={["louis-guiter", "gui-hun"]} variant="compact" title={t.reviews.studioTitle} />
        <RelatedLinks lang="it" page="studio" />
        <Contact lang="it" />
      </main>
      <Footer lang="it" />
    </>
  );
}
