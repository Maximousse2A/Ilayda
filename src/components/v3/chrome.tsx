"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ───────── Scène (heure, ciel, langue, son), mémorisée entre les visites ───────── */

export type TimeOfDay = "matin" | "jour" | "soir" | "nuit";
export type Weather = "clair" | "nuages" | "pluie";
export type Lang = "fr" | "en";
type Prefs = { time: TimeOfDay; weather: Weather; lang: Lang };
type SceneCtx = Prefs & {
  setTime: (t: TimeOfDay) => void;
  setWeather: (w: Weather) => void;
  go: (href: string) => void;
  setDarkHeader: (d: boolean) => void;
  t: (fr: string, en: string) => string;
  sound: boolean;
};

const Ctx = createContext<SceneCtx | null>(null);
export const useScene = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useScene hors de V3Chrome");
  return v;
};
export const useT = () => useScene().t;

const KEY = "ilayda-scene-v2";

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
  { href: "/proposition-3/a-propos", fr: ["À propos", "Qui peint ici"], en: ["About", "Who paints here"], img: "/ilayda/portrait-bougie.jpg", swing: "v3-swing-a" },
  { href: "/proposition-3/galerie", fr: ["Galerie", "Les toiles"], en: ["Gallery", "The paintings"], img: "/ilayda/oeuvre-bleu-blanc.jpg", swing: "v3-swing-b" },
  { href: "/proposition-3/maison", fr: ["Maison", "Entrer chez moi"], en: ["Home", "Come inside"], img: "/ilayda/portrait-atelier.jpg", swing: "v3-swing-c" },
  { href: "/proposition-3/atelier", fr: ["Ateliers", "Venir peindre"], en: ["Workshops", "Come and paint"], img: "/ilayda/oeuvre-jaune-vert.jpg", swing: "v3-swing-a" },
  { href: "/proposition-3/contact", fr: ["Contact", "M'écrire"], en: ["Contact", "Say hi"], img: "/ilayda/oeuvre-bleu-orange.jpg", swing: "v3-swing-b" },
];

/* Son d'ambiance synthétisé (pas de fichier) : souffle doux, pluie plus présente quand il pleut, petits chants d'oiseaux le jour. */
function useAmbience(on: boolean, weather: Weather, time: TimeOfDay) {
  const ref = useRef<{ ctx: AudioContext; gain: GainNode; filter: BiquadFilterNode; bird?: number } | null>(null);
  useEffect(() => {
    if (!on) {
      if (ref.current) {
        ref.current.gain.gain.setTargetAtTime(0, ref.current.ctx.currentTime, 0.3);
        if (ref.current.bird) clearInterval(ref.current.bird);
        const ctx = ref.current.ctx;
        ref.current = null;
        setTimeout(() => ctx.close(), 800);
      }
      return;
    }
    const ctx = new AudioContext();
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.5;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    const gain = ctx.createGain();
    gain.gain.value = 0;
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start();
    ref.current = { ctx, gain, filter };
    return () => {
      if (ref.current?.bird) clearInterval(ref.current.bird);
    };
  }, [on]);

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    const rain = weather === "pluie";
    a.filter.frequency.setTargetAtTime(rain ? 2600 : 500, a.ctx.currentTime, 0.4);
    a.gain.gain.setTargetAtTime(rain ? 0.5 : 0.18, a.ctx.currentTime, 0.6);
    if (a.bird) clearInterval(a.bird);
    a.bird = undefined;
    if (!rain && time !== "nuit") {
      a.bird = window.setInterval(() => {
        if (Math.random() < 0.5) return;
        const o = a.ctx.createOscillator();
        const g = a.ctx.createGain();
        const t0 = a.ctx.currentTime;
        o.type = "sine";
        o.frequency.setValueAtTime(2400, t0);
        o.frequency.exponentialRampToValueAtTime(3600, t0 + 0.08);
        o.frequency.exponentialRampToValueAtTime(2600, t0 + 0.16);
        g.gain.setValueAtTime(0, t0);
        g.gain.linearRampToValueAtTime(0.04, t0 + 0.02);
        g.gain.linearRampToValueAtTime(0, t0 + 0.18);
        o.connect(g).connect(a.ctx.destination);
        o.start(t0);
        o.stop(t0 + 0.2);
      }, 2200);
    }
  }, [on, weather, time]);
}

const times: { id: TimeOfDay; icon: string; fr: string; en: string }[] = [
  { id: "matin", icon: "◒", fr: "Matin", en: "Morning" },
  { id: "jour", icon: "☼", fr: "Jour", en: "Day" },
  { id: "soir", icon: "◐", fr: "Soir", en: "Dusk" },
  { id: "nuit", icon: "☾", fr: "Nuit", en: "Night" },
];
const weathers: { id: Weather; icon: string; fr: string; en: string }[] = [
  { id: "clair", icon: "○", fr: "Dégagé", en: "Clear" },
  { id: "nuages", icon: "☁", fr: "Nuages", en: "Cloudy" },
  { id: "pluie", icon: "☂", fr: "Pluie", en: "Rain" },
];

export function V3Chrome({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [prefs, setPrefs] = useState<Prefs>({ time: "jour", weather: "clair", lang: "fr" });
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState(false);
  const [curtain, setCurtain] = useState(false);
  const [darkHeader, setDarkHeader] = useState(false);
  const [sound, setSound] = useState(false);
  useAmbience(sound, prefs.weather, prefs.time);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture unique au montage
      if (saved) setPrefs((p) => ({ ...p, ...(JSON.parse(saved) as Partial<Prefs>) }));
    } catch {
      /* rien */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = prefs.lang;
  }, [prefs.lang]);

  const persist = (patch: Partial<Prefs>) => {
    setPrefs((p) => {
      const next = { ...p, ...patch };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* rien */
      }
      return next;
    });
  };

  const go = useCallback(
    (href: string) => {
      setMenu(false);
      setPanel(false);
      if (href === pathname) return;
      setCurtain(true);
      window.setTimeout(() => router.push(href), 550);
    },
    [pathname, router],
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- synchronisation avec la navigation
    setCurtain(false);
    setDarkHeader(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  const t = useCallback((fr: string, en: string) => (prefs.lang === "en" ? en : fr), [prefs.lang]);
  const isHome = pathname === "/proposition-3";
  const light = menu || darkHeader || (isHome && (prefs.time === "nuit" || prefs.time === "soir"));
  const cur = times.find((x) => x.id === prefs.time)!;

  return (
    <Ctx.Provider value={{ ...prefs, setTime: (time) => persist({ time }), setWeather: (weather) => persist({ weather }), go, setDarkHeader, t, sound }}>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between px-5 pt-4 md:px-10 md:pt-6">
        <CurtainLink
          href="/proposition-3"
          label={t("Retour à la maison", "Back to the house")}
          className={cn("v3-hand pointer-events-auto text-[34px] leading-none md:text-[42px]", light ? "text-[#fdfaf3]" : "text-[#1d1d1b]")}
        >
          İlayda
        </CurtainLink>
        <div className={cn("v3-hand pointer-events-auto flex items-center gap-3 text-2xl md:gap-6 md:text-[28px]", light ? "text-[#fdfaf3]" : "text-[#1d1d1b]")}>
          <button type="button" onClick={() => setMenu((v) => !v)} className={cn("cursor-pointer rounded-full px-3", menu && "ring-1 ring-current")}>
            {menu ? t("Fermer", "Close") : "Menu"}
          </button>
          <span className="flex items-center gap-1">
            <button type="button" onClick={() => persist({ lang: "fr" })} className={cn("cursor-pointer", prefs.lang === "fr" ? "underline" : "opacity-50 hover:opacity-100")}>
              FR
            </button>
            /
            <button type="button" onClick={() => persist({ lang: "en" })} className={cn("cursor-pointer", prefs.lang === "en" ? "underline" : "opacity-50 hover:opacity-100")}>
              EN
            </button>
          </span>
          {isHome && !menu && (
            <div className="relative">
              <button
                type="button"
                aria-label={t("Changer l'heure et la météo", "Change time and weather")}
                aria-expanded={panel}
                onClick={() => setPanel((v) => !v)}
                className="grid size-10 cursor-pointer place-items-center text-[26px]"
              >
                {prefs.weather === "pluie" ? "☂" : cur.icon}
              </button>
              {panel && (
                <div className="absolute top-12 right-0 w-64 rounded-xl bg-[#fdfaf3] p-4 text-[22px] text-[#1d1d1b] shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b]">
                  <p className="text-lg opacity-60">{t("L'heure", "Time")}</p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {times.map((x) => (
                      <button key={x.id} type="button" onClick={() => persist({ time: x.id })} className={cn("cursor-pointer rounded-full px-2", prefs.time === x.id && "bg-[#1d1d1b] text-[#fdfaf3]")}>
                        {x.icon} {t(x.fr, x.en)}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-lg opacity-60">{t("Le ciel", "Weather")}</p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {weathers.map((x) => (
                      <button key={x.id} type="button" onClick={() => persist({ weather: x.id })} className={cn("cursor-pointer rounded-full px-2", prefs.weather === x.id && "bg-[#1d1d1b] text-[#fdfaf3]")}>
                        {x.icon} {t(x.fr, x.en)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
          <button
            type="button"
            onClick={() => setSound((v) => !v)}
            aria-label={sound ? t("Couper le son", "Turn sound off") : t("Activer le son", "Turn sound on")}
            className="grid size-10 cursor-pointer place-items-center"
          >
            <svg viewBox="0 0 32 32" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12 h5 l7 -6 v20 l-7 -6 h-5z" fill="currentColor" />
              {sound ? (
                <>
                  <path d="M21 11 q3 5 0 10" />
                  <path d="M24 8 q6 8 0 16" />
                </>
              ) : (
                <path d="M21 12 l7 8 M28 12 l-7 8" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Menu : étiquettes en carton suspendues à des ficelles */}
      <div
        className={cn(
          "fixed inset-0 z-40 overflow-y-auto bg-[#1f3fbf] transition-[clip-path] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)]",
          menu ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
        )}
        aria-hidden={!menu}
      >
        <nav className="group/menu mx-auto grid min-h-full max-w-6xl grid-cols-2 gap-x-6 px-6 pb-24 md:grid-cols-5 md:gap-8 md:px-10">
          {menuTags.map((tag, i) => (
            <div key={tag.href} className={cn("relative flex flex-col items-center", i % 2 ? "pt-[20vh] md:pt-[28vh]" : "pt-[10vh] md:pt-[20vh]", i === 4 && "max-md:col-span-2 max-md:pt-6")}>
              <span className="absolute top-0 w-px bg-[#fdfaf3]/70 max-md:hidden" style={{ height: i % 2 ? "28vh" : "20vh" }} />
              <CurtainLink
                href={tag.href}
                className={cn(
                  "v3-hand relative block w-full max-w-[200px] origin-top cursor-pointer rounded-md bg-[#c9965b] p-3 pb-5 text-center text-[#1d1d1b] shadow-[4px_4px_0_#1d1d1b] ring-2 ring-[#1d1d1b] transition-all duration-300 group-hover/menu:opacity-50 hover:!opacity-100 hover:bg-[#e2b277]",
                  menu && tag.swing,
                )}
              >
                <span className="absolute -top-2 left-1/2 size-4 -translate-x-1/2 rounded-full bg-[#1d1d1b]" />
                <span className="relative mx-auto mt-3 block aspect-square w-3/4 -rotate-3 overflow-hidden bg-white p-1.5 ring-2 ring-[#1d1d1b]">
                  <span className="relative block size-full">
                    <Image src={tag.img} alt="" fill sizes="160px" className="object-cover" />
                  </span>
                </span>
                <span className="mt-3 block text-[32px] leading-none">{prefs.lang === "en" ? tag.en[0] : tag.fr[0]}</span>
                <span className="block text-xl opacity-70">{prefs.lang === "en" ? tag.en[1] : tag.fr[1]}</span>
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
        <span className="v3-hand mt-3 text-2xl opacity-80">{t("Je prépare la pièce…", "Getting the room ready…")}</span>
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
