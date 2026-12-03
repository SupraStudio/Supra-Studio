import type { Metadata } from "next";
import "./landing.css";
import LeadForm from "@/components/landing/LeadForm";
import PhoneLink from "@/components/landing/PhoneLink";
import StickyBar from "@/components/landing/StickyBar";
import LandingTracker from "@/components/landing/LandingTracker";
import Gallery from "@/components/landing/Gallery";
import { CALLBACK_PROMISE } from "@/lib/landing";

// Landing page Google Ads : hors référencement naturel, hors sitemap, sans menu.
export const metadata: Metadata = {
  title: "Architecte d'intérieur à Paris | Supra Studio",
  description:
    "Architecte d'intérieur à Paris et proche banlieue : rénovation complète d'appartements, de maisons et de locaux professionnels, de la conception au suivi de chantier.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: null },
};

// Projets : plusieurs vues par projet (défilement horizontal), avec une fiche courte.
// Brasserie : uniquement des vues intérieures (le nom et l'adresse du lieu sont confidentiels).
const PROJECTS = [
  {
    name: "Maison Kléber",
    place: "Bordeaux",
    text: "Un ancien garage transformé en maison familiale, organisée autour d'un grand escalier qui distribue la lumière.",
    facts: ["120 m²", "Transformation complète", "Mobilier sur mesure"],
    images: [
      { src: "/assets/images/maison-kleber-bordeaux-facade-jour.jpg", alt: "Façade sur rue de la Maison Kléber" },
      { src: "/assets/images/maison-kleber-bordeaux-salon-cuisine-ouverte.jpg", alt: "Séjour et cuisine ouverte" },
      { src: "/assets/images/maison-kleber-bordeaux-cuisine-bois.jpg", alt: "Cuisine en bois" },
      { src: "/assets/images/maison-kleber-bordeaux-chambre-claustra.jpg", alt: "Chambre ouverte par un claustra en bois" },
      { src: "/assets/images/maison-kleber-bordeaux-chambre-toiture.jpg", alt: "Chambre sous la toiture, éclairée par une fenêtre de toit" },
      { src: "/assets/images/maison-kleber-bordeaux-salle-de-bain-double-vasque.jpg", alt: "Salle de bain avec double vasque" },
      { src: "/assets/images/maison-kleber-bordeaux-facade-nuit.jpg", alt: "Façade de la Maison Kléber à la tombée de la nuit" },
    ],
  },
  {
    name: "Brasserie",
    place: "Paris, Rive Gauche",
    text: "Réhabilitation d'une brasserie des années 1970 : plafonds sculptés, miroirs fumés et carreaux d'origine préservés.",
    facts: ["205 m²", "Réhabilitation", "Patrimoine préservé"],
    images: [
      { src: "/assets/images/brasserie-paris-bar-comptoir.jpg", alt: "Bar et comptoir de la brasserie" },
      { src: "/assets/images/brasserie-paris-salle-restaurant-renovee.jpg", alt: "Salle de restaurant rénovée" },
      { src: "/assets/images/brasserie-paris-comptoir-detail.jpg", alt: "Détail du comptoir et des matériaux" },
    ],
  },
  {
    name: "Casa Duy",
    place: "Rome",
    text: "Rénovation complète d'un appartement : espaces de vie décloisonnés, bibliothèque sur mesure, bois et tons crème.",
    facts: ["81 m²", "Rénovation complète", "Bibliothèque sur mesure"],
    images: [
      { src: "/assets/images/casa-duy-rome-renovation-appartement-salon.jpg", alt: "Séjour de Casa Duy" },
      { src: "/assets/images/casa-duy-rome-bibliotheque-sur-mesure.jpg", alt: "Bibliothèque sur mesure" },
    ],
  },
];

const REVIEWS = [
  {
    author: "Henri",
    context: "Avis Google",
    quote:
      "Ils ont su imaginer une maison dans laquelle nous nous projetons pleinement.",
  },
  {
    author: "Pierre",
    context: "Avis Google",
    quote:
      "Paul et Béatrice se distinguent par leur créativité, leur rigueur et leur grande attention aux détails.",
  },
  {
    author: "Maria",
    context: "Avis Google",
    quote:
      "Un studio d'architecture très sérieux. Ils allient une grande sensibilité esthétique à un vrai soin du détail et des matériaux.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Visite et faisabilité",
    text: "Un échange téléphonique, puis une visite sur place offerte et sans engagement. Si le projet le justifie, une étude de faisabilité.",
  },
  {
    n: "02",
    title: "Conception et démarches",
    text: "Plans, perspectives 3D, matériaux, mobilier sur mesure. Nous préparons les autorisations et consultons les entreprises.",
  },
  {
    n: "03",
    title: "Suivi de chantier",
    text: "Nous coordonnons les artisans, suivons planning et budget, et contrôlons la qualité jusqu'à la réception.",
  },
];

// Questions fréquentes (accordéon sans JavaScript, balises <details>)
const FAQ = [
  {
    q: "La première visite est-elle vraiment gratuite ?",
    a: "Oui. Nous venons voir votre bien, écoutons vos envies et vos contraintes, et vous donnons un premier avis sur ce qui est possible. Elle est offerte et ne vous engage à rien.",
  },
  {
    q: "Comment sont calculés vos honoraires ?",
    a: "Ils dépendent de l'ampleur du projet et de la mission choisie (conception seule, ou conception et suivi de chantier). Après la visite, vous recevez un devis forfaitaire clair, avant tout engagement.",
  },
  {
    q: "Quel budget de travaux prévoir ?",
    a: "Tout dépend de la surface, de l'état du bien et des finitions souhaitées. Nous vous donnons une première fourchette dès la visite, puis l'étude de faisabilité permet de chiffrer précisément votre projet avant de vous lancer.",
  },
  {
    q: "Combien de temps dure un projet ?",
    a: "La conception et les démarches prennent généralement quelques semaines, puis vient le chantier, dont la durée dépend de l'ampleur des travaux. Nous établissons un planning dès la phase de conception et le suivons jusqu'à la réception.",
  },
  {
    q: "Faut-il des autorisations pour faire des travaux ?",
    a: "Certains travaux nécessitent l'accord de la copropriété (parties communes, murs porteurs) ou une déclaration en mairie (façade, fenêtres). Nous identifions ces démarches dès le départ et préparons les dossiers pour vous.",
  },
  {
    q: "Travaillez-vous avec vos propres artisans ?",
    a: "Nous consultons plusieurs entreprises qualifiées et vous aidons à comparer leurs devis. Vous signez directement avec elles, et nous coordonnons et contrôlons le chantier pour vous.",
  },
];

const AREAS = [
  "Paris",
  "Neuilly-sur-Seine",
  "Boulogne-Billancourt",
  "Levallois-Perret",
  "Puteaux",
  "Vincennes",
  "Saint-Mandé",
];

export default function VotreProjetPage() {
  return (
    <div className="lp">
      <main>
        {/* ---------- Hero plein écran : même photo que la page d'accueil ---------- */}
        <section className="lp-hero">
          <div className="lp-hero-media">
            <img
              src="/assets/images/architecte-interieur-paris-salon-renove.jpg"
              alt="Salon d'un appartement parisien rénové"
              fetchPriority="high"
            />
          </div>

          <header className="lp-header">
            <img
              className="lp-logo"
              src="/assets/icons/logo-supra-studio-architecte-interieur-paysagiste.svg"
              alt="Supra Studio"
            />
            <PhoneLink className="lp-header-call" ariaLabel="Appeler Supra Studio" location="entete">
              Appeler
            </PhoneLink>
          </header>

          <div className="lp-hero-content">
            <p className="lp-eyebrow">Architecture intérieure et paysage</p>
            <h1>Architecte d&apos;intérieur à&nbsp;Paris</h1>
            <div className="lp-hero-foot">
              <div>
                <p className="lp-lead">
                  Rénovation complète d&apos;appartements, de maisons et de locaux professionnels,
                  de la conception au suivi de chantier.
                </p>
                <ul className="lp-proofs">
                  <li>
                    <strong>5,0 ★</strong> sur Google
                  </li>
                  <li>Visite sur place offerte</li>
                  <li>Rappel {CALLBACK_PROMISE.replace(", du lundi au vendredi", "")}</li>
                </ul>
              </div>
              <a href="#formulaire" className="lp-hero-cta" data-track-cta="hero">
                Décrire mon projet
              </a>
            </div>
          </div>
        </section>

        {/* ---------- Bandeau formulaire, sur toute la largeur ---------- */}
        <section className="lp-form-band" id="formulaire">
          <div className="lp-wrap lp-form-band-inner">
            <div className="lp-form-band-text">
              <p className="lp-label">Votre projet</p>
              <h2>Parlons de votre projet</h2>
              <p>
                Trois questions, puis vos coordonnées. Visite sur place offerte, rappel{" "}
                {CALLBACK_PROMISE}.
              </p>
              <p className="lp-form-band-call">
                Vous préférez appeler ?{" "}
                <PhoneLink className="lp-inline-call" location="bandeau_formulaire">
                  Appelez-nous
                </PhoneLink>
              </p>
            </div>
            <LeadForm />
          </div>
        </section>

        {/* ---------- Offre de premier contact (ancre #offre, utilisée par un lien annexe Google Ads) ---------- */}
        <section className="lp-section lp-offer" id="offre">
          <div className="lp-wrap lp-offer-inner">
            <div>
              <p className="lp-label">Premier rendez-vous</p>
              <h2>Une visite sur place, offerte et sans engagement</h2>
            </div>
            <div>
              <p>
                Nous venons voir votre bien, écoutons vos envies et vos contraintes, et vous donnons
                un premier avis sur ce qui est possible. Vous repartez avec une idée claire de la
                suite, que vous travailliez ensuite avec nous ou non.
              </p>
              <p className="lp-offer-types">
                Appartements, duplex, maisons de ville, villas, locaux commerciaux, cabinets médicaux
                et paramédicaux.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- Projets : un diaporama pleine largeur par projet, empilés ---------- */}
        <section className="lp-section lp-projects-section" id="realisation">
          <div className="lp-wrap">
            <p className="lp-label">Nos projets en cours</p>
            <h2>Des espaces qui élèvent le quotidien</h2>
            <p className="lp-section-intro">
              Perspectives de conception de projets actuellement à l&apos;étude.
            </p>
          </div>
          <div className="lp-sliders">
            {PROJECTS.map((p, i) => (
              <Gallery
                key={p.name}
                index={i}
                name={p.name}
                place={p.place}
                text={p.text}
                facts={p.facts}
                images={p.images}
              />
            ))}
          </div>
        </section>

        {/* ---------- Appel à l'action intermédiaire ---------- */}
        <section className="lp-mid-cta">
          <div className="lp-wrap lp-mid-cta-inner">
            <p className="lp-label">Votre projet</p>
            <h2>Un projet de rénovation en tête&nbsp;?</h2>
            <p className="lp-mid-cta-text">
              Visite sur place offerte et sans engagement. Rappel {CALLBACK_PROMISE}.
            </p>
            <div className="lp-mid-cta-actions">
              <a href="#formulaire" className="lp-btn lp-btn-solid" data-track-cta="apres_projets">
                Décrire mon projet
              </a>
              <PhoneLink className="lp-btn lp-btn-ghost" location="apres_projets">
                Appeler
              </PhoneLink>
            </div>
          </div>
        </section>

        {/* ---------- Pourquoi Supra Studio ---------- */}
        <section className="lp-section lp-duo">
          <div className="lp-wrap lp-duo-inner">
            <div className="lp-duo-img">
              <img
                src="/assets/images/paul-beatrice-fondateurs-supra-studio.jpg"
                alt="Paul Cohen et Beatrice Congiu, fondateurs de Supra Studio"
                loading="lazy"
              />
            </div>
            <div>
              <p className="lp-label">Le studio</p>
              <h2>Un seul interlocuteur, une vision d&apos;ensemble</h2>
              <p>
                La plupart des projets obligent à coordonner architecte, décorateur, paysagiste et
                menuisier. Chez Supra Studio, tout est pensé ensemble, par la même équipe.
              </p>
              <ul className="lp-duo-list">
                <li>
                  <strong>Paul Cohen</strong>, architecte d&apos;intérieur et paysagiste concepteur
                  (ENSAP Bordeaux).
                </li>
                <li>
                  <strong>Beatrice Congiu</strong>, architecte diplômée de La Sapienza (Rome),
                  HMONP.
                </li>
                <li>Assurés RC pro et décennale (MAF).</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- Méthode ---------- */}
        <section className="lp-section" id="methode">
          <div className="lp-wrap">
            <p className="lp-label">Notre méthode</p>
            <h2>Trois étapes, un projet maîtrisé</h2>
            <ol className="lp-steps">
              {STEPS.map((s) => (
                <li key={s.n}>
                  <span className="lp-step-n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Avis ---------- */}
        <section className="lp-section lp-reviews">
          <div className="lp-wrap">
            <p className="lp-label">Avis clients</p>
            <h2>
              5,0 ★ sur Google
            </h2>
            <div className="lp-reviews-grid">
              {REVIEWS.map((r) => (
                <figure className="lp-review" key={r.author}>
                  <p className="lp-stars" aria-label="5 étoiles sur 5">
                    ★★★★★
                  </p>
                  <blockquote>{r.quote}</blockquote>
                  <figcaption>
                    <strong>{r.author}</strong> · {r.context}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Questions fréquentes ---------- */}
        <section className="lp-section lp-faq" id="faq">
          <div className="lp-wrap lp-faq-inner">
            <div>
              <p className="lp-label">Questions fréquentes</p>
              <h2>Avant de vous lancer</h2>
            </div>
            <div className="lp-faq-list">
              {FAQ.map((f) => (
                <details key={f.q} className="lp-faq-item">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Zone + appel final ---------- */}
        <section className="lp-section lp-final">
          <div className="lp-wrap lp-final-inner">
            <p className="lp-label">Zone d&apos;intervention</p>
            <h2>Un projet à Paris ou en proche banlieue ?</h2>
            <p className="lp-areas">{AREAS.map((a) => a.replace(/-/g, "\u2011")).join(" · ")}</p>
            <div className="lp-final-actions">
              <a href="#formulaire" className="lp-btn lp-btn-solid" data-track-cta="section_finale">
                Décrire mon projet
              </a>
              <PhoneLink className="lp-btn lp-btn-ghost" location="section_finale">
                Appeler
              </PhoneLink>
            </div>
            <p className="lp-final-note">Rappel {CALLBACK_PROMISE}.</p>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <p>© {new Date().getFullYear()} Supra Studio · SARL · 14 rue des Fonds Verts, 75012 Paris</p>
        <p>
          <a href="/mentions-legales">Mentions légales</a> ·{" "}
          <a href="/politique-confidentialite">Politique de confidentialité</a>
        </p>
      </footer>

      {/* Barre d'action fixe, sur mobile uniquement */}
      <StickyBar />

      {/* Suivi GA4 du parcours (formulaire vu, défilement, boutons) */}
      <LandingTracker />
    </div>
  );
}
