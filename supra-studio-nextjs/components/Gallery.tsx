"use client";

import { useRef } from "react";

// Galerie d'un projet : défilement horizontal au doigt (mobile) ou avec les flèches (ordinateur).
export default function Gallery({
  name,
  images,
}: {
  name: string;
  images: { src: string; alt: string }[];
}) {
  const ref = useRef<HTMLDivElement>(null);

  function go(dir: 1 | -1) {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  }

  return (
    <div className="lp-gallery-wrap">
      <div
        ref={ref}
        className="lp-gallery"
        tabIndex={0}
        aria-label={`${name} : ${images.length} vues, faire défiler horizontalement`}
      >
        {images.map((im) => (
          <div className="lp-project-img" key={im.src}>
            <img src={im.src} alt={im.alt} loading="lazy" />
          </div>
        ))}
      </div>
      <button type="button" className="lp-gallery-btn lp-gallery-prev" onClick={() => go(-1)} aria-label="Vue précédente">
        ←
      </button>
      <button type="button" className="lp-gallery-btn lp-gallery-next" onClick={() => go(1)} aria-label="Vue suivante">
        →
      </button>
    </div>
  );
}
