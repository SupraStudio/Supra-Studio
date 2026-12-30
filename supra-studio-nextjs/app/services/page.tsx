import type { Metadata } from "next";
import PageSchema from "@/components/PageSchema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import Services from "@/components/Services";
import InterventionAreas from "@/components/InterventionAreas";
import MethodTimeline from "@/components/MethodTimeline";
import Reviews from "@/components/Reviews";
import RelatedLinks from "@/components/RelatedLinks";
import Contact from "@/components/Contact";
import { dict, hreflangAlternates, getDict } from "@/lib/i18n";

export const metadata: Metadata = { ...dict.fr.meta.services, alternates: hreflangAlternates("/services", "fr") };

export default function ServicesPage() {
  const t = getDict("fr");
  return (
    <>
      <ScrollReveal />
      <PageSchema lang="fr" page="services" />
      <Header hasHero={false} lang="fr" />
      <main className="page-main-offset">
        <Services hideCta asH1 lang="fr" />
        <InterventionAreas lang="fr" />
        <MethodTimeline lang="fr" />
        <Reviews lang="fr" ids={["henri", "brian-duy-nguyen"]} variant="compact" title={t.reviews.servicesTitle} />
        <RelatedLinks lang="fr" page="services" />
        <Contact lang="fr" />
      </main>
      <Footer lang="fr" />
    </>
  );
}
