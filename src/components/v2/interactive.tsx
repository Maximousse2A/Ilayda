"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/* Mot du hero qui change, avec un fondu flou comme sur opalhaus. */
export function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <span className="relative inline-block">
      <span key={i} className="v2-blur-in inline-block">
        {words[i]}
      </span>
    </span>
  );
}

/* Texte qui s'éclaire mot par mot quand on fait défiler la page. */
export function ScrollHighlight({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(0);
  const words = text.split(" ");

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const lit = Math.round(progress * words.length);
  return (
    <p ref={ref} className={className}>
      {words.map((w, idx) => (
        <span key={idx} className={cn("transition-colors duration-300", idx < lit ? "text-[#0a0a0a]" : "text-[#0a0a0a]/20")}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

/* Liste des ateliers : l'image à droite suit la ligne survolée. */
export type OfferRow = { index: string; title: string; text: string; image: string };

export function OfferList({ rows, ctaHref }: { rows: OfferRow[]; ctaHref: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <ul className="border-t border-white/15">
        {rows.map((row, i) => (
          <li key={row.index} className="border-b border-white/15">
            <a
              href={ctaHref}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[3.5rem_1fr_auto] items-center gap-4 py-6 md:grid-cols-[5rem_1fr_auto] md:py-7"
            >
              <span className={cn("text-2xl font-medium transition-colors md:text-[32px]", active === i ? "text-white" : "text-white/40")}>
                {row.index}
              </span>
              <span>
                <span className={cn("block text-2xl font-semibold tracking-[-0.02em] transition-colors md:text-[32px]", active === i ? "text-white" : "text-white/70")}>
                  {row.title}
                </span>
                <span
                  className={cn(
                    "grid text-base leading-relaxed text-white/60 transition-all duration-500",
                    active === i ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <span className="overflow-hidden">{row.text}</span>
                </span>
              </span>
              <span
                aria-hidden
                className={cn(
                  "grid size-10 place-items-center rounded-full transition-all duration-300",
                  active === i ? "-rotate-45 bg-[var(--v2-accent)] text-white" : "bg-white text-[#0a0a0a]",
                )}
              >
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block">
        {rows.map((row, i) => (
          <Image
            key={row.image + i}
            src={row.image}
            alt=""
            fill
            sizes="40vw"
            className={cn("object-cover transition-all duration-700", active === i ? "scale-100 opacity-100" : "scale-105 opacity-0")}
          />
        ))}
      </div>
    </div>
  );
}
