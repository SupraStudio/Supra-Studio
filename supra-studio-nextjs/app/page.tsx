import PageSchema from "@/components/PageSchema";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Stats from "@/components/Stats";
import Expertise from "@/components/Expertise";
import Projects from "@/components/Projects";
import Studio from "@/components/Studio";
import SplitTwo from "@/components/SplitTwo";
import Services from "@/components/Services";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import LatestJournal from "@/components/LatestJournal";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import type { Metadata } from "next";
import { dict, hreflangAlternates } from "@/lib/i18n";

export const metadata: Metadata = { ...dict.fr.meta.home, alternates: hreflangAlternates("/", "fr") };

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <PageSchema lang="fr" page="home" />
      <Header lang="fr" />
      <main>
        <Hero lang="fr" />
        <Intro lang="fr" />
        <Stats lang="fr" />
        <Expertise lang="fr" />
        <Projects lang="fr" />
        <Studio lang="fr" />
        <SplitTwo lang="fr" compact />
        <Services lang="fr" />
        <Reviews lang="fr" ids={["margot-cohen", "louis-guiter", "henri", "antonella-de-ninno"]} variant="row" />
        <LatestJournal lang="fr" />
        <Contact lang="fr" />
      </main>
      <Footer lang="fr" />
    </>
  );
}
