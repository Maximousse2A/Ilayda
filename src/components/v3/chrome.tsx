"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ───────── Scène (heure + pluie), mémorisée entre les visites ───────── */

export type TimeOfDay = "jour" | "crepuscule" | "nuit";
type Scene = { time: TimeOfDay; rain: boolean };
type SceneCtx = Scene & { setTime: (t: TimeOfDay) => void; setRain: (r: boolean) => void; go: (href: string) => void; setDarkHeader: (d: boolean) => void };

const Ctx = createContext<SceneCtx | null>(null);
export const useScene = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useScene hors de V3Chrome");
  return v;
};

const KEY = "ilayda-scene";

/* Liens « rideau » : le rideau descend, puis on change de page (la page suivante le relève). */
export function CurtainLink({ href, className, children, label }: { href: string; className?: string; children: ReactNode; label?: string }) {
  const { go } = useScene();
  return (
    <a
      href={href}
      aria-label={label}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        go(href);
      }}
    >
      {children}
    </a>
  );
}

const menuTags = [
  { href: "/proposition-3/a-propos", title: "À propos", sub: "Qui peint ici", img: "/ilayda/portrait-bougie.jpg", swing: "v3-swing-a" },
  { href: "/proposition-3/galerie", title: "Galerie", sub: "Les toiles", img: "/ilayda/oeuvre-bleu-blanc.jpg", swing: "v3-swing-b" },
  { href: "/proposition-3/atelier", title: "Atelier", sub: "Venir peindre", img: "/ilayda/oeuvre-jaune-vert.jpg", swing: "v3-swing-c" },
  { href: "/proposition-3/contact", title: "Contact", sub: "M'écrire", img: "/ilayda/oeuvre-bleu-orange.jpg", swing: "v3-swing-a" },
];

export function V3Chrome({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [scene, setScene] = useState<Scene>({ time: "jour", rain: false });
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState(false);
  const [curtain, setCurtain] = useState(false);
  const [darkHeader, setDarkHeader] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture unique au montage
      if (saved) setScene(JSON.parse(saved) as Scene);
    } catch {
      /* rien */
    }
  }, []);

  const persist = (next: Scene) => {
    setScene(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* rien */
    }
  };

  const go = useCallback(
    (href: string) => {
      setMenu(false);
      if (href === pathname) return;
      setCurtain(true);
      window.setTimeout(() => router.push(href), 550);
    },
    [pathname, router],
  );

  // Le rideau se relève quand la nouvelle page est affichée.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- synchronisation avec la navigation
    setCurtain(false);
    setDarkHeader(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  const isHome = pathname === "/proposition-3";
  const icon = scene.rain ? "🌧" : scene.time === "nuit" ? "☾" : scene.time === "crepuscule" ? "◐" : "☼";

  return (
    <Ctx.Provider value={{ ...scene, setTime: (time) => persist({ ...scene, time }), setRain: (rain) => persist({ ...scene, rain }), go, setDarkHeader }}>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between px-5 pt-4 md:px-10 md:pt-6">
        <CurtainLink
          href="/proposition-3"
          label="Retour à la façade"
          className={cn("v3-hand pointer-events-auto text-[34px] leading-none md:text-[42px]", menu || darkHeader || (isHome && scene.time === "nuit") ? "text-[#fdfaf3]" : "text-[#1d1d1b]")}
        >
          İlayda
        </CurtainLink>
        <div className={cn("v3-hand pointer-events-auto flex items-center gap-5 text-2xl md:gap-8 md:text-[28px]", menu || darkHeader || (isHome && scene.time === "nuit") ? "text-[#fdfaf3]" : "text-[#1d1d1b]")}>
          <button type="button" onClick={() => setMenu((v) => !v)} className={cn("cursor-pointer rounded-full px-3", menu && "ring-1 ring-current")}>
            {menu ? "Fermer" : "Menu"}
          </button>
          {isHome && !menu && (
            <div className="relative">
              <button
                type="button"
                aria-label="Changer l'heure et la météo"
                aria-expanded={panel}
                onClick={() => setPanel((v) => !v)}
                className="grid size-10 cursor-pointer place-items-center text-[26px]"
              >
                {icon}
              </button>
              {panel && (
                <div className="absolute top-12 right-0 w-56 rounded-xl bg-[#fdfaf3] p-4 text-[22px] text-[#1d1d1b] shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b]">
                  <p className="text-lg opacity-60">L&apos;heure</p>
                  <div className="mt-1 flex gap-2">
                    {(
                      [
                        ["jour", "Jour"],
                        ["crepuscule", "Soir"],
                        ["nuit", "Nuit"],
                      ] as const
                    ).map(([t, label]) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => persist({ ...scene, time: t })}
                        className={cn("cursor-pointer rounded-full px-2.5", scene.time === t && "bg-[#1d1d1b] text-[#fdfaf3]")}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-lg opacity-60">Le ciel</p>
                  <div className="mt-1 flex gap-2">
                    <button type="button" onClick={() => persist({ ...scene, rain: false })} className={cn("cursor-pointer rounded-full px-2.5", !scene.rain && "bg-[#1d1d1b] text-[#fdfaf3]")}>
                      Dégagé
                    </button>
                    <button type="button" onClick={() => persist({ ...scene, rain: true })} className={cn("cursor-pointer rounded-full px-2.5", scene.rain && "bg-[#1d1d1b] text-[#fdfaf3]")}>
                      Pluie
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Menu : étiquettes en carton suspendues à des ficelles */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-[#1f3fbf] transition-[clip-path] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)]",
          menu ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
        )}
        aria-hidden={!menu}
      >
        <nav className="group/menu mx-auto grid h-full max-w-6xl grid-cols-2 gap-x-6 px-6 md:grid-cols-4 md:gap-10 md:px-10">
          {menuTags.map((t, i) => (
            <div key={t.href} className={cn("relative flex flex-col items-center", i % 2 ? "pt-[22vh] md:pt-[26vh]" : "pt-[12vh] md:pt-[20vh]")}>
              <span className="absolute top-0 w-px bg-[#fdfaf3]/70" style={{ height: i % 2 ? "24vh" : "14vh" }} />
              <CurtainLink
                href={t.href}
                className={cn(
                  "v3-hand relative block w-full max-w-[220px] origin-top cursor-pointer rounded-md bg-[#c9965b] p-3 pb-5 text-center text-[#1d1d1b] shadow-[4px_4px_0_#1d1d1b] ring-2 ring-[#1d1d1b] transition-all duration-300 group-hover/menu:opacity-50 hover:!opacity-100 hover:bg-[#e2b277]",
                  menu && t.swing,
                )}
              >
                <span className="absolute -top-2 left-1/2 size-4 -translate-x-1/2 rounded-full bg-[#1d1d1b]" />
                <span className="relative mx-auto mt-3 block aspect-square w-3/4 -rotate-3 overflow-hidden bg-white p-1.5 ring-2 ring-[#1d1d1b]">
                  <span className="relative block size-full">
                    <Image src={t.img} alt="" fill sizes="160px" className="object-cover" />
                  </span>
                </span>
                <span className="mt-3 block text-[34px] leading-none">{t.title}</span>
                <span className="block text-xl opacity-70">{t.sub}</span>
              </CurtainLink>
            </div>
          ))}
        </nav>
      </div>

      {/* Rideau de transition entre les pièces */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none fixed inset-0 z-[70] flex flex-col items-start justify-start bg-[#1f3fbf] p-5 text-[#fdfaf3] transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] md:p-10",
          curtain ? "translate-y-0" : "-translate-y-full",
        )}
      >
        <span className="v3-hand text-[42px] leading-none">İlayda</span>
        <span className="v3-hand mt-3 text-2xl opacity-80">Je prépare la pièce…</span>
      </div>

      {children}
    </Ctx.Provider>
  );
}

/* Note manuscrite avec flèche, qui s'écrit de gauche à droite */
export function HandNote({ children, className, arrow = "up-right", delay = 0 }: { children: ReactNode; className?: string; arrow?: "up-right" | "down-left" | "none"; delay?: number }) {
  return (
    <div className={cn("v3-hand text-[22px] leading-snug text-[#1d1d1b] md:text-[26px]", className)}>
      {arrow === "up-right" && (
        <svg viewBox="0 0 60 40" className="v3-draw mb-1 ml-10 h-8 w-12" style={{ "--d": `${delay}ms` } as CSSProperties} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M4 36 C 18 30, 34 20, 52 6" />
          <path d="M40 6 L52 6 L50 18" />
        </svg>
      )}
      <p className="v3-write" style={{ animationDelay: `${delay + 200}ms` }}>
        {children}
      </p>
      {arrow === "down-left" && (
        <svg viewBox="0 0 60 40" className="v3-draw mt-1 h-8 w-12" style={{ "--d": `${delay + 900}ms` } as CSSProperties} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M56 4 C 44 14, 26 26, 8 32" />
          <path d="M18 36 L8 32 L14 22" />
        </svg>
      )}
    </div>
  );
}

export function NextLinks({ left, right, dark = false }: { left?: { href: string; label: string }; right?: { href: string; label: string }; dark?: boolean }) {
  return (
    <div className={cn("v3-hand flex items-center justify-between border-t-2 px-5 py-5 text-2xl md:px-10 md:text-[28px]", dark ? "border-[#fdfaf3]/30 text-[#fdfaf3]" : "border-[#1d1d1b] text-[#1d1d1b]")}>
      {left ? (
        <CurtainLink href={left.href} className="cursor-pointer underline-offset-4 hover:underline">
          ← {left.label}
        </CurtainLink>
      ) : (
        <span />
      )}
      {right && (
        <CurtainLink href={right.href} className="cursor-pointer underline-offset-4 hover:underline">
          {right.label} →
        </CurtainLink>
      )}
    </div>
  );
}

