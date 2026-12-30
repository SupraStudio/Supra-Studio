// Réponses courtes « En bref » affichées sous l'introduction de certains articles.
// Elles répondent directement à la question du titre, en 60 à 70 mots, pour être lues d'un coup d'œil
// et reprises telles quelles par les moteurs de recherche et d'IA. Les chiffres viennent de l'article lui-même :
// à mettre à jour avec lui. Markdown léger accepté (**gras**).
import type { Lang } from "@/lib/i18n";

export const QUICK_LABEL: Record<Lang, string> = { fr: "En bref", en: "In short", it: "In breve" };

export const QUICK_ANSWERS: Record<string, Partial<Record<Lang, string>>> = {
  "honoraires-architecte-interieur-paris": {
    fr: "À Paris, il n'existe pas de grille unique d'honoraires. Le mode le plus courant est un pourcentage du montant des travaux, généralement entre 8 % et 15 %. Certains studios proposent un forfait fixe pour une mission limitée, un taux horaire (80 € à 150 €) ou, plus rarement, un tarif au m² (100 € à 300 €/m²). Le montant dépend surtout du périmètre de la mission : comparez les devis à périmètre équivalent.",
    en: "In Paris there is no single fee scale. The most common method is a percentage of the works budget, generally between 8% and 15%. Some studios offer a fixed fee for a limited mission, an hourly rate (€80 to €150) or, more rarely, a rate per m² (€100 to €300/m²). The amount depends above all on the scope of the mission: compare quotes on an equivalent scope.",
    it: "A Parigi non esiste un tariffario unico. Il metodo più comune è una percentuale sull'importo dei lavori, in genere tra l'8 % e il 15 %. Alcuni studi propongono un forfait per una missione limitata, una tariffa oraria (da 80 € a 150 €) o, più raramente, una tariffa al m² (da 100 € a 300 €/m²). L'importo dipende soprattutto dal perimetro della missione: confrontate i preventivi a parità di perimetro.",
  },
  "cout-renovation-appartement-paris-budget-complet": {
    fr: "À Paris en 2026, un simple rafraîchissement coûte entre 300 € et 800 € par m², et une rénovation lourde avec redistribution des volumes entre 1 800 € et 3 000 € par m². Pour un appartement de 50 m², comptez le plus souvent 60 000 € à 100 000 € pour une rénovation complète. Les travaux coûtent 15 % à 25 % plus cher qu'en province, et il est recommandé de garder 10 % à 15 % de marge pour les imprévus. Ces montants n'incluent pas les honoraires d'architecte.",
    en: "In Paris in 2026, a simple refresh costs between €300 and €800 per m², and a heavy renovation with a redistribution of volumes between €1,800 and €3,000 per m². For a 50 m² apartment, allow most often €60,000 to €100,000 for a complete renovation. Works cost 15% to 25% more than outside Paris, and keeping a 10% to 15% margin for the unexpected is recommended. These amounts do not include architect's fees.",
    it: "A Parigi nel 2026 un semplice rinnovamento costa tra 300 € e 800 € al m², e una ristrutturazione pesante con ridistribuzione dei volumi tra 1.800 € e 3.000 € al m². Per un appartamento di 50 m², calcolate più spesso da 60.000 € a 100.000 € per una ristrutturazione completa. I lavori costano dal 15 % al 25 % in più che in provincia ed è consigliato tenere un margine del 10-15 % per gli imprevisti. Questi importi non includono gli onorari dell'architetto.",
  },
  "choisir-architecte-interieur-paris": {
    fr: "Pour choisir son architecte d'intérieur, jugez sa manière de raisonner plus que son book de réalisations. Lors du premier échange, vérifiez qu'il s'intéresse à votre quotidien avant de parler de style, qu'il explique ses choix et qu'il distingue ses goûts personnels de vos usages. Un architecte compétent sait s'adapter à des clients très différents : son écoute et sa rigueur de conception comptent plus que la ressemblance avec vos goûts.",
    en: "To choose your interior architect, judge the way they think more than their portfolio. At the first conversation, check that they take an interest in your daily life before talking about style, that they explain their choices and that they separate their personal tastes from your uses. A competent architect can adapt to very different clients: their listening and design rigour matter more than a resemblance to your tastes.",
    it: "Per scegliere il proprio architetto d'interni, giudicate il suo modo di ragionare più del suo portfolio. Al primo colloquio verificate che si interessi alla vostra vita quotidiana prima di parlare di stile, che spieghi le sue scelte e che distingua i propri gusti dai vostri usi. Un architetto competente sa adattarsi a clienti molto diversi: l'ascolto e il rigore progettuale contano più della somiglianza con i vostri gusti.",
  },
};
