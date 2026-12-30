"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { imgSize } from "@/lib/image-sizes";

type Img = { src: string; alt: string };

// Diaporama d'un projet : les perspectives, affichées en entier (jamais recadrées), défilent seules (fondu),
// avec flèches, points et balayage au doigt. Le texte du projet est posé sur l'image,
// comme dans le hero. Le défilement automatique s'arrête au survol, quand l'onglet est
// caché, et n'existe pas si le visiteur a demandé de réduire les animations.
export default function Gallery({
  index,
  name,
  place,
  text,
  facts,
  images,
  ratio,
}: {
  index: number;
  name: string;
  place: string;
  text: string;
  facts: string[];
  images: Img[];
  ratio: string;
}) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const touchX = useRef<number | null>(null);
  const n = images.length;

  const go = useCallback((dir: number) => setCurrent((c) => (c + dir + n) % n), [n]);

  // Ne défile que lorsque le projet est à l'écran
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((e) => setVisible(e[0]?.isIntersecting ?? false), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      if (!document.hidden) go(1);
    }, 5000);
    return () => window.clearInterval(t);
  }, [paused, visible, n, go]);

  const num = String(index + 1).padStart(2, "0");

  return (
    <article
      ref={rootRef}
      className="lp-slider"
      style={{ ["--ratio" as string]: ratio } as React.CSSProperties}
      aria-roledescription="carrousel"
      aria-label={`${name}, ${place}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        const start = touchX.current;
        touchX.current = null;
        if (start === null) return;
        const dx = e.changedTouches[0].clientX - start;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="lp-slider-media" style={{ aspectRatio: ratio }}>
        {images.map((im, i) => (
          <img {...imgSize(im.src)}
            key={im.src}
            src={im.src}
            alt={im.alt}
            loading={index === 0 && i === 0 ? "eager" : "lazy"}
            className={i === current ? "is-active" : undefined}
            aria-hidden={i !== current}
          />
        ))}
        {n > 1 && (
          <div className="lp-slider-dots" aria-hidden="true">
            {images.map((im, i) => (
              <span key={im.src} className={i === current ? "is-active" : undefined} />
            ))}
          </div>
        )}
      </div>

      <div className="lp-slider-content">
        <p className="lp-slider-eyebrow">
          Projet {num} · {place}
        </p>
        <h3>{name}</h3>
        <p className="lp-slider-text">{text}</p>
        <ul className="lp-slider-facts">
          {facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>

      {n > 1 && (
        <div className="lp-slider-controls">
          <button type="button" onClick={() => go(-1)} aria-label="Vue précédente">
            ←
          </button>
          <span className="lp-slider-count" aria-live="polite">
            {current + 1} / {n}
          </span>
          <button type="button" onClick={() => go(1)} aria-label="Vue suivante">
            →
          </button>
        </div>
      )}
    </article>
  );
}
