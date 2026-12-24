"use client";

import { useEffect } from "react";

// Effet de défilement du hero (ordinateur uniquement, hors « réduire les animations ») :
// en défilant, la carte du formulaire s'élargit jusqu'à la pleine largeur et descend pour
// chevaucher le bas de la photo, sur le fond beige ; le texte du hero s'efface.
// Aucun écran n'est épinglé : le mouvement suit directement le défilement. Le formulaire reste le
// même élément : ce qui a été saisi n'est jamais perdu. Le CSS (landing.css) lit la variable --p
// (0 à 1). Sur mobile, tablette et avec « réduire les animations », --p reste à 0.
const DESKTOP = "(min-width: 961px) and (prefers-reduced-motion: no-preference)";
const SPAN = 0.5; // l'élargissement se termine après 50 % de la hauteur d'écran défilée
const STOP = 0.5; // position (en hauteur d'écran) où les boutons « Estimation gratuite » ramènent

export default function HeroScroll() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".lp-hero");
    if (!hero) return;
    const mq = window.matchMedia(DESKTOP);
    let raf = 0;

    function update() {
      raf = 0;
      if (!mq.matches) {
        hero!.style.setProperty("--p", "0");
        return;
      }
      const t = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * SPAN)));
      const e = t * t * (3 - 2 * t); // smoothstep : départ et arrivée en douceur
      hero!.style.setProperty("--p", e.toFixed(4));
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(update);
    }
    // Sur ordinateur, les boutons qui mènent au formulaire ramènent à la carte grande ouverte,
    // où la carte est grande ouverte sur la limite de la photo.
    function onClick(e: MouseEvent) {
      const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href="#formulaire"]');
      if (!a || !mq.matches) return;
      e.preventDefault();
      window.scrollTo({ top: window.innerHeight * STOP, behavior: "smooth" });
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    mq.addEventListener("change", schedule);
    document.addEventListener("click", onClick);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mq.removeEventListener("change", schedule);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
