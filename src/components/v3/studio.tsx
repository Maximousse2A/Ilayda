"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CurtainLink } from "@/components/v3/chrome";
import { Puzzle } from "@/components/v3/puzzle";
import { artist } from "@/lib/content";
import { cn } from "@/lib/utils";

const INK = "#1d1d1b";
const contactHref = artist.email ? `mailto:${artist.email}` : artist.instagramUrl;

type MissionId = "therapie" | "initiation" | "puzzle" | "prive";

const missions: { id: MissionId; label: string }[] = [
  { id: "therapie", label: "S'asseoir dans le fauteuil" },
  { id: "initiation", label: "Approcher le chevalet" },
  { id: "puzzle", label: "Reconstituer la toile" },
  { id: "prive", label: "Regarder la grande table" },
];

// BROUILLON : formats repris des propositions 1 et 2, à valider avec İlayda.
const cards: Record<Exclude<MissionId, "puzzle">, { tag: string; title: string; text: string; details: [string, string][] }> = {
  therapie: {
    tag: "Atelier 01",
    title: "Art-thérapie",
    text: "On ne vient pas pour faire un beau tableau. On vient poser quelque chose sur la toile : une humeur, un souvenir, une fatigue. Je guide, je propose des gestes et des couleurs, chacun avance à son rythme.",
    details: [
      ["Durée", "2 h"],
      ["Groupe", "6 à 10 personnes"],
      ["Niveau", "Aucun"],
    ],
  },
  initiation: {
    tag: "Atelier 02",
    title: "Apprendre à peindre",
    text: "La technique de mes toiles : préparer les couleurs, les verser, jouer avec les densités et laisser la peinture avoir son mot à dire. Chacun repart avec sa toile.",
    details: [
      ["Durée", "2 h 30"],
      ["Groupe", "6 à 12 personnes"],
      ["Matériel", "Fourni"],
    ],
  },
  prive: {
    tag: "Atelier 03",
    title: "Ateliers privés",
    text: "Pour un groupe d'amis, une équipe, une association ou un lieu culturel. On choisit ensemble la date, le thème et le format.",
    details: [
      ["Lieu", "Paris & Île-de-France"],
      ["Format", "Séance ou cycle"],
      ["Tarif", "Sur devis"],
    ],
  },
};

function Spot({ label, onClick, children, done, at }: { label: string; onClick: () => void; children: ReactNode; done: boolean; at: [number, number] }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={onClick}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick()}
      className="group cursor-pointer outline-none"
    >
      {children}
      {!done && <circle className="v3-star" cx={at[0]} cy={at[1]} r="16" fill="#c2521f" stroke={INK} strokeWidth="3" />}
    </g>
  );
}

function TodoList({ done, className }: { done: Set<MissionId>; className?: string }) {
  return (
    <div className={cn("relative w-[300px] -rotate-2 bg-[#fdfaf3] px-6 pt-7 pb-6 shadow-[4px_4px_0_#1d1d1b] ring-2 ring-[#1d1d1b]", className)}>
      <span className="absolute -top-3 left-6 h-6 w-20 rotate-[-8deg] bg-[#e9dcb8]/90" />
      <span className="absolute -top-3 right-6 h-6 w-20 rotate-[8deg] bg-[#e9dcb8]/90" />
      <p className="v3-hand text-center text-3xl text-[#c2521f] underline decoration-2 underline-offset-4">Au programme</p>
      <ul className="v3-hand mt-4 space-y-3 text-[22px]">
        {missions.map((m) => (
          <li key={m.id} className="flex items-start gap-3 border-b border-dashed border-[#1d1d1b]/30 pb-2">
            <span className={cn("mt-1 grid size-5 shrink-0 place-items-center rounded-sm ring-2 ring-[#1d1d1b]", done.has(m.id) && "bg-[#f2b33d]")}>
              {done.has(m.id) ? "✓" : ""}
            </span>
            <span className={cn(done.has(m.id) && "line-through opacity-50")}>{m.label}</span>
          </li>
        ))}
      </ul>
      <p className="v3-hand mt-4 text-xl">
        Défilez vers la droite et touchez les objets <span className="text-[#c2521f]">●</span>
      </p>
      <p className="v3-hand text-lg opacity-60">( promenez-vous dans l&apos;atelier )</p>
    </div>
  );
}

export function Studio() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState<Set<MissionId>>(new Set());
  const [card, setCard] = useState<Exclude<MissionId, "puzzle"> | null>(null);
  const [puzzle, setPuzzle] = useState(false);
  const [list, setList] = useState(false);

  const mark = (id: MissionId) => setDone((d) => new Set(d).add(id));
  const open = (id: Exclude<MissionId, "puzzle">) => {
    mark(id);
    setCard(id);
  };

  // Le défilement vertical fait glisser l'atelier à l'horizontale.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = section.current;
      const t = track.current;
      if (!el || !t) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      t.style.transform = `translateX(${-p * (t.scrollWidth - window.innerWidth)}px)`;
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
    document.documentElement.style.overflow = card || puzzle ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [card, puzzle]);

  const c = card ? cards[card] : null;

  return (
    <>
      <h1 className="sr-only">L&apos;atelier d&apos;İlayda : ateliers d&apos;art-thérapie et de peinture</h1>
      <div ref={section} className="relative h-[520svh]">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div ref={track} className="flex h-full w-max will-change-transform">
            {/* Panneau carton avec la liste */}
            <div className="relative flex h-full w-[min(100vw,520px)] shrink-0 items-center justify-center bg-[#c9965b] ring-4 ring-[#1d1d1b]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#1d1d1b12_1.5px,transparent_1.5px)] [background-size:14px_14px]" />
              <TodoList done={done} />
            </div>

            {/* L'atelier dessiné */}
            <svg viewBox="0 0 3400 1000" preserveAspectRatio="xMinYMax slice" className="h-full w-auto shrink-0" aria-label="L'atelier d'İlayda">
              <defs>
                <pattern id="boards" width="80" height="1000" patternUnits="userSpaceOnUse">
                  <rect width="80" height="1000" fill="#f8f1e1" />
                  <line x1="0" y1="0" x2="0" y2="1000" stroke={INK} strokeOpacity="0.15" strokeWidth="3" />
                </pattern>
              </defs>
              {/* Mur, plinthe, sol */}
              <rect width="3400" height="800" fill="url(#boards)" />
              <rect y="770" width="3400" height="30" fill="#e5d6b8" stroke={INK} strokeWidth="4" />
              <rect y="800" width="3400" height="200" fill="#2e57c7" stroke={INK} strokeWidth="4" />
              {[220, 760, 1400, 2100, 2800].map((x) => (
                <path key={x} d={`M${x} 870 q30 -14 60 0 t60 0`} fill="none" stroke="#fdfaf3" strokeOpacity="0.5" strokeWidth="4" />
              ))}

              {/* Lampes suspendues */}
              {[500, 1500, 2600].map((x) => (
                <g key={x}>
                  <line x1={x} y1="0" x2={x} y2="150" stroke={INK} strokeWidth="4" />
                  <path d={`M${x - 60} 210 q60 -80 120 0 z`} fill="#2e57c7" stroke={INK} strokeWidth="5" />
                  <ellipse cx={x} cy="212" rx="16" ry="8" fill="#ffe39a" stroke={INK} strokeWidth="3" />
                </g>
              ))}

              {/* 1. Coin fauteuil → art-thérapie */}
              <g>
                <rect x="120" y="260" width="200" height="250" fill="#fdfaf3" stroke={INK} strokeWidth="5" />
                <image href="/ilayda/portrait-bougie.jpg" x="135" y="275" width="170" height="220" preserveAspectRatio="xMidYMid slice" />
                <Spot label="Le fauteuil : l'art-thérapie" onClick={() => open("therapie")} done={done.has("therapie")} at={[340, 560]}>
                  <g className="transition-transform duration-300 [transform-box:fill-box] origin-bottom group-hover:-translate-y-2">
                    <path d="M180 640 q0 -90 80 -90 h160 q80 0 80 90 v120 h-320 z" fill="#9fd3cf" stroke={INK} strokeWidth="5" />
                    <rect x="160" y="660" width="60" height="120" rx="20" fill="#8cc4bf" stroke={INK} strokeWidth="5" />
                    <rect x="460" y="660" width="60" height="120" rx="20" fill="#8cc4bf" stroke={INK} strokeWidth="5" />
                    <rect x="210" y="700" width="260" height="70" rx="12" fill="#a9dcd8" stroke={INK} strokeWidth="5" />
                    <line x1="200" y1="780" x2="200" y2="820" stroke={INK} strokeWidth="6" />
                    <line x1="480" y1="780" x2="480" y2="820" stroke={INK} strokeWidth="6" />
                  </g>
                </Spot>
              </g>
              <path d="M600 800 q-10 -140 60 -230 q30 120 -10 230 z M660 800 q20 -170 120 -220 q-10 140 -80 220 z" fill="#5c9a5b" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
              <path d="M610 800 h120 l-12 -60 h-96 z" fill="#c8735a" stroke={INK} strokeWidth="5" />

              {/* 2. Panneau en liège → puzzle */}
              <Spot label="Le panneau : reconstituer la toile" onClick={() => setPuzzle(true)} done={done.has("puzzle")} at={[1410, 160]}>
                <rect x="900" y="150" width="520" height="420" rx="10" fill="#c9965b" stroke={INK} strokeWidth="6" className="transition-colors group-hover:fill-[#d8a66a]" />
                {[
                  [940, 190, -6, "/ilayda/oeuvre-bleu-orange.jpg"],
                  [1090, 230, 5, "/ilayda/oeuvre-jaune-vert.jpg"],
                  [1250, 180, -3, "/ilayda/oeuvre-bleu-blanc.jpg"],
                  [990, 380, 7, "/ilayda/oeuvre-jaune-vert.jpg"],
                  [1170, 390, -8, "/ilayda/portrait-atelier.jpg"],
                ].map(([x, y, r, src], k) => (
                  <g key={k} transform={`rotate(${r} ${Number(x) + 60} ${Number(y) + 70})`}>
                    <rect x={Number(x)} y={Number(y)} width="120" height="140" fill="#fdfaf3" stroke={INK} strokeWidth="4" />
                    <image href={String(src)} x={Number(x) + 8} y={Number(y) + 8} width="104" height="104" preserveAspectRatio="xMidYMid slice" />
                    <circle cx={Number(x) + 60} cy={Number(y) + 6} r="7" fill="#c2521f" stroke={INK} strokeWidth="3" />
                  </g>
                ))}
                <g>
                  <rect x="1290" y="420" width="190" height="96" fill="#fdfaf3" stroke={INK} strokeWidth="4" transform="rotate(4 1385 468)" />
                  <text x="1385" y="460" textAnchor="middle" className="v3-hand" fontSize="28" fill={INK} transform="rotate(4 1385 468)">
                    Aidez-moi à
                  </text>
                  <text x="1385" y="494" textAnchor="middle" className="v3-hand" fontSize="28" fill={INK} transform="rotate(4 1385 468)">
                    finir la toile
                  </text>
                </g>
              </Spot>

              {/* 3. Chevalet + table de peinture → initiation */}
              <Spot label="Le chevalet : apprendre à peindre" onClick={() => open("initiation")} done={done.has("initiation")} at={[1890, 260]}>
                <line x1="1640" y1="800" x2="1760" y2="230" stroke="#8b6a45" strokeWidth="16" strokeLinecap="round" />
                <line x1="1880" y1="800" x2="1760" y2="230" stroke="#8b6a45" strokeWidth="16" strokeLinecap="round" />
                <line x1="1760" y1="300" x2="1780" y2="810" stroke="#8b6a45" strokeWidth="12" strokeLinecap="round" />
                <g className="transition-transform duration-300 [transform-box:fill-box] origin-bottom group-hover:-rotate-2">
                  <rect x="1650" y="270" width="230" height="320" fill="#fdfaf3" stroke={INK} strokeWidth="6" />
                  <image href="/ilayda/oeuvre-jaune-vert.jpg" x="1660" y="280" width="210" height="300" preserveAspectRatio="xMidYMid slice" />
                </g>
                <rect x="1630" y="590" width="270" height="18" fill="#8b6a45" stroke={INK} strokeWidth="4" />
              </Spot>
              {/* Table avec pots */}
              <rect x="1960" y="600" width="300" height="24" fill="#e5d6b8" stroke={INK} strokeWidth="5" />
              <line x1="1990" y1="624" x2="1990" y2="800" stroke={INK} strokeWidth="8" />
              <line x1="2230" y1="624" x2="2230" y2="800" stroke={INK} strokeWidth="8" />
              {[
                [1990, "#2e57c7"],
                [2050, "#f2b33d"],
                [2110, "#c2521f"],
                [2170, "#5c9a5b"],
              ].map(([x, col]) => (
                <g key={String(x)}>
                  <rect x={Number(x)} y="540" width="46" height="60" rx="6" fill="#fdfaf3" stroke={INK} strokeWidth="4" />
                  <rect x={Number(x)} y="540" width="46" height="22" rx="6" fill={String(col)} stroke={INK} strokeWidth="4" />
                </g>
              ))}
              <path d="M2215 600 l40 -120" stroke="#8b6a45" strokeWidth="8" strokeLinecap="round" />
              <path d="M2250 486 l10 -18" stroke={INK} strokeWidth="10" strokeLinecap="round" />

              {/* Étagère */}
              <rect x="2000" y="330" width="260" height="16" fill="#8b6a45" stroke={INK} strokeWidth="4" />
              <path d="M2040 330 q-10 -70 25 -90 h20 q20 30 5 90z" fill="#fdfaf3" stroke={INK} strokeWidth="4" />
              <path d="M2060 240 q-30 -60 -10 -90 M2070 240 q20 -60 50 -80 M2065 240 q0 -50 10 -100" fill="none" stroke="#c2521f" strokeWidth="5" />
              <rect x="2150" y="270" width="70" height="60" fill="#f2b33d" stroke={INK} strokeWidth="4" />

              {/* 4. Grande table avec plusieurs toiles → ateliers privés */}
              <Spot label="La grande table : les ateliers privés" onClick={() => open("prive")} done={done.has("prive")} at={[2950, 480]}>
                <rect x="2400" y="560" width="560" height="30" fill="#e5d6b8" stroke={INK} strokeWidth="6" className="transition-colors group-hover:fill-[#f2e2bf]" />
                <line x1="2440" y1="590" x2="2440" y2="800" stroke={INK} strokeWidth="9" />
                <line x1="2920" y1="590" x2="2920" y2="800" stroke={INK} strokeWidth="9" />
                {[2430, 2560, 2690, 2820].map((x, k) => (
                  <g key={x} className="transition-transform duration-300 [transform-box:fill-box] origin-bottom group-hover:-translate-y-1.5" style={{ transitionDelay: `${k * 40}ms` }}>
                    <rect x={x} y="470" width="110" height="88" fill="#fdfaf3" stroke={INK} strokeWidth="4" />
                    <rect x={x + 10} y="480" width="90" height="68" fill={["#2e57c7", "#f2b33d", "#c2521f", "#5c9a5b"][k]} opacity="0.85" />
                    <path d={`M${x + 20} ${530} q20 -30 40 -5 t30 -10`} fill="none" stroke="#fdfaf3" strokeWidth="5" />
                  </g>
                ))}
                {[2470, 2700, 2900].map((x) => (
                  <g key={x}>
                    <rect x={x - 30} y="650" width="70" height="16" fill="#8b6a45" stroke={INK} strokeWidth="4" />
                    <line x1={x - 22} y1="666" x2={x - 22} y2="800" stroke={INK} strokeWidth="6" />
                    <line x1={x + 32} y1="666" x2={x + 32} y2="800" stroke={INK} strokeWidth="6" />
                  </g>
                ))}
              </Spot>

              {/* Fenêtre + porte de sortie */}
              <rect x="3030" y="200" width="300" height="260" fill="#cfe6f2" stroke={INK} strokeWidth="6" />
              <line x1="3180" y1="200" x2="3180" y2="460" stroke={INK} strokeWidth="5" />
              <line x1="3030" y1="330" x2="3330" y2="330" stroke={INK} strokeWidth="5" />
              <path d="M3060 300 q40 -20 70 0 q25 -25 50 0" fill="#fdfaf3" stroke={INK} strokeWidth="3" />
            </svg>

            {/* Fin : sortie vers le contact */}
            <div className="relative flex h-full w-[min(100vw,560px)] shrink-0 flex-col items-center justify-center gap-6 bg-[#1f3fbf] px-8 text-center text-[#fdfaf3]">
              <p className="v3-hand text-4xl leading-tight md:text-5xl">Une place vous attend à la table.</p>
              <p className="v3-hand text-2xl opacity-80">Dites-moi quel atelier vous tente, je vous réponds vite.</p>
              <CurtainLink href="/proposition-3/contact" className="v3-hand cursor-pointer rounded-lg bg-[#fdfaf3] px-5 py-2 text-2xl text-[#1d1d1b] shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b] hover:bg-[#ffe39a]">
                M&apos;écrire une lettre →
              </CurtainLink>
            </div>
          </div>

          {/* Petite liste toujours accessible */}
          <button
            type="button"
            onClick={() => setList((v) => !v)}
            aria-label="Voir la liste du programme"
            className="v3-hand absolute right-5 bottom-20 z-20 grid size-16 cursor-pointer place-items-center rounded-md bg-[#fdfaf3] text-lg leading-none shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b] md:right-8 md:bottom-8"
          >
            {done.size}/4
            <span className="text-sm">liste</span>
          </button>
          {list && <TodoList done={done} className="absolute right-5 bottom-40 z-20 md:right-8 md:bottom-28" />}
        </div>
      </div>

      {/* Fiche d'atelier */}
      {c && (
        <div className="fixed inset-0 z-[45] grid place-items-center bg-[#1d1d1b]/50 p-5" onClick={() => setCard(null)} role="dialog" aria-modal aria-label={c.title}>
          <div onClick={(e) => e.stopPropagation()} className="v3-pop relative w-full max-w-lg">
            <div className="v3-torn bg-[#f4f1e8] px-7 pt-10 pb-9 md:px-10">
              <p className="v3-hand text-2xl text-[#c2521f]">{c.tag}</p>
              <h2 className="v3-hand text-5xl leading-none font-bold">{c.title}</h2>
              <p className="v3-hand mt-4 text-[22px] leading-snug">{c.text}</p>
              <dl className="v3-hand mt-5 grid grid-cols-3 gap-3 border-t-2 border-dashed border-[#1d1d1b]/30 pt-4">
                {c.details.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-lg opacity-60">{k}</dt>
                    <dd className="text-2xl leading-tight">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={contactHref}
                  target="_blank"
                  rel="noreferrer"
                  className="v3-hand rounded-lg bg-[#1f3fbf] px-5 py-2 text-2xl text-[#fdfaf3] shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b] transition-transform hover:-translate-y-0.5"
                >
                  Réserver une place
                </a>
                <button type="button" onClick={() => setCard(null)} className="v3-hand cursor-pointer text-2xl underline underline-offset-4">
                  Continuer la visite
                </button>
              </div>
            </div>
            <span className="absolute -top-3 left-10 h-7 w-24 rotate-[-6deg] bg-[#e9dcb8]/90" />
          </div>
        </div>
      )}

      {puzzle && (
        <Puzzle
          onDone={() => mark("puzzle")}
          onClose={() => setPuzzle(false)}
        />
      )}
    </>
  );
}
