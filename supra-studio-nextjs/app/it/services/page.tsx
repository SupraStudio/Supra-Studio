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

export const metadata: Metadata = { ...dict.it.meta.services, alternates: hreflangAlternates("/services", "it") };

export default function ServicesPage() {
  const t = getDict("it");
  return (
    <>
      <ScrollReveal />
      <PageSchema lang="it" page="services" />
      <Header hasHero={false} lang="it" />
      <main className="page-main-offset">
        <Services hideCta asH1 lang="it" />
        <InterventionAreas lang="it" />
        <MethodTimeline lang="it" />
        <Reviews lang="it" ids={["henri", "brian-duy-nguyen"]} variant="compact" title={t.reviews.servicesTitle} />
        <RelatedLinks lang="it" page="services" />
        <Contact lang="it" />
      </main>
      <Footer lang="it" />
    </>
  );
}
