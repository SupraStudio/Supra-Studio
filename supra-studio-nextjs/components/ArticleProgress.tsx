"use client";

import { useEffect, useRef } from "react";

// Fine barre de progression de lecture en haut de l'écran (bleu Majorelle).
// Calculée sur la hauteur du texte de l'article (.ja-main), pas sur toute la page.
export default function ArticleProgress() {
  const bar = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const main = document.querySelector<HTMLElement>(".ja-main");
      if (!main || !bar.current) return;
      const rect = main.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const done = -rect.top + window.innerHeight * 0.2;
      const p = Math.min(1, Math.max(0, total > 0 ? done / total : 0));
      bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="ja-progress" aria-hidden="true">
      <i ref={bar as React.RefObject<HTMLElement>} />
    </div>
  );
}
