// Maillage interne des versions EN / IT des articles.
// Les versions françaises ont reçu un paragraphe « Pour aller plus loin » et des renvois vers l'article
// sur les étapes d'une rénovation. Ce module reproduit ces liens dans les traductions : le paragraphe est
// reconstruit à partir des liens du français (mêmes articles, même emplacement), avec les libellés ci-dessous.
import { JOURNAL_ARTICLES } from "./journal";

type L = "en" | "it";
type Sec = { heading: string; paragraphs: string[]; image?: { src: string; caption?: string; afterParagraph?: number } };
type Tr = { sections?: Sec[]; [k: string]: unknown };
type Record_ = Record<string, Partial<Record<L, Tr>>>;

const ANCHOR: Record<string, Record<L, string>> = {
  "amenager-combles-appartement-dernier-etage-paris": { en: "converting an attic in a top-floor Paris apartment", it: "sistemare un sottotetto in un ultimo piano a Parigi" },
  "renovation-energetique-appartement-ancien-paris": { en: "the energy renovation of an old Paris apartment", it: "la riqualificazione energetica di un appartamento antico a Parigi" },
  "declaration-prealable-travaux-paris": { en: "the prior declaration of works in Paris", it: "la dichiarazione preliminare dei lavori a Parigi" },
  "pourquoi-choisir-supra-studio-architecte-interieur-paysagiste-paris": { en: "why choose Supra Studio", it: "perché scegliere Supra Studio" },
  "renovation-globale-appartement-maison-architecture-interieur": { en: "the overall renovation of an apartment or a house", it: "la ristrutturazione globale di un appartamento o di una casa" },
  "renovation-appartement-ancien-patrimoine-contemporain": { en: "renovating an old apartment between heritage and contemporary", it: "ristrutturare un appartamento antico tra patrimonio e contemporaneo" },
  "suite-parentale-haut-de-gamme-dressing-salle-de-bains": { en: "designing a primary suite with dressing room and bathroom", it: "progettare una suite padronale con cabina armadio e bagno" },
  "vision-architecturale-volumes-lumiere-matiere": { en: "our architectural vision: volumes, light and material", it: "la nostra visione dell'architettura: volumi, luce e materia" },
  "materiaux-biosources-architecture-durable-interieur-paysage": { en: "bio-based materials in sustainable architecture", it: "i materiali biobased nell'architettura sostenibile" },
  "plu-bioclimatique-paris-paysagiste": { en: "Paris's bioclimatic PLU and the landscape designer's role", it: "il PLU bioclimatico di Parigi e il ruolo del paesaggista" },
  "comment-vegetaliser-terrasse-rooftop-urbain-paris": { en: "planting a terrace or rooftop in Paris", it: "rinverdire una terrazza o un rooftop a Parigi" },
  "continuite-visuelle-interieur-jardin-architecture-in-out": { en: "visual continuity between interior and garden", it: "la continuità visiva tra interno e giardino" },
  "cuisine-ouverte-haut-de-gamme-agencement-sur-mesure": { en: "the high-end bespoke open-plan kitchen", it: "la cucina open space di alta gamma su misura" },
  "cuisine-ouverte-paris-amenagement-optimal": { en: "designing an open-plan kitchen in Paris", it: "progettare una cucina open space a Parigi" },
  "amenagement-studio-paris-optimiser-30m2": { en: "fitting out a 30 m² studio in Paris", it: "arredare un monolocale di 30 m² a Parigi" },
  "optimiser-espace-appartement-paris-sans-abattre-cloison": { en: "optimising an apartment's space without knocking down a wall", it: "ottimizzare lo spazio di un appartamento senza abbattere pareti" },
  "transformer-2-pieces-en-3-pieces-paris": { en: "turning a 2-room into a 3-room apartment in Paris", it: "trasformare un bilocale in trilocale a Parigi" },
  "amenagement-duplex-paris-exploiter-hauteur": { en: "fitting out a duplex in Paris by making use of the height", it: "sistemare un duplex a Parigi sfruttando l'altezza" },
  "choisir-architecte-interieur-paris": { en: "how to choose your interior architect in Paris", it: "come scegliere l'architetto d'interni a Parigi" },
  "pourquoi-faire-appel-architecte-interieur-paris": { en: "why hire an interior architect in Paris", it: "perché rivolgersi a un architetto d'interni a Parigi" },
  "etapes-renovation-appartement-paris-par-ou-commencer": { en: "the stages of an apartment renovation in Paris", it: "le fasi di una ristrutturazione a Parigi" },
};

const GOING: Record<L, string> = { en: "To go further", it: "Per approfondire" };
const AND: Record<L, string> = { en: " and ", it: " e " };

// Phrases ajoutées à la fin d'un paragraphe précis (section, paragraphe) de certains articles.
const STEPS = "etapes-renovation-appartement-paris-par-ou-commencer";
const SENTENCES: Record<string, { s: number; p: number; en: string; it: string }> = {
  "renovation-globale-appartement-maison-architecture-interieur": {
    s: 4, p: 3,
    en: ` The full course of a project is described in our article on [the stages of an apartment renovation in Paris](/en/journal/${STEPS}).`,
    it: ` Lo svolgimento completo di un progetto è descritto nel nostro articolo sulle [fasi di una ristrutturazione a Parigi](/it/journal/${STEPS}).`,
  },
  "honoraires-architecte-interieur-paris": {
    s: 4, p: 1,
    en: ` These services follow one another in the order detailed in [the stages of an apartment renovation in Paris](/en/journal/${STEPS}).`,
    it: ` Queste prestazioni si susseguono nell'ordine illustrato nelle [fasi di una ristrutturazione a Parigi](/it/journal/${STEPS}).`,
  },
  "cout-renovation-appartement-paris-budget-complet": {
    s: 5, p: 0,
    en: ` To find out in what order a project unfolds, see [the stages of an apartment renovation in Paris](/en/journal/${STEPS}).`,
    it: ` Per sapere in quale ordine si svolge un progetto, vedi le [fasi di una ristrutturazione a Parigi](/it/journal/${STEPS}).`,
  },
  "choisir-architecte-interieur-paris": {
    s: 6, p: 1,
    en: ` To see what a project looks like from start to finish, read [the stages of an apartment renovation in Paris](/en/journal/${STEPS}).`,
    it: ` Per vedere come si presenta un progetto dall'inizio alla fine, leggete le [fasi di una ristrutturazione a Parigi](/it/journal/${STEPS}).`,
  },
  "architecte-avant-achat-appartement-paris-faisabilite": {
    s: 6, p: 2,
    en: ` Once the property is bought, [the stages of an apartment renovation in Paris](/en/journal/${STEPS}) detail the rest of the project, from design to the handover of the keys.`,
    it: ` Una volta acquistato l'immobile, le [fasi di una ristrutturazione a Parigi](/it/journal/${STEPS}) illustrano il seguito del progetto, dalla progettazione alla consegna delle chiavi.`,
  },
};

export function withInternalLinks(base: Record_): Record_ {
  const out: Record_ = {};
  for (const [slug, langs] of Object.entries(base)) {
    const fr = JOURNAL_ARTICLES.find((a) => a.slug === slug);
    out[slug] = {};
    for (const lang of ["en", "it"] as L[]) {
      const tr = langs[lang];
      if (!tr || !tr.sections || !fr?.sections || fr.sections.length !== tr.sections.length) {
        if (tr) out[slug][lang] = tr;
        continue;
      }
      const sections: Sec[] = tr.sections.map((s) => ({ ...s, paragraphs: [...s.paragraphs] }));
      // 1) paragraphe « Pour aller plus loin », reconstruit depuis le français
      fr.sections.forEach((fs, si) => {
        fs.paragraphs.forEach((p) => {
          if (!p.startsWith("Pour aller plus loin")) return;
          const slugs = [...p.matchAll(/\]\(\/journal\/([^)]+)\)/g)].map((m) => m[1]);
          const parts = slugs.map((sl) => {
            const a = ANCHOR[sl]?.[lang];
            return a ? `[${a}](/${lang}/journal/${sl})` : null;
          });
          if (parts.some((x) => x === null)) return;
          let text: string;
          if (parts.length === 1) text = parts[0]!;
          else text = parts.slice(0, -1).join(", ") + AND[lang] + parts[parts.length - 1];
          sections[si].paragraphs.push(`${GOING[lang]} : ${text}.`.replace(" :", lang === "en" ? ":" : ":"));
        });
      });
      // 2) phrases de renvoi vers l'article « étapes »
      const sent = SENTENCES[slug];
      if (sent && sections[sent.s]?.paragraphs[sent.p] !== undefined) sections[sent.s].paragraphs[sent.p] += sent[lang];
      out[slug][lang] = { ...tr, sections };
    }
  }
  return out;
}
