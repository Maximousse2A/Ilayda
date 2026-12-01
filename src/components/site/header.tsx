"use client";

import { useEffect, useState } from "react";
import { artist, navLinks } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.35);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Calque en mode « différence » : reste lisible sur fond clair comme sur fond noir. */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-4 text-white mix-blend-difference md:px-6 md:pt-6">
        <div className="flex items-start justify-between gap-6">
          <a
            href="#top"
            className={cn(
              "font-display text-[28px] leading-none font-semibold tracking-[-0.04em] transition-all duration-500 md:text-[34px]",
              scrolled ? "pointer-events-auto translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
            )}
          >
            {artist.name.toUpperCase()}
          </a>

          <div className="flex items-start gap-16 pr-16">
            <dl className="hidden gap-16 md:flex">
              <div>
                <dt className="label opacity-60">Basée à :</dt>
                <dd className="label">{artist.city}, France</dd>
              </div>
              <div>
                <dt className="label opacity-60">Ateliers :</dt>
                <dd className="label">Sur inscription</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <div className="fixed top-4 right-4 z-50 md:top-6 md:right-6">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 place-items-center bg-ink text-paper ring-1 ring-paper/20 transition-colors hover:bg-ink/80"
        >
          <span className="relative block h-2.5 w-4">
            <span
              className={cn(
                "absolute top-0 left-0 h-px w-4 bg-current transition-all duration-300",
                open && "top-1/2 rotate-45",
              )}
            />
            <span
              className={cn(
                "absolute bottom-0 left-0 h-px w-4 bg-current transition-all duration-300",
                open && "bottom-1/2 -rotate-45",
              )}
            />
          </span>
        </button>

        <nav
          id="menu"
          className={cn(
            "absolute top-12 right-0 w-[min(80vw,280px)] origin-top-right bg-ink p-2 text-paper transition-all duration-300",
            open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
          )}
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between px-3 py-3 font-display text-2xl font-semibold tracking-[-0.03em] transition-colors hover:bg-paper/10"
                >
                  {link.label}
                  <span aria-hidden className="label text-paper/50">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={artist.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 block bg-paper px-3 py-3 text-center label text-ink transition-opacity hover:opacity-80"
          >
            @{artist.instagram}
          </a>
        </nav>
      </div>
    </>
  );
}
