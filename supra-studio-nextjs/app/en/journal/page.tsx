import type { Metadata } from "next";
import PageSchema from "@/components/PageSchema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import Journal from "@/components/Journal";
import Contact from "@/components/Contact";
import { dict, getDict, hreflangAlternates } from "@/lib/i18n";

export const metadata: Metadata = { ...dict.en.meta.journal, alternates: hreflangAlternates("/journal", "en") };

export default function JournalPage() {
  const lang = "en" as const;
  const t = getDict(lang);

  return (
    <>
      <ScrollReveal />
      <PageSchema lang={lang} page="journal" />
      <Header hasHero={false} lang={lang} />
      <main>
        <section className="page-hero page-hero-journal">
          <div className="wrap reveal">
            <div className="section-label">
              <span>{t.journalPage.label}</span>
            </div>
            <h1 className="section-title">{t.journalPage.h1Title}</h1>
            <p>{t.journalPage.desc}</p>
          </div>
        </section>

        <Journal lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
