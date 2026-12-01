"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CurtainLink } from "@/components/v3/chrome";
import { artist, artworks, type Artwork } from "@/lib/content";
import { cn } from "@/lib/utils";

const INK = "#1d1d1b";
const DEPTH = 1300; // distance entre deux cimaises
const END_Z = -(artworks.length + 1) * DEPTH;

type Item =
  | { kind: "pillar"; x: number; z: number }
  | { kind: "wall"; x: number; z: number; work: Artwork; n: number }
  | { kind: "plant"; x: number; z: number }
  | { kind: "end"; x: number; z: number };

const items: Item[] = [];
for (let z = -400; z > END_Z; z -= 650) {
  items.push({ kind: "pillar", x: -760, z }, { kind: "pillar", x: 760, z });
}
artworks.forEach((work, i) => {
  const z = -(i + 1) * DEPTH;
  items.push({ kind: "wall", x: i % 2 ? 330 : -330, z, work, n: i + 1 });
  items.push({ kind: "plant", x: i % 2 ? 640 : -640, z: z + 120 });
});
items.push({ kind: "end", x: 0, z: END_Z });
items.sort((a, b) => a.z - b.z);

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

function Wall({ work, n, onOpen }: { work: Artwork; n: number; onOpen: () => void }) {
  return (
    <div className="relative flex h-[520px] w-[560px] flex-col items-center justify-center rounded-sm bg-[#a5582d] ring-4 ring-[#1d1d1b]">
      {/* Applique */}
      <svg viewBox="0 0 80 70" className="absolute top-3 h-14 w-16">
        <path d="M20 8 h40 l10 36 h-60 z" fill="#dfe8f2" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <line x1="40" y1="44" x2="40" y2="64" stroke={INK} strokeWidth="4" />
        <rect x="30" y="60" width="20" height="8" fill="#f2b33d" stroke={INK} strokeWidth="3" />
      </svg>
      <div className="pointer-events-none absolute top-14 h-40 w-72 rounded-[50%] bg-[radial-gradient(ellipse_at_top,rgba(255,236,170,0.55),transparent_70%)]" />
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Voir ${work.title}`}
        className="group relative mt-6 cursor-pointer rounded-sm bg-[#d9a93c] p-3 shadow-[inset_0_0_0_4px_#1d1d1b,0_0_0_4px_#1d1d1b] transition-transform duration-300 hover:scale-[1.04]"
      >
        <span className="block bg-[#1d1d1b] p-1.5">
          <span className="relative block h-[260px]" style={{ aspectRatio: `${work.width} / ${work.height}` }}>
            <Image src={work.image} alt={`${work.title}, ${work.medium}`} fill sizes="200px" className="object-cover" />
          </span>
        </span>
        <span className="v3-hand absolute -bottom-9 left-1/2 -translate-x-1/2 rounded-full bg-[#fdfaf3] px-3 text-lg whitespace-nowrap opacity-0 ring-2 ring-[#1d1d1b] transition-opacity group-hover:opacity-100">
          regarder de près
        </span>
      </button>
      <span className="v3-hand mt-12 rounded-full bg-[#d9a93c] px-4 py-0.5 text-2xl font-bold ring-[3px] ring-[#1d1d1b]">N°0{n}</span>
    </div>
  );
}

function EndRoom() {
  return (
    <div className="relative flex h-[1000px] w-[2000px] items-end justify-center gap-24 bg-[#f3ead3] pb-40 ring-4 ring-[#1d1d1b]">
      <div className="mb-24 flex flex-col items-center">
        <div className="grid h-[190px] w-[150px] place-items-center rounded-[40%] bg-[#d9a93c] p-3 ring-4 ring-[#1d1d1b]">
          <div className="v3-hand grid h-full w-full place-items-center rounded-[40%] bg-[#2f3a33] px-3 text-center text-xl leading-tight text-[#fdfaf3]">
            Réservé à la prochaine toile
          </div>
        </div>
      </div>
      <CurtainLink href="/proposition-3" label="Retour à la façade" className="group block cursor-pointer">
        <div className="relative h-[360px] w-[190px] bg-[#2f7a4a] ring-4 ring-[#1d1d1b] transition-transform duration-500 group-hover:[transform:perspective(600px)_rotateY(-20deg)] origin-left">
          <div className="absolute top-8 left-1/2 grid h-24 w-24 -translate-x-1/2 grid-cols-2 gap-1 bg-[#1d1d1b] p-1">
            {[0, 1, 2, 3].map((k) => (
              <span key={k} className="bg-[#ffe39a]" />
            ))}
          </div>
          <span className="absolute top-1/2 right-4 size-4 rounded-full bg-[#f2b33d] ring-[3px] ring-[#1d1d1b]" />
        </div>
        <span className="v3-hand mt-3 block text-center text-2xl">← sortir</span>
      </CurtainLink>
      <div className="mb-0 flex flex-col items-center">
        <CurtainLink href="/proposition-3/atelier" className="v3-hand cursor-pointer rounded-lg bg-[#fdfaf3] px-4 py-2 text-2xl ring-[3px] ring-[#1d1d1b] hover:bg-[#ffe39a]">
          Venir peindre →
        </CurtainLink>
      </div>
    </div>
  );
}

function Detail({ index, onClose, onPick }: { index: number; onClose: () => void; onPick: (i: number) => void }) {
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
          ← Retour à la galerie
        </button>
        <span className="max-md:hidden underline decoration-2 underline-offset-8">La galerie</span>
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

      {/* Fiche de l'œuvre, sur papier déchiré */}
      <div className="relative flex justify-center px-5 pb-28">
        <div className="relative w-full max-w-xl">
          <div className="v3-torn bg-[#f4f1e8] px-7 pt-9 pb-10 text-[#1d1d1b] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)] md:px-10">
            <p className="text-xs font-bold tracking-[0.12em] uppercase">Fiche de l&apos;œuvre</p>
            <dl className="v3-hand mt-5 divide-y-2 divide-dashed divide-[#1d1d1b]/30 text-2xl">
              {[
                ["Titre", work.title],
                ["Technique", work.medium],
                ["Format", work.size],
                ["Année", work.year],
                ["Disponibilité", work.status],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-4 py-2">
                  <dt className="w-32 shrink-0 text-lg tracking-wide uppercase opacity-60">{k} :</dt>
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
              Demander le prix
            </a>
          </div>
          {/* Tampon */}
          <div className="absolute -top-6 -right-3 grid size-24 rotate-12 place-items-center rounded-full border-[3px] border-dashed border-[#c2521f] text-center text-[10px] font-bold tracking-widest text-[#c2521f] uppercase md:-right-10">
            <span>
              Atelier
              <br />
              İlayda
              <br />
              Paris
            </span>
          </div>
          {/* Polaroid agrafé */}
          <div className="absolute -right-4 -bottom-10 w-32 rotate-6 bg-[#fdfaf3] p-1.5 pb-6 shadow-lg ring-2 ring-[#1d1d1b] md:-right-28 md:w-40">
            <span className="absolute -top-2 left-1/2 h-4 w-10 -translate-x-1/2 bg-[#e9dcb8]/90" />
            <div className="relative aspect-square">
              <Image src="/ilayda/portrait-atelier.jpg" alt="" fill sizes="160px" className="object-cover" />
            </div>
            <span className="v3-hand absolute bottom-0.5 left-2 text-sm text-[#1d1d1b]">dans l&apos;atelier</span>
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
  const section = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const [intro, setIntro] = useState(true);
  const [open, setOpen] = useState<number | null>(null);
  const [hint, setHint] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => setIntro(false), 3200);
    return () => clearTimeout(id);
  }, []);

  // La caméra avance dans le couloir au rythme du défilement.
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
      setHint(p < 0.02);
      items.forEach((it, k) => {
        const node = els.current[k];
        if (!node) return;
        const z = it.z + cam;
        const x = it.x * (it.kind === "end" ? 1 : scale + (1 - scale) * 0.35);
        node.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${it.kind === "plant" ? 230 : it.kind === "pillar" ? 10 : it.kind === "end" ? 60 : 20}px, ${z}px)`;
        node.style.opacity = z > 520 ? "0" : z > 300 ? String(1 - (z - 300) / 220) : z < -5200 ? "0" : "1";
        node.style.visibility = z > 520 ? "hidden" : "visible";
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
      <h1 className="sr-only">La galerie d&apos;İlayda</h1>
      <div ref={section} className="relative h-[700svh]">
        <div className="sticky top-0 h-svh overflow-hidden bg-[#f6ecd2]">
          {/* Couloir dessiné : sol, murs, plafond, lucarnes */}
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
                  {it.kind === "wall" && <Wall work={it.work} n={it.n} onOpen={() => setOpen(it.n - 1)} />}
                  {it.kind === "end" && <EndRoom />}
                </div>
              ))}
            </div>
          </div>

          <p
            className={cn(
              "v3-hand pointer-events-none absolute bottom-20 left-1/2 -translate-x-1/2 rounded-full bg-[#fdfaf3] px-4 text-2xl ring-2 ring-[#1d1d1b] transition-opacity duration-500",
              hint ? "opacity-100" : "opacity-0",
            )}
          >
            ↓ ( défilez pour avancer )
          </p>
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
          <p className="v3-hand text-xl tracking-[0.2em] uppercase md:text-2xl">Bienvenue dans la</p>
          <p className="v3-hand mt-2 text-6xl leading-none tracking-wide md:text-8xl">Galerie d&apos;İlayda</p>
          <p className="v3-hand mx-auto mt-8 max-w-md text-xl leading-snug md:text-2xl">
            Quelques toiles sorties de l&apos;atelier. Prenez votre temps, approchez-vous.
          </p>
        </div>
      </div>

      {open !== null && <Detail index={open} onClose={() => setOpen(null)} onPick={setOpen} />}
    </>
  );
}
