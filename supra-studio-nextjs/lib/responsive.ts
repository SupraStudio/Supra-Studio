// Images de bandeau (hero) disposant de versions plus légères (-640, -1024, -1440). Généré : à régénérer si on change un bandeau.
// Le navigateur choisit la version adaptée à l'écran : un téléphone ne télécharge plus l'image 1920 px.
const WIDTH: Record<string, number> = {
  "/assets/images/appartement-haussmannien-avant-apres-plans-faisabilite-architecte-paris.webp": 1536,
  "/assets/images/architecte-interieur-paris-conception-plans-materiaux.webp": 1672,
  "/assets/images/architecte-interieur-paris-salon-renove.webp": 1920,
  "/assets/images/architectes-echange-materiaux-projet-paris.webp": 1408,
  "/assets/images/architecture-interieur-volumes-lumiere-escalier-suspendu.webp": 1408,
  "/assets/images/brasserie-paris-salle-restaurant-renovee.webp": 1920,
  "/assets/images/budget-renovation-appartement-paris-2026-repartition-travaux.webp": 1672,
  "/assets/images/casa-duy-rome-renovation-appartement-salon.webp": 1376,
  "/assets/images/chambre-mansardee-poutres-fenetre-de-toit-amenagement-combles-paris.webp": 1536,
  "/assets/images/choisir-architecte-interieur-paris-visite-chantier-echange.webp": 1536,
  "/assets/images/continuite-interieur-jardin-terrasse-jour.webp": 1408,
  "/assets/images/cuisine-ouverte-ilot-central-paris-vue-tour-eiffel.webp": 1408,
  "/assets/images/cuisine-ouverte-sur-mesure-salon-vue-paris.webp": 1408,
  "/assets/images/duplex-parisien-double-hauteur-charpente-bois-verriere.webp": 1408,
  "/assets/images/etapes-renovation-appartement-paris-chantier-salon-haussmannien.webp": 1920,
  "/assets/images/facade-pierre-fenetres-renovees-declaration-prealable-travaux-paris-marais.webp": 1536,
  "/assets/images/jardin-piscine-villa-sabaudia-italie.webp": 1920,
  "/assets/images/maison-kleber-bordeaux-facade-jour.webp": 1920,
  "/assets/images/maison-kleber-bordeaux-salon-escalier.webp": 1920,
  "/assets/images/maison-le-porge-foret-landaise-paysage.webp": 1280,
  "/assets/images/optimiser-espace-appartement-paris-verriere-claustra-banquette-sur-mesure.webp": 1672,
  "/assets/images/renovation-appartement-ancien-salon-cheminee-marbre-paris.webp": 1408,
  "/assets/images/renovation-globale-chantier-restructuration-appartement.webp": 1408,
  "/assets/images/reseaux-plomberie-electricite-chantier-renovation-appartement-paris.webp": 1536,
  "/assets/images/rooftop-vegetalise-paris-tour-eiffel.webp": 1408,
  "/assets/images/salon-haussmannien-fenetres-bois-renovation-energetique-paris.webp": 1672,
  "/assets/images/salon-materiaux-biosources-bois-pierre-paris.webp": 1408,
  "/assets/images/studio-paris-12e-cuisine-semi-ouverte-alcove.webp": 1920,
  "/assets/images/studio-parisien-agencement-sur-mesure-cuisine-bureau.webp": 1408,
  "/assets/images/suite-parentale-dressing-sur-mesure-baignoire-ilot.webp": 1408,
  "/assets/images/toits-paris-architecte-interieur-paysagiste.webp": 1920,
  "/assets/images/toiture-vegetalisee-paris-vue-tour-eiffel-sacre-coeur.webp": 1408,
  "/assets/images/transformation-2-pieces-3-pieces-paris-cuisine-verte.webp": 1408,
  "/assets/images/visite-technique-metre-laser-appartement-paris.webp": 1408,
};

const STEPS = [640, 1024, 1440];

export function heroResponsive(src: string): { srcSet?: string; sizes?: string } {
  const full = WIDTH[src];
  if (!full) return {};
  const base = src.replace(/\.webp$/, "");
  const parts = STEPS.filter((w) => w < full).map((w) => `${base}-${w}.webp ${w}w`);
  parts.push(`${src} ${full}w`);
  return { srcSet: parts.join(", "), sizes: "100vw" };
}
