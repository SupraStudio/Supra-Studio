// Titres et descriptions SEO des articles du Journal, par langue.
// Règles : titre ≤ 60 caractères, description entre 110 et 155 caractères (au-delà, Google coupe l'affichage).
// Le nom du studio est ajouté au titre uniquement s'il tient dans les 60 caractères (voir withBrand).
import type { Lang } from "@/lib/i18n";

export type SeoMeta = { title: string; description: string };

export const ARTICLE_META: Record<string, Partial<Record<Lang, SeoMeta>>> = {
  "pourquoi-faire-appel-architecte-interieur-paris": {
    fr: { title: "Pourquoi faire appel à un architecte d'intérieur à Paris ?", description: "Gain de temps, réseau d'artisans, projet sur mesure, valorisation du bien : pourquoi faire appel à un architecte d'intérieur à Paris." },
    en: { title: "Why hire an interior architect in Paris?", description: "Time savings, trusted craftspeople, bespoke design, added value: why hiring an interior architect in Paris changes your whole project." },
    it: { title: "Perché rivolgersi a un architetto d'interni a Parigi?", description: "Risparmio di tempo, artigiani fidati, progetto su misura, valore dell'immobile: perché un architetto d'interni cambia il vostro progetto a Parigi." },
  },
  "continuite-visuelle-interieur-jardin-architecture-in-out": {
    fr: { title: "Continuité intérieur-jardin : l'architecture In & Out", description: "Comment l'architecture d'intérieur et le paysage s'unissent pour effacer la frontière entre maison et jardin : conseils d'experts." },
    en: { title: "Interior–Garden Continuity: In & Out Architecture", description: "How interior architecture and landscape design come together to blur the line between house and garden: expert advice and key principles." },
    it: { title: "Continuità interno-giardino: l'architettura In & Out", description: "Come architettura d'interni e paesaggio si uniscono per cancellare il confine tra casa e giardino: i consigli di uno studio esperto." },
  },
  "comment-vegetaliser-terrasse-rooftop-urbain-paris": {
    fr: { title: "Aménager une terrasse ou un rooftop à Paris : le guide", description: "Végétaliser et aménager une terrasse ou un rooftop à Paris : contraintes techniques, choix des plantes et mobilier sur mesure." },
    en: { title: "Designing a Terrace or Rooftop in Paris: A Guide", description: "How to plant and design a rooftop or urban terrace in Paris: technical constraints, plant choice and bespoke outdoor furniture." },
    it: { title: "Progettare una terrazza o un rooftop a Parigi: guida", description: "Come rinverdire e sistemare un rooftop o una terrazza a Parigi: vincoli tecnici, scelta delle piante e arredi su misura." },
  },
  "renovation-appartement-ancien-patrimoine-contemporain": {
    fr: { title: "Rénovation d'appartement haussmannien ou ancien à Paris", description: "Rénover un appartement haussmannien ou ancien à Paris : conserver les moulures, repenser l'agencement, choisir des matériaux nobles." },
    en: { title: "Renovating a Period Apartment: Heritage and Modernity", description: "How to renovate a Haussmannian or period apartment in Paris: preserving mouldings, a contemporary layout and noble materials." },
    it: { title: "Ristrutturare un appartamento d'epoca: tra storia e design", description: "Come ristrutturare un appartamento haussmanniano o d'epoca a Parigi: cornici da conservare, layout contemporaneo e materiali nobili." },
  },
  "cuisine-ouverte-haut-de-gamme-agencement-sur-mesure": {
    fr: { title: "Cuisine ouverte haut de gamme : agencement sur mesure", description: "Intégrer une cuisine ouverte sur mesure dans une pièce de vie haut de gamme : matériaux nobles, îlot central, électroménager invisible." },
    en: { title: "High-End Open-Plan Kitchen: Bespoke Layout", description: "How to integrate a bespoke open-plan kitchen into a high-end living space: noble materials, central island and hidden appliances." },
    it: { title: "Cucina open space di alta gamma: layout su misura", description: "Integrare una cucina open space su misura in un living di alta gamma: materiali nobili, isola centrale ed elettrodomestici invisibili." },
  },
  "suite-parentale-haut-de-gamme-dressing-salle-de-bains": {
    fr: { title: "Suite parentale haut de gamme : dressing et salle de bains", description: "Aménager une suite parentale haut de gamme : organisation de l'espace, dressing sur mesure et salle de bains façon hôtel particulier." },
    en: { title: "Designing a Primary Suite: Dressing Room & Bathroom", description: "How to design a high-end primary suite: space planning, a bespoke dressing room and a boutique-hotel-style bathroom." },
    it: { title: "Suite padronale di alta gamma: cabina armadio e bagno", description: "Come progettare una suite padronale di alta gamma: organizzazione degli spazi, cabina armadio su misura e bagno in stile hotel de charme." },
  },
  "renovation-globale-appartement-maison-architecture-interieur": {
    fr: { title: "Rénovation globale d'appartement ou de maison : le guide", description: "Rénovation globale et restructuration complète d'un bien : méthode, redistribution des volumes et valeur patrimoniale." },
    en: { title: "Whole-Home Renovation of Apartments & Houses: A Guide", description: "How to approach a whole-home renovation and complete restructuring: process, redistribution of volumes and heritage value." },
    it: { title: "Ristrutturazione globale di appartamenti e case: guida", description: "Come affrontare una ristrutturazione globale e completa: metodo, redistribuzione dei volumi e valore patrimoniale dell'immobile." },
  },
  "vision-architecturale-volumes-lumiere-matiere": {
    fr: { title: "Architecture d'intérieur : volumes, lumière et matières", description: "Comment la vision architecturale transforme un espace : sculpter les volumes, apprivoiser la lumière, orchestrer les matières nobles." },
    en: { title: "Interior Architecture: Sculpting Volumes, Light & Material", description: "How architectural vision transforms a space: sculpting volumes, taming light and orchestrating noble materials." },
    it: { title: "Architettura d'interni: scolpire volumi, luce e materia", description: "Come la visione architettonica trasforma uno spazio: scolpire i volumi, addomesticare la luce, orchestrare i materiali nobili." },
  },
  "materiaux-biosources-architecture-durable-interieur-paysage": {
    fr: { title: "Matériaux biosourcés en architecture : espaces durables", description: "Bois, chanvre, paille, liège : comment les matériaux biosourcés rendent l'architecture, l'intérieur et le paysage plus sobres et plus sains." },
    en: { title: "Bio-Based Materials in Architecture: Sustainable Spaces", description: "Wood, hemp, straw, cork: how bio-based materials make architecture, interiors and landscapes more sober and healthier." },
    it: { title: "Materiali biobased in architettura: spazi sostenibili", description: "Legno, canapa, paglia, sughero: come i materiali biobased rendono architettura, interni e paesaggio più sobri e più sani." },
  },
  "prix-architecte-interieur-paris-m2-2026": {
    fr: { title: "Prix d'un architecte d'intérieur à Paris au m² en 2026", description: "Tarif horaire, forfait au m² ou pourcentage des travaux : les fourchettes de prix à Paris en 2026 et ce qui fait varier le budget." },
    en: { title: "Interior Architect Fees in Paris per m² (2026)", description: "Hourly rate, price per m² or percentage of works: Paris fee ranges in 2026 and what makes a project's budget vary." },
    it: { title: "Prezzo architetto d'interni a Parigi al m² (2026)", description: "Tariffa oraria, forfait al m² o percentuale sui lavori: le fasce di prezzo a Parigi nel 2026 e cosa fa variare il budget." },
  },
  "amenagement-studio-paris-optimiser-30m2": {
    fr: { title: "Aménagement d'un studio de 30 m² à Paris : conseils", description: "Plan, lit escamotable ou mezzanine, cuisine compacte, rangements sur mesure : offrir un vrai confort dans un studio parisien de 30 m²." },
    en: { title: "Laying Out a 30 m² Studio in Paris: Architect's Advice", description: "Layout, fold-down bed or mezzanine, compact kitchen, bespoke storage: real everyday comfort in a 30 m² Parisian studio." },
    it: { title: "Allestire un monolocale di 30 m² a Parigi: consigli", description: "Pianta, letto a scomparsa o soppalco, cucina compatta, contenitori su misura: vero confort in un monolocale parigino di 30 m²." },
  },
  "transformer-2-pieces-en-3-pieces-paris": {
    fr: { title: "Transformer un 2 pièces en 3 pièces à Paris", description: "Diviser le séjour, repenser le plan, déplacer la cuisine : transformer un 2 pièces parisien en 3 pièces sans perdre en lumière ni en confort." },
    en: { title: "Turning a 1-Bed into a 2-Bed Apartment in Paris", description: "Dividing the living room, rethinking the layout, moving the kitchen: turn a Paris 1-bed into a 2-bed without losing light or comfort." },
    it: { title: "Trasformare un bilocale in trilocale a Parigi", description: "Dividere il soggiorno, ripensare la pianta, spostare la cucina: da bilocale a trilocale senza perdere luce e confort." },
  },
  "cuisine-ouverte-paris-amenagement-optimal": {
    fr: { title: "Cuisine ouverte à Paris : l'aménagement optimal", description: "Triangle d'activité, îlot ou péninsule, odeurs et bruit : bien penser une cuisine ouverte parisienne pour qu'elle reste confortable." },
    en: { title: "Open-Plan Kitchen in Paris: Optimal Layout", description: "Work triangle, island or peninsula, smells and noise: how to plan a Parisian open-plan kitchen that stays comfortable every day." },
    it: { title: "Cucina open space a Parigi: l'allestimento ottimale", description: "Triangolo di lavoro, isola o penisola, odori e rumori: come pensare una cucina open space parigina sempre confortevole." },
  },
  "amenagement-duplex-paris-exploiter-hauteur": {
    fr: { title: "Aménagement d'un duplex à Paris : exploiter la hauteur", description: "Escalier, double hauteur, niveau sous combles : faire de la hauteur d'un duplex parisien un atout architectural plutôt qu'un volume perdu." },
    en: { title: "Duplex Apartment in Paris: Making the Most of Height", description: "Staircase, double height, attic level: how to make the height of a Parisian duplex an architectural asset, not wasted volume." },
    it: { title: "Duplex a Parigi: sfruttare l'altezza", description: "Scala, doppia altezza, livello sottotetto: come fare dell'altezza di un duplex parigino un vantaggio architettonico e non un volume sprecato." },
  },
  "plu-bioclimatique-paris-paysagiste": {
    fr: { title: "PLU bioclimatique de Paris : pourquoi un paysagiste", description: "Pleine terre, végétalisation du bâti, arbres protégés : ce que change le PLU bioclimatique de Paris pour votre jardin." },
    en: { title: "Paris Bioclimatic Local Plan: Why Hire a Landscaper", description: "Unsealed ground, planted roofs and façades, protected trees: what Paris's bioclimatic local plan changes for your garden." },
    it: { title: "PLU bioclimatico di Parigi: perché un paesaggista", description: "Piena terra, verde sugli edifici, alberi protetti: cosa cambia il PLU bioclimatico di Parigi per il vostro giardino." },
  },
  "honoraires-architecte-interieur-paris": {
    fr: { title: "Honoraires d'un architecte d'intérieur à Paris : calcul", description: "Pourcentage des travaux, forfait, taux horaire ou prix au m² : comment se calculent les honoraires d'un architecte d'intérieur à Paris." },
    en: { title: "Interior Architect Fees in Paris: How Are They Calculated?", description: "Percentage of works, fixed fee, hourly rate or price per m²: how an interior architect's fees are structured in Paris." },
    it: { title: "Onorari architetto d'interni a Parigi: come si calcolano", description: "Percentuale sui lavori, forfait, tariffa oraria o al m²: come si costruiscono gli onorari di un architetto d'interni a Parigi." },
  },
  "cout-renovation-appartement-paris-budget-complet": {
    fr: { title: "Prix rénovation appartement Paris 2026 : coût et budget", description: "Prix, coût et devis d'une rénovation d'appartement à Paris en 2026 : rafraîchissement, rénovation complète ou lourde, budget poste par poste." },
    en: { title: "Apartment Renovation Cost in Paris: 2026 Budget", description: "Light refresh, full or heavy renovation: the real cost of renovating an apartment in Paris in 2026, item by item." },
    it: { title: "Costo di ristrutturazione di un appartamento a Parigi 2026", description: "Rinfresco, ristrutturazione completa o pesante: il budget reale dei lavori per un appartamento a Parigi nel 2026, voce per voce." },
  },
  "choisir-architecte-interieur-paris": {
    fr: { title: "Choisir son architecte d'intérieur à Paris : les critères", description: "Au-delà du book de réalisations : écoute, raisonnement, capacité à transformer vos contraintes en atouts. Les vrais critères de choix." },
    en: { title: "Choosing an Interior Architect in Paris: Key Criteria", description: "Beyond the portfolio: listening, reasoning and the ability to turn your constraints into assets. The real selection criteria." },
    it: { title: "Scegliere un architetto d'interni a Parigi: i criteri", description: "Oltre il portfolio: ascolto, ragionamento, capacità di trasformare i vincoli in punti di forza. I veri criteri di scelta." },
  },
  "optimiser-espace-appartement-paris-sans-abattre-cloison": {
    fr: { title: "Optimiser l'espace d'un appartement sans abattre de mur", description: "Hauteur, sur-mesure, recoins, modularité, lumière : gagner de la place dans un appartement parisien sans toucher à la structure." },
    en: { title: "Optimising Space in an Apartment Without Knocking Walls", description: "Height, bespoke joinery, forgotten corners, flexibility, light: gain space in a Paris apartment without touching the structure." },
    it: { title: "Ottimizzare lo spazio senza abbattere muri a Parigi", description: "Altezza, su misura, angoli dimenticati, modularità, luce: guadagnare spazio in un appartamento parigino senza toccare la struttura." },
  },
  "budget-travaux-renovation-paris-part-invisible": {
    fr: { title: "Budget travaux à Paris : la part invisible qui compte", description: "Électricité, plomberie, étanchéité : près de la moitié du budget disparaît derrière les murs. Pourquoi il ne faut pas y économiser." },
    en: { title: "Renovation Budget in Paris: The Invisible Share", description: "Electrics, plumbing, waterproofing: nearly half of a renovation budget disappears behind the walls. Why never to cut corners there." },
    it: { title: "Budget lavori a Parigi: la parte invisibile che conta", description: "Impianti, idraulica, impermeabilizzazione: quasi metà del budget sparisce dietro i muri. Perché non bisogna risparmiare proprio lì." },
  },
  "declaration-prealable-travaux-paris": {
    fr: { title: "Déclaration préalable de travaux à Paris : le guide", description: "Fenêtres, façades, Marais : quand une déclaration préalable est nécessaire à Paris, quels délais prévoir et comment constituer le dossier." },
    en: { title: "Prior Declaration of Works in Paris: Rules and Timelines", description: "Windows, façades, the Marais: when a prior declaration is required in Paris, how long to allow and how to build the file." },
    it: { title: "Dichiarazione preventiva lavori a Parigi: regole e tempi", description: "Finestre, facciate, Marais: quando serve una dichiarazione preventiva a Parigi, quali tempi prevedere e come preparare la pratica." },
  },
  "renovation-energetique-appartement-ancien-paris": {
    fr: { title: "Rénovation énergétique d'un appartement ancien à Paris", description: "DPE, interdictions de location, isolation, fenêtres, copropriété : par où commencer sans perdre le caractère d'un appartement ancien." },
    en: { title: "Energy Renovation of an Older Paris Apartment", description: "EPC rating, rental bans, insulation, windows, co-ownership: where to start without losing the character of an older apartment." },
    it: { title: "Riqualificazione energetica di un appartamento a Parigi", description: "Classe energetica, divieti di locazione, isolamento, finestre, condominio: da dove cominciare senza perdere il carattere dell'immobile." },
  },
  "amenager-combles-appartement-dernier-etage-paris": {
    fr: { title: "Aménager des combles à Paris : hauteur, lumière, permis", description: "Hauteur sous rampant, fenêtres de toit, isolation, autorisations : transformer des combles en chambre, bureau ou suite à Paris." },
    en: { title: "Converting an Attic in Paris: Height, Light, Permits", description: "Ceiling height, skylights, insulation, permits and co-ownership: turn an attic into a bedroom, office or suite in Paris." },
    it: { title: "Sistemare un sottotetto a Parigi: altezza, luce, permessi", description: "Altezza utile, finestre da tetto, isolamento, autorizzazioni: trasformare un sottotetto in camera, studio o suite a Parigi." },
  },
  "architecte-avant-achat-appartement-paris-faisabilite": {
    fr: { title: "Architecte avant l'achat d'un appartement à Paris", description: "Quels travaux, quel budget, quelles règles de copropriété ? Comment un architecte aide à décider avant de signer le compromis." },
    en: { title: "Architect Before Buying a Paris Apartment: Feasibility", description: "Which works, what budget, which co-ownership rules? How an architect helps you decide before signing the sales agreement." },
    it: { title: "Architetto prima di comprare casa a Parigi: fattibilità", description: "Quali lavori, quale budget, quali regole condominiali? Come un architetto aiuta a decidere prima di firmare il compromesso." },
  },
  "pourquoi-choisir-supra-studio-architecte-interieur-paysagiste-paris": {
    fr: { title: "Pourquoi choisir Supra Studio, architecte d'intérieur", description: "Un duo franco-italien, une seule intention pour l'architecture d'intérieur, le paysage et le mobilier sur mesure : ce qui distingue Supra Studio." },
    en: { title: "Why choose Supra Studio, interior architect in Paris", description: "A French-Italian duo, one intention for interior architecture, landscape and bespoke furniture: what sets Supra Studio apart, and for which projects." },
    it: { title: "Perché scegliere Supra Studio, architetto d'interni", description: "Un duo franco-italiano, un'unica intenzione per architettura d'interni, paesaggio e arredi su misura: cosa distingue Supra Studio e per quali progetti." },
  },
  "etapes-renovation-appartement-paris-par-ou-commencer": {
    fr: { title: "Rénovation d'appartement à Paris : les étapes du projet", description: "Les étapes d'une rénovation d'appartement à Paris, de la première idée à la remise des clés : faisabilité, conception, chantier, réception." },
    en: { title: "Apartment renovation in Paris: the stages of a project", description: "The stages of an apartment renovation in Paris, from the first idea to the handover of the keys: feasibility, design, site, completion." },
    it: { title: "Ristrutturare un appartamento a Parigi: le fasi", description: "Le fasi di una ristrutturazione a Parigi, dalla prima idea alla consegna delle chiavi: fattibilità, progettazione, cantiere, collaudo." },
  },
};

// Titres et descriptions SEO des pages projets (≤ 60 et ≤ 155 caractères).
export const PROJECT_META: Record<string, Partial<Record<Lang, SeoMeta>>> = {
  "studio-paris-12e": {
    fr: { title: "Studio de 22 m² à Paris 12e : clarté, chaleur, simplicité", description: "Projet de rénovation d'un studio d'environ 22 m² à Paris 12e : palette claire, cuisine semi-ouverte, coin nuit en alcove, salle d'eau. Supra Studio." },
    en: { title: "22 m² Studio in Paris 12e: Clarity, Warmth, Simplicity", description: "Renovation project for a studio of about 22 m² in Paris 12e: light palette, semi-open kitchen, alcove sleeping area, shower room. Supra Studio." },
    it: { title: "Monolocale di 22 m² a Parigi 12e: chiarezza e calore", description: "Progetto di ristrutturazione di un monolocale di circa 22 m² a Parigi (12e): palette chiara, cucina semi-aperta, alcova per la notte, bagno. Supra Studio." },
  },
  "giardino-de-ninno": {
    fr: { title: "Giardino De Ninno : jardin et piscine à Sabaudia, Italie", description: "Jardin de 300 m² autour d'une villa familiale à Sabaudia : pergola, piscine, terrasse ombragée et essences méditerranéennes. Paysage par Supra Studio." },
    en: { title: "Giardino De Ninno: Garden and Pool in Sabaudia, Italy", description: "A 300 m² garden around a family villa in Sabaudia: pergola, pool, shaded terrace and Mediterranean planting. Landscape design by Supra Studio." },
    it: { title: "Giardino De Ninno: giardino e piscina a Sabaudia", description: "Un giardino di 300 m² attorno a una villa familiare a Sabaudia: pergola, piscina, terrazza ombreggiata ed essenze mediterranee. Paesaggio di Supra Studio." },
  },
  "maison-kleber": {
    fr: { title: "Maison Kléber : un garage transformé en maison, Bordeaux", description: "Transformation d'un ancien garage en maison de ville de 120 m² à Bordeaux : loft inversé, rooftop et mobilier sur mesure. Projet Supra Studio." },
    en: { title: "Maison Kléber: A Garage Turned Townhouse in Bordeaux", description: "Transformation of a former garage into a 120 m² townhouse in Bordeaux: reversed loft, rooftop and bespoke furniture. A Supra Studio project." },
    it: { title: "Maison Kléber: da garage a casa di città a Bordeaux", description: "Trasformazione di un ex garage in una casa di città di 120 m² a Bordeaux: loft invertito, rooftop e arredi su misura. Progetto Supra Studio." },
  },
  "casa-duy": {
    fr: { title: "Casa Duy : rénovation d'un appartement de 81 m² à Rome", description: "Rénovation d'un appartement de 81 m² à Rome : espaces de vie décloisonnés, bibliothèque sur mesure, bois et tons crème. Projet Supra Studio." },
    en: { title: "Casa Duy: 81 m² Apartment Renovation in Rome", description: "Renovation of an 81 m² apartment in Rome: open living spaces, a bespoke bookcase, wood and cream tones. A Supra Studio project." },
    it: { title: "Casa Duy: ristrutturazione di un appartamento a Roma", description: "Ristrutturazione di un appartamento di 81 m² a Roma: spazi di vita aperti, libreria su misura, legno e toni crema. Progetto Supra Studio." },
  },
  "brasserie": {
    fr: { title: "Brasserie à Paris : réhabilitation d'un restaurant de 205 m²", description: "Réhabilitation d'une brasserie parisienne de 205 m² : plafonds sculptés, miroirs fumés et carreaux d'origine préservés. Projet Supra Studio." },
    en: { title: "Brasserie in Paris: Restoring a 205 m² Restaurant", description: "Rehabilitation of a 205 m² Parisian brasserie: sculpted ceilings, smoked mirrors and original tiles preserved. A Supra Studio project." },
    it: { title: "Brasserie a Parigi: riqualificazione di un ristorante", description: "Riqualificazione di una brasserie parigina di 205 m²: soffitti scolpiti, specchi fumé e piastrelle originali conservate. Progetto Supra Studio." },
  },
};

// Ajoute « — Supra Studio » au titre seulement s'il reste sous 60 caractères.
export function withBrand(title: string, brand = "Supra Studio"): string {
  const full = `${title} — ${brand}`;
  return full.length <= 60 ? full : title;
}

// Coupe proprement une description trop longue (à un mot entier, avec « … »).
export function clampDescription(text: string, max = 155): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…";
}
