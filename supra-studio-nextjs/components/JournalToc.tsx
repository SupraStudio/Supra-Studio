"use client";

import { useEffect, useState } from "react";

// Sommaire de l'article : liste numérotée à gauche (sticky sur grand écran), repliable sur mobile.
// La section en cours de lecture est mise en évidence au fil du scroll.
export default function JournalToc({
  items,
  label,
}: {
  items: { id: string; label: string }[];
  label: string;
}) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const targets = items
      .map((it) => document.getElementById(it.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!targets.length) return;
    // Zone de lecture : le tiers supérieur de l'écran, sous l'en-tête.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav className="ja-toc" aria-label={label}>
      <button
        type="button"
        className="ja-toc-toggle"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{label}</span>
        <i className={`ja-toc-chev${open ? " is-open" : ""}`} aria-hidden="true" />
      </button>
      <p className="ja-toc-label">{label}</p>
      <ol className={`ja-toc-list${open ? " is-open" : ""}`}>
        {items.map((it, i) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              className={active === it.id ? "is-active" : undefined}
              onClick={() => setOpen(false)}
            >
              <span className="ja-toc-n">{String(i + 1).padStart(2, "0")}</span>
              <span>{it.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
