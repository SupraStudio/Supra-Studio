// Texte alternatif des images : on le déduit du nom du fichier, qui décrit déjà l'image
// (ex. « maison-kleber-bordeaux-cuisine-bois.webp » → « Maison Kléber Bordeaux, cuisine bois »).
// Les noms de fichiers sont en français : sur les pages EN/IT on garde le texte de secours traduit.
import type { Lang } from "@/lib/i18n";

const PHRASES: [RegExp, string][] = [
  [/\barchitecture interieur\b/g, "architecture intérieure"],
  [/\bavant apres\b/g, "avant après"],
  [/\bsupra studio\b/g, "Supra Studio"],
  [/\bplan r1 sous sol\b/g, "plan R1 sous-sol"],
  [/\bmaison le porge\b/g, "maison Le Porge"],
  [/\bsalle d eau\b/g, "salle d'eau"],
  [/\bplan existant rdc\b/g, "plan existant du rez-de-chaussée"],
  [/\bplan rdc\b/g, "plan du rez-de-chaussée"],
];
const WORDS: Record<string, string> = {
  apres: "après",
  repartition: "répartition",
  bibliotheque: "bibliothèque",
  continuite: "continuité",
  renovees: "rénovées",
  declaration: "déclaration",
  convivialite: "convivialité",
  vegetation: "végétation",
  transforme: "transformé",
  cathedrale: "cathédrale",
  colisee: "Colisée",
  maitrise: "maîtrise",
  oeuvre: "œuvre",
  vitree: "vitrée",
  pieces: "pièces",
  marais: "Marais",
  supra: "Supra",
  studio: "studio",
  faisabilite: "faisabilité",
  avant: "avant",
  occupant: "occupant",
  kleber: "Kléber",
  paris: "Paris",
  bordeaux: "Bordeaux",
  rome: "Rome",
  sabaudia: "Sabaudia",
  italie: "Italie",
  casa: "Casa",
  duy: "Duy",
  porge: "Porge",
  eiffel: "Eiffel",
  sacre: "Sacré",
  coeur: "Cœur",
  rdc: "rez-de-chaussée",
  eclairage: "éclairage",
  piece: "pièce",
  vegetalise: "végétalisé",
  vegetalisee: "végétalisée",
  materiaux: "matériaux",
  verriere: "verrière",
  renove: "rénové",
  renovee: "rénovée",
  renovation: "rénovation",
  interieur: "intérieur",
  etude: "étude",
  etageres: "étagères",
  mediterraneen: "méditerranéen",
  mediterraneenne: "méditerranéenne",
  foret: "forêt",
  landaise: "landaise",
  chene: "chêne",
  hauteur: "hauteur",
  decouverte: "découverte",
  depoli: "dépoli",
  tete: "tête",
  debut: "début",
  elegant: "élégant",
  batiment: "bâtiment",
  etapes: "étapes",
  ilot: "îlot",
  geometrie: "géométrie",
  presente: "présenté",
  amenagement: "aménagement",
  agencement: "agencement",
  sejour: "séjour",
  cote: "côté",
  tres: "très",
  facade: "façade",
  defense: "défense",
  lumiere: "lumière",
  matiere: "matière",
  ete: "été",
  beton: "béton",
  terre: "terre",
  cuite: "cuite",
  baignoire: "baignoire",
  mansardee: "mansardée",
  fenetre: "fenêtre",
  fenetres: "fenêtres",
  combles: "combles",
  prealable: "préalable",
  energetique: "énergétique",
  biosources: "biosourcés",
  oliviers: "oliviers",
  cheminee: "cheminée",
  reseaux: "réseaux",
  electricite: "électricité",
  metre: "mètre",
  echange: "échange",
  detail: "détail",
};

export function altFromSrc(src: string): string {
  const base = src.split("/").pop()?.replace(/\.[a-z0-9]+$/i, "") || "";
  if (!base) return "";
  let text = base.replace(/-/g, " ");
  for (const [re, rep] of PHRASES) {
    if (typeof rep === "string") text = text.replace(re, rep);
  }
  const words = text.split(" ").map((w) => {
    if (/^r\d$/.test(w)) return w.toUpperCase();
    if (/^\d+e$/.test(w)) return w; // « 12e »
    return WORDS[w] ?? w;
  });
  const out = words.join(" ").replace(/\s+/g, " ").trim();
  return out.charAt(0).toUpperCase() + out.slice(1);
}

// Alt d'une image : description tirée du nom de fichier en français, texte de secours sinon.
export function imgAlt(src: string, fallback: string, lang: Lang): string {
  return lang === "fr" ? altFromSrc(src) || fallback : fallback;
}
