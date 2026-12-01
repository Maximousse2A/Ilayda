"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CurtainLink, useScene } from "@/components/v3/chrome";
import { artist, artworks, type Artwork } from "@/lib/content";
import { cn } from "@/lib/utils";

const INK = "#1d1d1b";
const DEPTH = 1300; // distance entre deux cimaises
const END_Z = -(artworks.length + 1) * DEPTH;

type Kind = "pillar" | "wall" | "plant" | "chair" | "vase" | "end" | "entrance";
type Item = { kind: Kind; x: number; z: number; y?: number; work?: Artwork; n?: number };

const items: Item[] = [{ kind: "entrance", x: 0, z: -60 }];
for (let z = -500; z > END_Z; z -= 650) {
  items.push({ kind: "pillar", x: -760, z }, { kind: "pillar", x: 760, z });
}
artworks.forEach((work, i) => {
  const z = -(i + 1) * DEPTH - 300;
  const side = i % 2 ? 1 : -1;
  items.push({ kind: "wall", x: side * 330, z, work, n: i + 1 });
  items.push({ kind: i % 2 ? "vase" : "chair", x: side * 330 + side * -230, z: z + 60, y: 190 });
  items.push({ kind: "plant", x: side * 640, z: z + 140, y: 230 });
});
items.push({ kind: "end", x: 0, z: END_Z, y: 60 });

function Pillar() {
  return (
    <svg viewBox="0 0 90 700" className="h-[700px] w-[90px]">
      <rect x="2" y="2" width="86" height="30" fill="#f3ead3" stroke={INK} strokeWidth="4" />
      <rect x="12" y="32" width="66" height="636" fill="#f7efda" stroke={INK} strokeWidth="4" />
      {[26, 45, 64].map((x) => (
        <line key={x} x1={x} y1="40" x2={x} y2="660" stroke={INK} strokeWidth="2" opacity="0.35" />
      ))}
      <rect x="2" y="668" width="86" height="30" fill="#f3ead3" stroke={INK} strokeWidth="4" />
    </svg>
  );
}

function Plant() {
  return (
    <svg viewBox="0 0 120 240" className="h-[240px] w-[120px]">
      <path d="M30 150 h60 l-10 86 h-40 z" fill="#f7efda" stroke={INK} strokeWidth="4" />
      <path d="M60 150 q-60-40-40-120 q30 50 40 120 q0-90 50-125 q10 80-50 125" fill="#5c9a5b" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

function Chair() {
  return (
    <svg viewBox="0 0 120 220" className="h-[220px] w-[120px]">
      <path d="M24 120 q-6 -100 36 -110 q42 10 36 110z" fill="#cfe6f2" stroke={INK} strokeWidth="4" />
      <path d="M40 30 v84 M60 22 v92 M80 30 v84" stroke="#9cc3db" strokeWidth="3" />
      <rect x="14" y="118" width="92" height="22" rx="8" fill="#e9dcb8" stroke={INK} strokeWidth="4" />
      <path d="M24 140 l-8 74 M96 140 l8 74 M44 140 l-2 60 M76 140 l2 60" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function Vase() {
  return (
    <svg viewBox="0 0 110 220" className="h-[220px] w-[110px]">
      <rect x="20" y="170" width="70" height="48" fill="#f3ead3" stroke={INK} strokeWidth="4" />
      <path d="M38 170 q-26 -40 -6 -90 q-10 -20 6 -30 h34 q16 10 6 30 q20 50 -6 90z" fill="#d9a07a" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M30 110 h50" stroke={INK} strokeWidth="3" opacity="0.5" />
      <path d="M22 70 q-14 10 -8 30 M88 70 q14 10 8 30" fill="none" stroke={INK} strokeWidth="4" />
    </svg>
  );
}

/* Buste sur colonne (une tête aux cheveux en chignon, en plâtre) */
function Bust({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 140 300" className={cn("h-[300px] w-[140px]", flip && "-scale-x-100")}>
      <rect x="34" y="150" width="72" height="150" fill="#f3ead3" stroke={INK} strokeWidth="4" />
      <rect x="24" y="140" width="92" height="20" fill="#f7efda" stroke={INK} strokeWidth="4" />
      <path d="M30 140 q4 -40 40 -46 q36 6 40 46z" fill="#fbf7ee" stroke={INK} strokeWidth="4" />
      <ellipse cx="70" cy="62" rx="30" ry="34" fill="#fbf7ee" stroke={INK} strokeWidth="4" />
      <path d="M40 60 q4 -40 34 -36 q30 4 26 34 q-12 -18 -30 -20 q-18 2 -30 22z" fill="#efe6d4" stroke={INK} strokeWidth="4" />
      <circle cx="98" cy="40" r="14" fill="#efe6d4" stroke={INK} strokeWidth="4" />
      <path d="M58 68 q4 3 8 0 M76 68 q4 3 8 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M66 82 q4 3 8 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* La « Penseuse » de la salle du fond */
function Thinker() {
  return (
    <svg viewBox="0 0 170 300" className="h-[300px] w-[170px]">
      <rect x="40" y="200" width="90" height="100" fill="#f3ead3" stroke={INK} strokeWidth="4" />
      <rect x="30" y="190" width="110" height="18" fill="#f7efda" stroke={INK} strokeWidth="4" />
      <path d="M50 190 q-6 -60 30 -80 q30 -6 44 20 q12 30 0 60z" fill="#fbf7ee" stroke={INK} strokeWidth="4" />
      <path d="M96 120 q24 10 22 40 l-26 6" fill="#fbf7ee" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="104" cy="84" r="26" fill="#fbf7ee" stroke={INK} strokeWidth="4" />
      <path d="M80 80 q6 -30 30 -28 q24 4 20 30 q-10 -14 -26 -14 q-12 2 -24 12z" fill="#efe6d4" stroke={INK} strokeWidth="4" />
      <path d="M100 92 q4 3 8 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function Wall({ work, n, onOpen, label }: { work: Artwork; n: number; onOpen: () => void; label: string }) {
  return (
    <div className="relative flex h-[520px] w-[560px] flex-col items-center justify-center rounded-sm bg-[#a5582d] ring-4 ring-[#1d1d1b]">
      <svg viewBox="0 0 80 70" className="absolute top-3 h-14 w-16">
        <path d="M20 8 h40 l10 36 h-60 z" fill="#dfe8f2" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <line x1="40" y1="44" x2="40" y2="64" stroke={INK} strokeWidth="4" />
        <rect x="30" y="60" width="20" height="8" fill="#f2b33d" stroke={INK} strokeWidth="3" />
      </svg>
      <div className="pointer-events-none absolute top-14 h-40 w-72 rounded-[50%] bg-[radial-gradient(ellipse_at_top,rgba(255,236,170,0.55),transparent_70%)]" />
      <button
        type="button"
        onClick={onOpen}
        aria-label={work.title}
        className="group relative mt-6 cursor-pointer rounded-sm bg-[#d9a93c] p-3 shadow-[inset_0_0_0_4px_#1d1d1b,0_0_0_4px_#1d1d1b] transition-transform duration-300 hover:scale-[1.04]"
      >
        <span className="block bg-[#1d1d1b] p-1.5">
          <span className="relative block h-[260px]" style={{ aspectRatio: `${work.width} / ${work.height}` }}>
            <Image src={work.image} alt={`${work.title}, ${work.medium}`} fill sizes="200px" className="object-cover" />
          </span>
        </span>
        <span className="v3-hand absolute -bottom-9 left-1/2 -translate-x-1/2 rounded-full bg-[#fdfaf3] px-3 text-lg whitespace-nowrap opacity-0 ring-2 ring-[#1d1d1b] transition-opacity group-hover:opacity-100">
          {label}
        </span>
      </button>
      <span className="v3-hand mt-12 rounded-full bg-[#d9a93c] px-4 py-0.5 text-2xl font-bold ring-[3px] ring-[#1d1d1b]">N°0{n}</span>
    </div>
  );
}

/* Scène d'entrée : un grand tableau au mur, deux bustes de part et d'autre */
function Entrance({ hint }: { hint: string }) {
  return (
    <div className="relative flex h-[1100px] w-[2200px] flex-col items-center justify-center bg-[#a5582d] ring-4 ring-[#1d1d1b]">
      <div className="absolute inset-x-0 bottom-0 h-[230px] border-t-4 border-[#1d1d1b] bg-[#f6ecd2]" />
      <svg viewBox="0 0 80 70" className="absolute top-[200px] h-16 w-20">
        <path d="M20 8 h40 l10 36 h-60 z" fill="#dfe8f2" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <line x1="40" y1="44" x2="40" y2="64" stroke={INK} strokeWidth="4" />
      </svg>
      <div className="relative -mt-24 rounded-sm bg-[#d9a93c] p-4 shadow-[inset_0_0_0_5px_#1d1d1b,0_0_0_5px_#1d1d1b]">
        <div className="relative h-[300px] w-[240px] bg-[#1d1d1b] p-2">
          <div className="relative size-full">
            <Image src="/ilayda/portrait-atelier.jpg" alt="İlayda" fill sizes="240px" className="object-cover object-[50%_30%]" />
          </div>
        </div>
      </div>
      <p className="v3-hand mt-6 text-3xl text-[#fdfaf3]">↓ ( {hint} )</p>
      <div className="absolute bottom-[150px] left-[620px]">
        <Bust />
      </div>
      <div className="absolute right-[620px] bottom-[150px]">
        <Bust flip />
      </div>
    </div>
  );
}

function EndRoom() {
  const { t } = useScene();
  return (
    <div className="relative flex h-[1000px] w-[2000px] items-end justify-center gap-24 bg-[#f3ead3] pb-40 ring-4 ring-[#1d1d1b]">
      <div className="mb-24 flex flex-col items-center">
        <svg viewBox="0 0 80 70" className="mb-2 h-12 w-14">
          <path d="M20 8 h40 l10 36 h-60 z" fill="#dfe8f2" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <line x1="40" y1="44" x2="40" y2="64" stroke={INK} strokeWidth="4" />
        </svg>
        <div className="grid h-[190px] w-[150px] place-items-center rounded-[40%] bg-[#d9a93c] p-3 ring-4 ring-[#1d1d1b]">
          <div className="v3-hand grid h-full w-full place-items-center rounded-[40%] bg-[#2f3a33] px-3 text-center text-xl leading-tight text-[#fdfaf3]">
            {t("Réservé à la prochaine toile", "Reserved for the next one")}
          </div>
        </div>
      </div>
      <CurtainLink href="/proposition-3" label={t("Retour à la maison", "Back to the house")} className="group block cursor-pointer">
        <div className="relative h-[360px] w-[190px] origin-left bg-[#2f7a4a] ring-4 ring-[#1d1d1b] transition-transform duration-500 group-hover:[transform:perspective(600px)_rotateY(-20deg)]">
          <div className="absolute top-8 left-1/2 grid h-24 w-24 -translate-x-1/2 grid-cols-2 gap-1 bg-[#1d1d1b] p-1">
            {[0, 1, 2, 3].map((k) => (
              <span key={k} className="bg-[#ffe39a]" />
            ))}
          </div>
          <span className="absolute top-1/2 right-4 size-4 rounded-full bg-[#f2b33d] ring-[3px] ring-[#1d1d1b]" />
        </div>
        <span className="v3-hand mt-3 block text-center text-2xl">← {t("sortir", "exit")}</span>
      </CurtainLink>
      <div className="flex flex-col items-center gap-4">
        <Thinker />
        <CurtainLink href="/proposition-3/maison" className="v3-hand cursor-pointer rounded-lg bg-[#fdfaf3] px-4 py-2 text-2xl ring-[3px] ring-[#1d1d1b] hover:bg-[#ffe39a]">
          {t("Entrer dans la maison →", "Step into the house →")}
        </CurtainLink>
      </div>
    </div>
  );
}

function Detail({ index, onClose, onPick }: { index: number; onClose: () => void; onPick: (i: number) => void }) {
  const { t } = useScene();
  const work = artworks[index];
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onClose]);

  return (
    <div ref={scroller} className="fixed inset-0 z-[45] overflow-y-auto bg-[#5f5c57] text-[#fdfaf3]" role="dialog" aria-modal aria-label={work.title}>
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_30%,rgba(255,250,235,0.22),transparent_70%)]" />
      <div className="v3-hand sticky top-0 z-10 flex items-center justify-between px-5 pt-20 text-2xl md:px-10">
        <button type="button" onClick={onClose} className="cursor-pointer hover:underline">
          ← {t("Retour à la galerie", "Back to the gallery")}
        </button>
        <span className="underline decoration-2 underline-offset-8 max-md:hidden">{t("La galerie", "The gallery")}</span>
        <span className="w-40 max-md:hidden" />
      </div>

      <div className="relative flex min-h-[86svh] flex-col items-center justify-center px-5">
        <span aria-hidden className="v3-hand pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[22vw] leading-none font-bold text-black/15 [text-shadow:0_2px_0_rgba(255,255,255,0.12)]">
          İLAYDA
        </span>
        <div key={work.slug} className="v3-pop relative rounded-sm bg-[#b4874d] p-4 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6),inset_0_0_0_4px_#1d1d1b]">
          <div className="relative h-[56svh] max-h-[560px]" style={{ aspectRatio: `${work.width} / ${work.height}` }}>
            <Image src={work.image} alt={`${work.title}, ${work.medium}, ${work.size}`} fill sizes="50vw" className="object-cover" />
          </div>
        </div>
        <div className="v3-hand mt-8 flex w-full max-w-5xl items-center justify-between text-2xl">
          <span>N°0{index + 1}</span>
          <span>{work.title}</span>
        </div>
        <p className="v3-hand mt-6 animate-bounce text-3xl">↓</p>
      </div>

      <div className="relative flex justify-center px-5 pb-28">
        <div className="relative w-full max-w-xl">
          <div className="v3-torn bg-[#f4f1e8] px-7 pt-9 pb-10 text-[#1d1d1b] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)] md:px-10">
            <p className="text-xs font-bold tracking-[0.12em] uppercase">{t("Fiche de l'œuvre", "Artwork sheet")}</p>
            <dl className="v3-hand mt-5 divide-y-2 divide-dashed divide-[#1d1d1b]/30 text-2xl">
              {[
                [t("Titre", "Title"), work.title],
                [t("Technique", "Medium"), t(work.medium, "Acrylic on canvas")],
                [t("Format", "Size"), work.size],
                [t("Année", "Year"), work.year],
                [t("Disponibilité", "Availability"), t(work.status, "On request")],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-4 py-2">
                  <dt className="w-36 shrink-0 text-lg tracking-wide uppercase opacity-60">{k} :</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <a
              href={artist.email ? `mailto:${artist.email}?subject=${encodeURIComponent(work.title)}` : artist.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="v3-hand mt-7 inline-block rounded-lg bg-[#1f3fbf] px-5 py-2 text-2xl text-[#fdfaf3] shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b] transition-transform hover:-translate-y-0.5"
            >
              {t("Demander le prix", "Ask for the price")}
            </a>
          </div>
          <div className="absolute -top-6 -right-3 grid size-24 rotate-12 place-items-center rounded-full border-[3px] border-dashed border-[#c2521f] text-center text-[10px] font-bold tracking-widest text-[#c2521f] uppercase md:-right-10">
            <span>
              Atelier
              <br />
              İlayda
              <br />
              Paris
            </span>
          </div>
          <div className="absolute -right-4 -bottom-10 w-32 rotate-6 bg-[#fdfaf3] p-1.5 pb-6 shadow-lg ring-2 ring-[#1d1d1b] md:-right-28 md:w-40">
            <span className="absolute -top-2 left-1/2 h-4 w-10 -translate-x-1/2 bg-[#e9dcb8]/90" />
            <div className="relative aspect-square">
              <Image src="/ilayda/portrait-atelier.jpg" alt="" fill sizes="160px" className="object-cover" />
            </div>
            <span className="v3-hand absolute bottom-0.5 left-2 text-sm text-[#1d1d1b]">{t("dans l'atelier", "in the studio")}</span>
          </div>
        </div>
      </div>

      <nav className="v3-hand sticky bottom-0 flex justify-center gap-2 bg-[#4c4a46]/90 px-4 py-3 pb-16 text-xl backdrop-blur md:gap-6 md:text-2xl">
        {artworks.map((w, k) => (
          <button
            key={w.slug}
            type="button"
            onClick={() => onPick(k)}
            className={cn("cursor-pointer rounded-full px-3 underline-offset-8", k === index ? "underline decoration-2" : "opacity-60 hover:opacity-100")}
          >
            N°0{k + 1} {w.title}
          </button>
        ))}
      </nav>
    </div>
  );
}

export function Gallery() {
  const { t } = useScene();
  const section = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const [intro, setIntro] = useState(true);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const id = setTimeout(() => setIntro(false), 3200);
    return () => clearTimeout(id);
  }, []);

  // La caméra avance dans le couloir au rythme du défilement ; le mur d'entrée glisse sur le côté.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = section.current;
      if (!el) return;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      const cam = p * (-END_Z - 260);
      const scale = Math.min(1, window.innerWidth / 1300);
      items.forEach((it, k) => {
        const node = els.current[k];
        if (!node) return;
        let z = it.z + cam;
        let x = it.x * (it.kind === "end" ? 1 : scale + (1 - scale) * 0.35);
        let op = z > 520 ? 0 : z > 300 ? 1 - (z - 300) / 220 : 1;
        if (it.kind === "entrance") {
          z = it.z;
          x = -Math.min(cam * 2.4, 3200);
          op = cam > 1300 ? 0 : 1;
        }
        node.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${it.y ?? (it.kind === "pillar" ? 10 : 20)}px, ${z}px)`;
        node.style.opacity = String(op);
        node.style.visibility = op === 0 ? "hidden" : "visible";
      });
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
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open !== null ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <h1 className="sr-only">{t("La galerie d'İlayda", "İlayda's gallery")}</h1>
      <div ref={section} className="relative h-[760svh]">
        <div className="sticky top-0 h-svh overflow-hidden bg-[#f6ecd2]">
          <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
            <rect width="1600" height="1000" fill="#f6ecd2" />
            <path d="M0 0 L640 360 L960 360 L1600 0 Z" fill="#fbf4e1" stroke={INK} strokeWidth="4" />
            <path d="M0 1000 L640 600 L960 600 L1600 1000 Z" fill="#efe1bf" stroke={INK} strokeWidth="4" />
            <rect x="640" y="360" width="320" height="240" fill="#f3ead3" stroke={INK} strokeWidth="3" />
            {[
              [800, 120, 140, 34],
              [800, 250, 80, 18],
              [800, 320, 46, 10],
            ].map(([cx, cy, rx, ry]) => (
              <ellipse key={cy} cx={cx} cy={cy} rx={rx} ry={ry} fill="#d9ecf5" stroke={INK} strokeWidth="3" />
            ))}
          </svg>

          <div className="absolute inset-0 [perspective-origin:50%_48%] [perspective:900px]">
            <div className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]">
              {items.map((it, k) => (
                <div key={k} ref={(n) => void (els.current[k] = n)} className="absolute top-0 left-0 will-change-transform">
                  {it.kind === "pillar" && <Pillar />}
                  {it.kind === "plant" && <Plant />}
                  {it.kind === "chair" && <Chair />}
                  {it.kind === "vase" && <Vase />}
                  {it.kind === "wall" && it.work && <Wall work={it.work} n={it.n!} onOpen={() => setOpen(it.n! - 1)} label={t("regarder de près", "take a closer look")} />}
                  {it.kind === "entrance" && <Entrance hint={t("défilez pour entrer", "scroll to step in")} />}
                  {it.kind === "end" && <EndRoom />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Écran d'accueil flou */}
      <div
        onClick={() => setIntro(false)}
        className={cn(
          "fixed inset-0 z-[44] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#2b2a26] text-center text-[#f2d79a] transition-opacity duration-1000",
          intro ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <Image src="/ilayda/oeuvre-bleu-orange.jpg" alt="" fill sizes="100vw" className="scale-110 object-cover opacity-50 blur-2xl" />
        <div className="relative px-6">
          <p className="v3-hand text-xl tracking-[0.2em] uppercase md:text-2xl">{t("Bienvenue dans la", "Welcome to")}</p>
          <p className="v3-hand mt-2 text-6xl leading-none tracking-wide md:text-8xl">{t("Galerie d'İlayda", "İlayda's Gallery")}</p>
          <p className="v3-hand mx-auto mt-8 max-w-md text-xl leading-snug md:text-2xl">
            {t("Quelques toiles sorties de l'atelier. Prenez votre temps, approchez-vous.", "A few paintings fresh out of the studio. Take your time, come closer.")}
          </p>
        </div>
      </div>

      {open !== null && <Detail index={open} onClose={() => setOpen(null)} onPick={setOpen} />}
    </>
  );
}
