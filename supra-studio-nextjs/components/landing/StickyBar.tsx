"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/landing";

// Barre d'action fixe en bas de l'écran (mobile uniquement, voir landing.css).
// Un seul bouton : « Être rappelé » (mène au formulaire). Aucun appel téléphonique n'est proposé.
// Elle n'apparaît que lorsque le bouton de l'en-tête (en haut de la page) et le formulaire ne
// sont plus visibles à l'écran : inutile de dupliquer les boutons tant que celui du haut se voit.
// Tant que le bandeau cookies est affiché, la barre se place juste au-dessus pour ne pas
// être masquée (le bandeau est translucide et recouvrirait les boutons).
export default function StickyBar() {
  const [offset, setOffset] = useState(0);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // La barre n'apparaît que si ni le bouton de l'en-tête ni le formulaire ne sont visibles :
    // sinon, elle doublerait le vrai bouton d'envoi (« Être rappelé » du formulaire).
    const targets = [
      document.querySelector<HTMLElement>(".lp-header-call"),
      document.querySelector<HTMLElement>(".lp-form"),
    ].filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0 || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target, entry.isIntersecting));
        setShown(!targets.some((el) => visible.get(el)));
      },
      { threshold: 0 }
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    function measure() {
      const banner = document.querySelector<HTMLElement>(".cookie-banner");
      setOffset(banner ? banner.offsetHeight : 0);
    }
    measure();
    const mo = new MutationObserver(measure);
    mo.observe(document.body, { childList: true });
    window.addEventListener("resize", measure);
    window.addEventListener("supra-consent", measure);
    return () => {
      mo.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("supra-consent", measure);
    };
  }, []);

  return (
    <div
      className={`lp-sticky${shown ? " is-shown" : ""}`}
      style={{ bottom: offset }}
      aria-hidden={!shown}
    >
      <a
        href="#formulaire"
        className="lp-sticky-form"
        onClick={() => trackEvent("lp_cta_click", { location: "barre_mobile" })}
      >
        Être rappelé
      </a>
    </div>
  );
}
