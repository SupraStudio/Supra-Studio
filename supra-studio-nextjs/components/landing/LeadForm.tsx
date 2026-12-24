"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CALLBACK_PROMISE,
  FORM_STEPS,
  LEADS_ENDPOINT,
  SS_GCLID,
  SS_LEAD,
  THANKS_PATH,
  trackEvent,
  trackEventOnce,
} from "@/lib/landing";

type Answers = Record<string, string>;

// Parcours en 6 écrans (déc. 2026) :
//   0-1  questions à réponses (propriétaire, projet)   -> FORM_STEPS
//   2    surface en m² (champ libre)
//   3-5  coordonnées, un champ par écran : prénom et nom, téléphone, e-mail
const CHOICES = FORM_STEPS.length;
const SURFACE_STEP = CHOICES;
const NAME_STEP = CHOICES + 1;
const PHONE_STEP = CHOICES + 2;
const EMAIL_STEP = CHOICES + 3;
const TOTAL = EMAIL_STEP + 1;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LeadForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [surface, setSurface] = useState("");
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // champ anti-spam
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [gclid, setGclid] = useState("");
  const headingRef = useRef<HTMLParagraphElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Récupère le gclid ajouté par Google Ads dans l'URL, et le garde pour la session
  useEffect(() => {
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("gclid") || "";
      if (fromUrl) window.sessionStorage.setItem(SS_GCLID, fromUrl);
      setGclid(fromUrl || window.sessionStorage.getItem(SS_GCLID) || "");
    } catch {
      // sessionStorage indisponible : on se contente de l'URL
    }
  }, []);

  // Accessibilité : focus sur le champ (ou la question) à chaque étape, sans faire défiler la page
  useEffect(() => {
    if (step > 0) {
      const target = inputRef.current ?? headingRef.current;
      target?.focus({ preventScroll: true });
    }
    // Suivi : arrivée sur l'étape des coordonnées
    if (step === NAME_STEP) trackEventOnce("lp_contact_view");
  }, [step]);

  function choose(field: string, value: string) {
    // Suivi : première réponse = formulaire commencé, puis chaque réponse donnée
    if (step === 0) trackEventOnce("lp_form_start");
    trackEvent("lp_form_step", { step_number: step + 1, step_name: field, answer: value });
    setAnswers((a) => ({ ...a, [field]: value }));
    setStep((s) => s + 1);
  }

  function back() {
    trackEvent("lp_form_back", { step_number: step + 1 });
    setError("");
    setStep((s) => Math.max(0, s - 1));
  }

  function fail(type: string, message: string) {
    trackEvent("lp_form_error", { error_type: type });
    setError(message);
  }

  async function send() {
    const cleanSurface = surface.trim().replace(/\s*m(²|2)?\s*$/i, "");
    const fullName = nom.trim().replace(/\s+/g, " ");

    setError("");
    setSending(true);

    const payload = new URLSearchParams({
      // « Prénom Nom » est saisi dans un seul champ : il part dans la colonne « prenom ».
      prenom: fullName,
      telephone: telephone.trim(),
      email: email.trim(),
      // Le code postal n'est plus demandé : la clé part quand même, vide,
      // pour ne pas décaler les colonnes de la Google Sheet ni le transfert vers le Cockpit.
      code_postal: "",
      proprietaire: answers.proprietaire || "",
      // « type de bien » et « délai » ne sont plus demandés : champs vides conservés.
      // La surface part sous sa propre clé « surface » ET, en filet de sécurité, dans
      // « type_bien » tant que la colonne « surface » n'existe pas dans le script Apps Script.
      type_bien: cleanSurface ? `Surface : ${cleanSurface} m²` : "",
      surface: cleanSurface,
      projet: answers.projet || "",
      budget: "",
      delai: "",
      page: window.location.href,
      gclid,
      website,
      date: new Date().toISOString(),
    });

    try {
      // no-cors : Apps Script ne renvoie pas d'en-têtes CORS ; la réponse est opaque,
      // mais la demande est bien reçue et enregistrée.
      await fetch(LEADS_ENDPOINT, { method: "POST", mode: "no-cors", body: payload });
    } catch {
      trackEvent("lp_form_error", { error_type: "connexion" });
      setSending(false);
      setError("La connexion a échoué. Merci de réessayer dans un instant.");
      return;
    }

    // Suivi : demande envoyée (événement GA4 recommandé, sans aucune donnée personnelle)
    trackEvent("generate_lead", { form: "votre-projet" });

    try {
      window.sessionStorage.setItem(
        SS_LEAD,
        JSON.stringify({
          prenom: fullName.split(" ")[0] || "",
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        })
      );
    } catch {
      // sans sessionStorage, la page merci s'affiche quand même
    }
    router.push(THANKS_PATH);
  }

  function next(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;

    if (step === SURFACE_STEP) {
      if (!/\d/.test(surface)) return fail("surface", "Merci d'indiquer la surface en m².");
      setError("");
      trackEvent("lp_form_step", { step_number: step + 1, step_name: "surface" });
      setStep(NAME_STEP);
      return;
    }
    if (step === NAME_STEP) {
      if (nom.trim().length < 2) return fail("nom", "Merci d'indiquer votre prénom et votre nom.");
      setError("");
      trackEvent("lp_contact_step", { step_number: step + 1, step_name: "nom" });
      setStep(PHONE_STEP);
      return;
    }
    if (step === PHONE_STEP) {
      if (telephone.replace(/[^\d]/g, "").length < 9)
        return fail("telephone", "Merci d'indiquer un numéro de téléphone valide.");
      setError("");
      trackEvent("lp_contact_step", { step_number: step + 1, step_name: "telephone" });
      setStep(EMAIL_STEP);
      return;
    }
    // Dernier écran : e-mail obligatoire, puis envoi
    if (!EMAIL_RE.test(email.trim())) return fail("email", "Merci d'indiquer une adresse e-mail valide.");
    void send();
  }

  const current = FORM_STEPS[step];
  const progress = Math.round(((step + 1) / TOTAL) * 100);
  const isContact = step >= NAME_STEP;

  return (
    <div className="lp-form">
      <div className="lp-form-top">
        <p className="lp-form-title">J&apos;estime mes travaux en 2&nbsp;min</p>
        <p className="lp-form-count">
          Étape {step + 1} / {TOTAL}
        </p>
      </div>
      <div
        className="lp-progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        aria-label="Progression du formulaire"
      >
        <span style={{ width: `${progress}%` }} />
      </div>

      {current ? (
        <div className="lp-step" key={current.field}>
          <p className="lp-question" tabIndex={-1} ref={headingRef}>
            {current.question}
          </p>
          {/* Ligne de réassurance, uniquement sur la première question */}
          {step === 0 && (
            <p className="lp-reassure">3 questions · 2 minutes · Gratuit et sans engagement</p>
          )}
          <div
            className={`lp-options${current.options.length <= 2 ? " lp-options-two" : ""}`}
            role="group"
            aria-label={current.question}
          >
            {current.options.map((opt) => (
              <button
                key={opt}
                type="button"
                className={`lp-option${answers[current.field] === opt ? " is-selected" : ""}`}
                onClick={() => choose(current.field, opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <form
          className="lp-step lp-single"
          key={step}
          onSubmit={next}
          noValidate
        >
          {step === SURFACE_STEP && (
            <>
              <label className="lp-question" htmlFor="lp-surface">
                Combien de m² ?
              </label>
              <div className="lp-field">
                <input
                  id="lp-surface"
                  ref={inputRef}
                  name="surface"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="Ex. 65"
                  value={surface}
                  onChange={(e) => {
                    setSurface(e.target.value);
                    setError("");
                  }}
                />
                <span className="lp-unit" aria-hidden="true">
                  m²
                </span>
              </div>
            </>
          )}

          {step === NAME_STEP && (
            <>
              <label className="lp-question" htmlFor="lp-nom">
                Comment vous appelez-vous ?
              </label>
              <div className="lp-field">
                <input
                  id="lp-nom"
                  ref={inputRef}
                  name="nom"
                  type="text"
                  autoComplete="name"
                  placeholder="Prénom Nom"
                  value={nom}
                  onChange={(e) => {
                    setNom(e.target.value);
                    setError("");
                  }}
                />
              </div>
            </>
          )}

          {step === PHONE_STEP && (
            <>
              <label className="lp-question" htmlFor="lp-tel">
                À quel numéro vous joindre ?
              </label>
              <div className="lp-field">
                <input
                  id="lp-tel"
                  ref={inputRef}
                  name="telephone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="Téléphone"
                  value={telephone}
                  onChange={(e) => {
                    setTelephone(e.target.value);
                    setError("");
                  }}
                />
              </div>
            </>
          )}

          {step === EMAIL_STEP && (
            <>
              <label className="lp-question" htmlFor="lp-mail">
                Où vous envoyer votre devis ?
              </label>
              <div className="lp-field">
                <input
                  id="lp-mail"
                  ref={inputRef}
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="E-mail"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                />
              </div>
              <p className="lp-reassure">
                Un architecte vous rappelle {CALLBACK_PROMISE}, pour préciser votre projet et vous
                transmettre votre devis. Aucun démarchage.
              </p>
            </>
          )}

          {/* Champ anti-spam invisible : les robots le remplissent, pas les humains */}
          {isContact && (
            <div className="lp-hp" aria-hidden="true">
              <label>
                Site web
                <input
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </label>
            </div>
          )}

          {error && (
            <p className="lp-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="lp-submit" disabled={sending}>
            {step === EMAIL_STEP ? (sending ? "Envoi en cours…" : "Obtenir mon devis") : "Continuer"}
          </button>

          {isContact && (
            <p className="lp-legal">
              Vos informations servent uniquement à vous recontacter au sujet de votre projet.{" "}
              <a href="/politique-confidentialite" target="_blank" rel="noopener">
                Politique de confidentialité
              </a>.
            </p>
          )}
        </form>
      )}

      {step > 0 && (
        <button type="button" className="lp-back" onClick={back}>
          ← Retour
        </button>
      )}
    </div>
  );
}
