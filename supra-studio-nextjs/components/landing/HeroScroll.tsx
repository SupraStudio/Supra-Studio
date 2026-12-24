"use client";

import { useEffect } from "react";

// Effet de défilement du hero (ordinateur uniquement, hors « réduire les animations ») :
// pendant les premiers défilements, l'écran d'accueil reste épinglé, le texte s'efface et la carte
// du formulaire s'élargit jusqu'à occuper toute la largeur de la page. Le formulaire reste le même
// élément : ce qui a été saisi n'est jamais perdu. Le CSS (landing.css) lit la variable --p (0 à 1).
// Sur mobile, tablette et avec « réduire les animations », rien ne change : --p reste à 0.
const DESKTOP = "(min-width: 961px) and (prefers-reduced-motion: no-preference)";
const SPAN = 0.7; // l'élargissement se termine après 70 % de la hauteur d'écran défilée
const STOP = 0.75; // position (en hauteur d'écran) où les boutons « Estimation gratuite » ramènent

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
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; // easeInOutCubic
      hero!.style.setProperty("--p", e.toFixed(4));
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(update);
    }
    // Sur ordinateur, les boutons qui mènent au formulaire ramènent à l'écran épinglé,
    // où la carte est grande ouverte (le formulaire n'est plus à sa place d'origine plus bas).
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
