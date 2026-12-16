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

const TOTAL = FORM_STEPS.length + 1; // questions + coordonnées

export default function LeadForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [gclid, setGclid] = useState("");
  const headingRef = useRef<HTMLParagraphElement>(null);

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

  // Accessibilité : focus sur la nouvelle question à chaque étape
  useEffect(() => {
    if (step > 0) headingRef.current?.focus();
    // Suivi : arrivée sur l'étape des coordonnées
    if (step === FORM_STEPS.length) trackEventOnce("lp_contact_view");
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

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);

    const prenom = String(data.get("prenom") || "").trim();
    const telephone = String(data.get("telephone") || "").trim();
    const email = String(data.get("email") || "").trim();
    // Le code postal n'est plus demandé (déc. 2026) : la clé part quand même, vide,
    // pour ne pas décaler les colonnes de la Google Sheet ni le transfert vers le Cockpit.
    const code_postal = "";

    if (!prenom || !telephone) {
      trackEvent("lp_form_error", { error_type: "champs_vides" });
      setError("Merci d'indiquer votre prénom et votre téléphone.");
      return;
    }
    if (telephone.replace(/[^\d]/g, "").length < 9) {
      trackEvent("lp_form_error", { error_type: "telephone" });
      setError("Le numéro de téléphone semble incomplet.");
      return;
    }
    // Email facultatif : on ne vérifie que son format s'il est renseigné
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      trackEvent("lp_form_error", { error_type: "email" });
      setError("L'adresse email semble incomplète.");
      return;
    }

    setError("");
    setSending(true);

    const payload = new URLSearchParams({
      prenom,
      telephone,
      email,
      code_postal,
      // La question « propriétaire » n'est plus posée (déc. 2026) : le champ part toujours,
      // avec une valeur vide, pour conserver les colonnes de la Google Sheet et du Cockpit.
      proprietaire: answers.proprietaire || "",
      type_bien: answers.type_bien || "",
      projet: answers.projet || "",
      budget: answers.budget || "",
      delai: answers.delai || "",
      page: window.location.href,
      gclid,
      website: String(data.get("website") || ""),
      date: new Date().toISOString(),
    });

    try {
      // no-cors : Apps Script ne renvoie pas d'en-têtes CORS ; la réponse est opaque,
      // mais la demande est bien reçue et enregistrée.
      await fetch(LEADS_ENDPOINT, { method: "POST", mode: "no-cors", body: payload });
    } catch {
      trackEvent("lp_form_error", { error_type: "connexion" });
      setSending(false);
      setError("La connexion a échoué. Réessayez, ou appelez-nous directement.");
      return;
    }

    // Suivi : demande envoyée (événement GA4 recommandé, sans aucune donnée personnelle)
    trackEvent("generate_lead", { form: "votre-projet" });

    try {
      window.sessionStorage.setItem(
        SS_LEAD,
        JSON.stringify({ prenom, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}` })
      );
    } catch {
      // sans sessionStorage, la page merci s'affiche quand même
    }
    router.push(THANKS_PATH);
  }

  const current = FORM_STEPS[step];
  const progress = Math.round(((step + 1) / TOTAL) * 100);

  return (
    <div className="lp-form">
      <div className="lp-form-top">
        <p className="lp-form-kicker">Votre demande</p>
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
            <p className="lp-reassure">3 questions · 1 minute · Gratuit et sans engagement</p>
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
        <form className="lp-step lp-contact" onSubmit={submit} noValidate>
          <p className="lp-question" tabIndex={-1} ref={headingRef}>
            Dernière étape : où vous rappeler ?
          </p>
          <p className="lp-reassure">
            Un architecte vous rappelle pour parler de votre projet ({CALLBACK_PROMISE}). Aucun
            démarchage.
          </p>
          <label>
            <span>Prénom</span>
            <input name="prenom" type="text" autoComplete="given-name" required />
          </label>
          <label>
            <span>Téléphone</span>
            <input name="telephone" type="tel" autoComplete="tel" inputMode="tel" required />
          </label>
          <label>
            <span>
              Email <em className="lp-optional">(facultatif)</em>
            </span>
            <input name="email" type="email" autoComplete="email" inputMode="email" />
          </label>

          {/* Champ anti-spam invisible : les robots le remplissent, pas les humains */}
          <div className="lp-hp" aria-hidden="true">
            <label>
              Site web
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          {error && (
            <p className="lp-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="lp-submit" disabled={sending}>
            {sending ? "Envoi en cours…" : "Être rappelé"}
          </button>
          <p className="lp-legal">
            Vos informations servent uniquement à vous recontacter au sujet de votre projet.{" "}
            <a href="/politique-confidentialite" target="_blank" rel="noopener">
              Politique de confidentialité
            </a>.
          </p>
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
