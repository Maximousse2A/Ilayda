"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CharacterG } from "@/components/v3/character";
import { CurtainLink, useScene } from "@/components/v3/chrome";
import { Puzzle } from "@/components/v3/puzzle";
import { cn } from "@/lib/utils";

const INK = "#1d1d1b";
const SW = 5;

type Task = "tablier" | "toile" | "puzzle" | "the" | "bougie";

const tasks: { id: Task; fr: string; en: string }[] = [
  { id: "tablier", fr: "Accrocher le tablier", en: "Hang up the apron" },
  { id: "toile", fr: "Aider İlayda à finir sa toile", en: "Help İlayda finish her painting" },
  { id: "puzzle", fr: "Reconstituer la toile du panneau", en: "Piece the painting back together" },
  { id: "the", fr: "Préparer un thé", en: "Make a cup of tea" },
  { id: "bougie", fr: "Allumer la bougie", en: "Light the candle" },
];

/* Couleurs de ses toiles, pour le coloriage */
const PALETTE = ["#1f3fbf", "#d9622b", "#f2b33d", "#5c9a5b", "#fdfaf3"];
const REGIONS = [
  "M60 60 q80 -30 160 10 q-20 70 -90 80 q-60 -20 -70 -90z",
  "M220 70 q60 10 80 70 q-40 60 -110 40 q-10 -60 30 -110z",
  "M70 160 q60 -10 110 30 q10 80 -40 120 q-70 -10 -70 -150z",
  "M190 190 q70 -30 110 40 q10 80 -60 110 q-60 -30 -50 -150z",
  "M90 320 q60 -20 120 10 q40 50 10 90 q-90 20 -130 -100z",
];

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
      {!done && <circle className="v3-star pointer-events-none" cx={at[0]} cy={at[1]} r="15" fill="#d9622b" stroke={INK} strokeWidth="3" />}
    </g>
  );
}

function TodoList({ done, className }: { done: Set<Task>; className?: string }) {
  const { t } = useScene();
  return (
    <div className={cn("relative w-[300px] -rotate-2 bg-[#fdfaf3] px-6 pt-7 pb-6 shadow-[4px_4px_0_#1d1d1b] ring-2 ring-[#1d1d1b]", className)}>
      <span className="absolute -top-3 left-6 h-6 w-20 rotate-[-8deg] bg-[#e9dcb8]/90" />
      <span className="absolute -top-3 right-6 h-6 w-20 rotate-[8deg] bg-[#e9dcb8]/90" />
      <p className="v3-hand text-center text-3xl text-[#c2521f] underline decoration-2 underline-offset-4">{t("Liste du jour", "Today's list")}</p>
      <ul className="v3-hand mt-4 space-y-2.5 text-[21px] leading-tight">
        {tasks.map((m) => (
          <li key={m.id} className="flex items-start gap-3 border-b border-dashed border-[#1d1d1b]/30 pb-2">
            <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-sm ring-2 ring-[#1d1d1b]", done.has(m.id) && "bg-[#f2b33d]")}>{done.has(m.id) ? "✓" : ""}</span>
            <span className={cn(done.has(m.id) && "line-through opacity-50")}>{t(m.fr, m.en)}</span>
          </li>
        ))}
      </ul>
      <p className="v3-hand mt-4 text-xl">
        {t("Défilez vers la droite et touchez les objets", "Scroll right and tap the objects")} <span className="text-[#c2521f]">●</span>
      </p>
      <p className="v3-hand text-lg opacity-60">{t("( promenez-vous dans la maison )", "( feel free to wander around )")}</p>
    </div>
  );
}

/* Mini-jeu : colorier la toile avec les couleurs d'İlayda */
function Coloring({ fills, setFills, onClose }: { fills: (string | null)[]; setFills: (f: (string | null)[]) => void; onClose: () => void }) {
  const { t } = useScene();
  const [color, setColor] = useState(PALETTE[0]);
  const done = fills.every(Boolean);
  return (
    <div className="fixed inset-0 z-[45] flex flex-col items-center justify-center gap-6 bg-[#f7f3ea]/95 px-4 pb-16" role="dialog" aria-modal aria-label={t("Colorier la toile", "Colour the painting")}>
      <p className="v3-hand text-center text-3xl">{done ? t("Magnifique ! Elle est finie.", "Beautiful! It's finished.") : t("Choisis une couleur, puis touche une forme.", "Pick a colour, then tap a shape.")}</p>
      <svg viewBox="0 0 360 460" className="h-[min(56svh,460px)] w-auto bg-[#fdfaf3] shadow-[6px_6px_0_#1d1d1b] ring-4 ring-[#1d1d1b]">
        {REGIONS.map((d, i) => (
          <path
            key={i}
            d={d}
            fill={fills[i] ?? "#ffffff"}
            stroke={INK}
            strokeWidth="4"
            strokeDasharray={fills[i] ? undefined : "8 6"}
            className="cursor-pointer transition-[fill] duration-300 hover:opacity-80"
            onClick={() => {
              const next = [...fills];
              next[i] = color;
              setFills(next);
            }}
          />
        ))}
      </svg>
      <div className="flex items-center gap-3 rounded-full bg-[#e9c891] px-4 py-2 ring-2 ring-[#1d1d1b]">
        {PALETTE.map((c) => (
          <button
            key={c}
            type="button"
            aria-label={c}
            onClick={() => setColor(c)}
            className={cn("size-10 cursor-pointer rounded-full ring-2 ring-[#1d1d1b] transition-transform", color === c && "scale-125 ring-4")}
            style={{ background: c }}
          />
        ))}
      </div>
      <button type="button" onClick={onClose} className="v3-hand cursor-pointer rounded-md bg-[#fdfaf3] px-4 text-2xl ring-2 ring-[#1d1d1b] hover:bg-[#ffe39a]">
        {done ? t("Retourner dans la maison", "Back to the house") : t("Laisser pour plus tard", "Leave for now")}
      </button>
    </div>
  );
}

export function House() {
  const { t } = useScene();
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState<Set<Task>>(new Set());
  const [list, setList] = useState(false);
  const [puzzle, setPuzzle] = useState(false);
  const [coloring, setColoring] = useState(false);
  const [fills, setFills] = useState<(string | null)[]>(REGIONS.map(() => null));
  const [bubble, setBubble] = useState<string | null>(null);

  const mark = (id: Task, msg?: string) => {
    setDone((d) => new Set(d).add(id));
    if (msg) setBubble(msg);
  };

  useEffect(() => {
    if (fills.every(Boolean) && !done.has("toile")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- la tâche se coche quand la toile est finie
      mark("toile", t("Merci, tu peins comme moi !", "Thanks, you paint just like me!"));
    }
  });

  useEffect(() => {
    if (!bubble) return;
    const id = setTimeout(() => setBubble(null), 2800);
    return () => clearTimeout(id);
  }, [bubble]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = section.current;
      const tr = track.current;
      if (!el || !tr) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      tr.style.transform = `translateX(${-p * (tr.scrollWidth - window.innerWidth)}px)`;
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
    document.documentElement.style.overflow = puzzle || coloring ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [puzzle, coloring]);

  const apron = done.has("tablier");
  const tea = done.has("the");
  const candle = done.has("bougie");
  const all = done.size === tasks.length;

  return (
    <>
      <h1 className="sr-only">{t("Chez İlayda", "At İlayda's")}</h1>
      <div ref={section} className="relative h-[640svh]">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div ref={track} className="flex h-full w-max will-change-transform">
            {/* Panneau carton avec la liste */}
            <div className="relative flex h-full w-[min(100vw,520px)] shrink-0 items-center justify-center bg-[#c9965b] ring-4 ring-[#1d1d1b]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#1d1d1b12_1.5px,transparent_1.5px)] [background-size:14px_14px]" />
              <TodoList done={done} />
            </div>

            <svg viewBox="0 0 4200 1000" preserveAspectRatio="xMinYMax slice" className="h-full w-auto shrink-0" aria-label={t("L'intérieur de la maison", "Inside the house")}>
              <defs>
                <pattern id="boards" width="80" height="1000" patternUnits="userSpaceOnUse">
                  <rect width="80" height="1000" fill="#f8f1e1" />
                  <line x1="0" y1="0" x2="0" y2="1000" stroke={INK} strokeOpacity="0.15" strokeWidth="3" />
                </pattern>
                <pattern id="check" width="40" height="40" patternUnits="userSpaceOnUse">
                  <rect width="40" height="40" fill="#fdfaf3" />
                  <rect width="20" height="20" fill="#e57a3f" />
                  <rect x="20" y="20" width="20" height="20" fill="#e57a3f" />
                </pattern>
                <radialGradient id="candleglow">
                  <stop offset="0" stopColor="#ffd36b" stopOpacity="0.8" />
                  <stop offset="1" stopColor="#ffd36b" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="4200" height="800" fill="url(#boards)" />
              <rect y="770" width="4200" height="30" fill="#e5d6b8" stroke={INK} strokeWidth="4" />
              <rect y="800" width="4200" height="200" fill="#2e57c7" stroke={INK} strokeWidth="4" />
              {[220, 900, 1600, 2300, 3000, 3700].map((x) => (
                <path key={x} d={`M${x} 880 q30 -14 60 0 t60 0`} fill="none" stroke="#fdfaf3" strokeOpacity="0.5" strokeWidth="4" />
              ))}
              {[700, 1500, 2700].map((x) => (
                <g key={x}>
                  <line x1={x} y1="0" x2={x} y2="150" stroke={INK} strokeWidth="4" />
                  <path d={`M${x - 60} 210 q60 -80 120 0 z`} fill="#2e57c7" stroke={INK} strokeWidth="5" />
                  <ellipse cx={x} cy="212" rx="16" ry="8" fill="#ffe39a" stroke={INK} strokeWidth="3" />
                </g>
              ))}

              {/* ───── 1. Dressing : portant, tas de vêtements, miroir ───── */}
              <rect x="80" y="230" width="20" height="560" fill="#8b6a45" stroke={INK} strokeWidth="4" />
              <rect x="520" y="230" width="20" height="560" fill="#8b6a45" stroke={INK} strokeWidth="4" />
              <rect x="70" y="220" width="480" height="22" rx="10" fill="#8b6a45" stroke={INK} strokeWidth="4" />
              {[160, 230, 300, 370].map((x, k) => (
                <g key={x}>
                  <path d={`M${x} 242 v12 q-30 10 -30 26 h60 q0 -16 -30 -26`} fill="none" stroke={INK} strokeWidth="4" />
                  {k < 2 && <rect x={x - 32} y="282" width="64" height={k ? 170 : 130} rx="8" fill={k ? "#9fd3cf" : "#f2b33d"} stroke={INK} strokeWidth="4" />}
                </g>
              ))}
              {/* Le tablier, d'abord par terre, puis accroché */}
              <Spot label={t("Accrocher le tablier", "Hang up the apron")} onClick={() => mark("tablier", t("Merci ! Il était par terre depuis ce matin.", "Thanks! It's been on the floor all morning."))} done={apron} at={[330, 690]}>
                {!apron && (
                  <g>
                    <path d="M180 790 q40 -60 120 -50 q60 -30 120 20 q40 0 40 30z" fill="#e9c891" stroke={INK} strokeWidth="4" />
                    <path d="M250 780 q20 -50 80 -40 l30 40z" fill="#2e57c7" stroke={INK} strokeWidth="4" />
                    <circle cx="300" cy="765" r="6" fill="#d9622b" />
                  </g>
                )}
                {apron && (
                  <g className="v3-pop" style={{ transformOrigin: "370px 300px", transformBox: "view-box" }}>
                    <path d="M340 282 h60 l10 140 h-80z" fill="#2e57c7" stroke={INK} strokeWidth="4" />
                    <circle cx="360" cy="330" r="6" fill="#d9622b" />
                    <circle cx="380" cy="360" r="5" fill="#f2b33d" />
                  </g>
                )}
                <rect x="160" y="700" width="320" height="100" fill="transparent" />
              </Spot>
              {/* Miroir avec İlayda */}
              <rect x="640" y="230" width="260" height="560" rx="130" fill="#d9a93c" stroke={INK} strokeWidth={SW} />
              <rect x="664" y="254" width="212" height="512" rx="106" fill="#dbeef6" stroke={INK} strokeWidth="4" />
              <path d="M700 330 l60 -60 M720 380 l90 -90" stroke="#fdfaf3" strokeWidth="8" strokeLinecap="round" />
              <CharacterG x={640} y={500} scale={0.9} />
              <ellipse cx="460" cy="840" rx="220" ry="40" fill="#e9c891" stroke={INK} strokeWidth="4" />

              {/* ───── 2. Salon : fauteuil, ours, plante, panneau en liège (puzzle) ───── */}
              <path d="M1080 650 q0 -110 90 -110 h180 q90 0 90 110 v120 h-360 z" fill="#9fd3cf" stroke={INK} strokeWidth={SW} />
              <rect x="1050" y="660" width="70" height="130" rx="22" fill="#8cc4bf" stroke={INK} strokeWidth={SW} />
              <rect x="1410" y="660" width="70" height="130" rx="22" fill="#8cc4bf" stroke={INK} strokeWidth={SW} />
              <rect x="1110" y="700" width="310" height="80" rx="14" fill="#a9dcd8" stroke={INK} strokeWidth={SW} />
              {/* Ours en peluche */}
              <g>
                <circle cx="1200" cy="650" r="34" fill="#b97a45" stroke={INK} strokeWidth="4" />
                <circle cx="1176" cy="620" r="12" fill="#b97a45" stroke={INK} strokeWidth="4" />
                <circle cx="1224" cy="620" r="12" fill="#b97a45" stroke={INK} strokeWidth="4" />
                <ellipse cx="1200" cy="712" rx="34" ry="28" fill="#b97a45" stroke={INK} strokeWidth="4" />
                <circle cx="1190" cy="646" r="3" fill={INK} />
                <circle cx="1210" cy="646" r="3" fill={INK} />
                <ellipse cx="1200" cy="660" rx="9" ry="6" fill="#e9c891" stroke={INK} strokeWidth="2" />
              </g>
              <path d="M1560 800 q-10 -160 60 -260 q30 140 -10 260z M1620 800 q20 -190 130 -250 q-10 160 -90 250z M1590 800 q-60 -120 -140 -150 q30 110 110 150z" fill="#5c9a5b" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
              <path d="M1540 800 h140 l-14 -60 h-112z" fill="#fdfaf3" stroke={INK} strokeWidth={SW} />
              <ellipse cx="1260" cy="850" rx="260" ry="40" fill="#f2d84a" stroke={INK} strokeWidth="4" />

              <Spot label={t("Le panneau : reconstituer la toile", "The board: piece the painting together")} onClick={() => setPuzzle(true)} done={done.has("puzzle")} at={[1910, 150]}>
                <rect x="1800" y="150" width="520" height="420" rx="10" fill="#c9965b" stroke={INK} strokeWidth="6" className="transition-colors group-hover:fill-[#d8a66a]" />
                {[
                  [1840, 190, -6, "/ilayda/oeuvre-bleu-orange.jpg"],
                  [1990, 230, 5, "/ilayda/oeuvre-jaune-vert.jpg"],
                  [2150, 180, -3, "/ilayda/oeuvre-bleu-blanc.jpg"],
                  [1890, 380, 7, "/ilayda/portrait-bougie.jpg"],
                  [2070, 390, -8, "/ilayda/portrait-atelier.jpg"],
                ].map(([x, y, r, src], k) => (
                  <g key={k} transform={`rotate(${r} ${Number(x) + 60} ${Number(y) + 70})`}>
                    <rect x={Number(x)} y={Number(y)} width="120" height="140" fill="#fdfaf3" stroke={INK} strokeWidth="4" />
                    <image href={String(src)} x={Number(x) + 8} y={Number(y) + 8} width="104" height="104" preserveAspectRatio="xMidYMid slice" />
                    <circle cx={Number(x) + 60} cy={Number(y) + 6} r="7" fill="#c2521f" stroke={INK} strokeWidth="3" />
                  </g>
                ))}
                {/* Ciseaux et sac en toile accrochés */}
                <path d="M1760 200 q-60 0 -60 70 v120 h110 v-120 q0 -70 -50 -70" fill="#fdfaf3" stroke={INK} strokeWidth="4" />
                <text x="1755" y="330" textAnchor="middle" className="v3-hand" fontSize="26" fontWeight="700" fill="#2e57c7">
                  {t("BONNE", "GOOD")}
                </text>
                <text x="1755" y="360" textAnchor="middle" className="v3-hand" fontSize="26" fontWeight="700" fill="#2e57c7">
                  {t("JOURNÉE", "DAY")}
                </text>
              </Spot>
              <g>
                <rect x="2220" y="430" width="190" height="96" fill="#fdfaf3" stroke={INK} strokeWidth="4" transform="rotate(4 2315 478)" />
                <text x="2315" y="470" textAnchor="middle" className="v3-hand" fontSize="28" fill={INK} transform="rotate(4 2315 478)">
                  {t("Un morceau", "A piece")}
                </text>
                <text x="2315" y="504" textAnchor="middle" className="v3-hand" fontSize="28" fill={INK} transform="rotate(4 2315 478)">
                  {t("s'est envolé…", "flew away…")}
                </text>
              </g>

              {/* ───── 3. Coin peinture : İlayda de dos au chevalet (coloriage) ───── */}
              <rect x="2480" y="330" width="220" height="16" fill="#8b6a45" stroke={INK} strokeWidth="4" />
              <rect x="2500" y="270" width="60" height="60" fill="#f2b33d" stroke={INK} strokeWidth="4" />
              <path d="M2515 270 l-10 -50 M2530 270 l6 -56 M2545 270 l16 -46" stroke="#8b6a45" strokeWidth="6" strokeLinecap="round" />
              <path d="M2600 330 q-14 -50 18 -66 h20 q32 16 18 66z" fill="#fdfaf3" stroke={INK} strokeWidth="4" />
              <circle cx="2612" cy="240" r="16" fill="#d9622b" stroke={INK} strokeWidth="3" />
              <circle cx="2646" cy="230" r="16" fill="#d9622b" stroke={INK} strokeWidth="3" />
              <Spot label={t("Le chevalet : finir la toile", "The easel: finish the painting")} onClick={() => setColoring(true)} done={done.has("toile")} at={[3080, 270]}>
                <line x1="2880" y1="800" x2="2980" y2="250" stroke="#8b6a45" strokeWidth="16" strokeLinecap="round" />
                <line x1="3100" y1="800" x2="2980" y2="250" stroke="#8b6a45" strokeWidth="16" strokeLinecap="round" />
                <g transform="translate(2880 280) scale(0.55)" className="transition-transform">
                  <rect x="-10" y="-10" width="380" height="480" fill="#fdfaf3" stroke={INK} strokeWidth="9" />
                  {REGIONS.map((d, i) => (
                    <path key={i} d={d} fill={fills[i] ?? "#fdfaf3"} stroke={INK} strokeWidth="6" strokeDasharray={fills[i] ? undefined : "10 8"} />
                  ))}
                </g>
                <rect x="2860" y="540" width="250" height="18" fill="#8b6a45" stroke={INK} strokeWidth="4" />
              </Spot>
              {/* Tabouret + İlayda de dos */}
              <rect x="2700" y="640" width="120" height="20" rx="6" fill="#8b6a45" stroke={INK} strokeWidth="4" />
              <path d="M2712 660 l-12 140 M2808 660 l12 140" stroke={INK} strokeWidth="7" strokeLinecap="round" />
              <CharacterG pose="back" x={2650} y={400} scale={0.95} />
              {/* Pots de peinture par terre */}
              {[
                [3180, "#2e57c7"],
                [3240, "#f2b33d"],
              ].map(([x, c]) => (
                <g key={String(x)}>
                  <rect x={Number(x)} y="740" width="50" height="56" rx="6" fill="#fdfaf3" stroke={INK} strokeWidth="4" />
                  <rect x={Number(x)} y="740" width="50" height="18" rx="6" fill={String(c)} stroke={INK} strokeWidth="4" />
                </g>
              ))}
              <path d="M3130 810 q40 10 90 -4" fill="none" stroke="#d9622b" strokeWidth="10" strokeLinecap="round" opacity="0.7" />

              {/* ───── 4. Cuisine ───── */}
              {/* Fenêtre */}
              <rect x="3350" y="200" width="300" height="230" fill="#cfe6f2" stroke={INK} strokeWidth="6" />
              <line x1="3500" y1="200" x2="3500" y2="430" stroke={INK} strokeWidth="5" />
              <rect x="3350" y="300" width="300" height="10" fill="#9cc3db" />
              <path d="M3380 290 q40 -20 70 0 q25 -25 50 0" fill="#fdfaf3" stroke={INK} strokeWidth="3" />
              {/* Étagère haute */}
              <rect x="3720" y="160" width="420" height="140" fill="#cfe6f2" stroke={INK} strokeWidth="5" />
              <line x1="3930" y1="160" x2="3930" y2="300" stroke={INK} strokeWidth="5" />
              <ellipse cx="3800" cy="270" rx="44" ry="10" fill="#fdfaf3" stroke={INK} strokeWidth="3" />
              <ellipse cx="3800" cy="258" rx="40" ry="9" fill="#fdfaf3" stroke={INK} strokeWidth="3" />
              <rect x="3990" y="210" width="40" height="70" rx="6" fill="#fdfaf3" stroke={INK} strokeWidth="3" />
              <rect x="4050" y="225" width="40" height="55" rx="6" fill="#f2b33d" stroke={INK} strokeWidth="3" />
              {/* Ustensiles suspendus */}
              <line x1="3720" y1="340" x2="4140" y2="340" stroke="#8b6a45" strokeWidth="8" />
              {[3760, 3820, 3880, 4060].map((x, k) => (
                <path key={x} d={k === 3 ? `M${x} 340 v20 q-20 0 -20 30 q0 30 20 30 q20 0 20 -30 q0 -30 -20 -30` : `M${x} 340 v90 m-12 0 h24 v30 h-24z`} fill="#c9965b" stroke={INK} strokeWidth="4" />
              ))}
              {/* Plan de travail */}
              <rect x="3700" y="560" width="460" height="240" fill="#f4e3b8" stroke={INK} strokeWidth={SW} />
              <rect x="3690" y="540" width="480" height="28" fill="#e5d6b8" stroke={INK} strokeWidth={SW} />
              {[3720, 3880, 4040].map((x) => (
                <g key={x}>
                  <rect x={x} y="600" width="120" height="170" fill="none" stroke={INK} strokeWidth="4" />
                  <circle cx={x + 60} cy="620" r="6" fill={INK} />
                </g>
              ))}
              <rect x="3720" y="520" width="200" height="20" rx="4" fill="#2b2b29" stroke={INK} strokeWidth="3" />
              {/* Bouilloire → thé */}
              <Spot label={t("La bouilloire : préparer un thé", "The kettle: make some tea")} onClick={() => mark("the", t("Un thé à la menthe, parfait pour peindre.", "Mint tea, perfect for painting."))} done={tea} at={[3880, 420]}>
                <path d="M3760 520 q-10 -70 50 -80 h20 q60 10 50 80z" fill="#d9622b" stroke={INK} strokeWidth={SW} className="transition-transform [transform-box:fill-box] origin-bottom group-hover:-rotate-3" />
                <path d="M3870 470 q30 -10 40 -40" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
                <path d="M3780 452 q30 -40 60 0" fill="none" stroke={INK} strokeWidth="5" />
                {tea && (
                  <g>
                    {[0, 0.8, 1.6].map((d) => (
                      <circle key={d} className="v3-steam" style={{ animationDelay: `${d}s` }} cx="3912" cy="420" r="12" fill="#fdfaf3" stroke={INK} strokeWidth="2" />
                    ))}
                    <g className="v3-pop" style={{ transformOrigin: "3990px 520px", transformBox: "view-box" }}>
                      <path d="M3960 470 h60 v40 q0 14 -14 14 h-32 q-14 0 -14 -14z" fill="#fdfaf3" stroke={INK} strokeWidth="4" />
                      <path d="M4020 482 q20 0 20 14 q0 14 -20 14" fill="none" stroke={INK} strokeWidth="4" />
                      <rect x="3966" y="478" width="48" height="10" fill="#9a6a3a" />
                    </g>
                  </g>
                )}
              </Spot>
              {/* Petite table avec la bougie */}
              <rect x="3420" y="620" width="200" height="20" fill="#8b6a45" stroke={INK} strokeWidth="4" />
              <path d="M3440 640 l-8 160 M3600 640 l8 160" stroke={INK} strokeWidth="7" strokeLinecap="round" />
              <Spot label={t("La bougie : l'allumer", "The candle: light it")} onClick={() => mark("bougie", t("Voilà, c'est plus doux comme ça.", "There, much cosier."))} done={candle} at={[3560, 520]}>
                {candle && <circle cx="3520" cy="540" r="120" fill="url(#candleglow)" />}
                <rect x="3496" y="540" width="48" height="16" rx="4" fill="#d9a93c" stroke={INK} strokeWidth="4" />
                <rect x="3506" y="480" width="28" height="64" fill="#fdfaf3" stroke={INK} strokeWidth="4" />
                <line x1="3520" y1="480" x2="3520" y2="468" stroke={INK} strokeWidth="3" />
                {candle && <path className="v3-flame" d="M3520 470 q-12 -16 0 -40 q12 24 0 40z" fill="#f2b33d" stroke={INK} strokeWidth="3" />}
                <rect x="3440" y="560" width="160" height="60" fill="transparent" />
              </Spot>
              {/* Tapis à carreaux */}
              <rect x="3700" y="830" width="460" height="70" fill="url(#check)" stroke={INK} strokeWidth="4" />
            </svg>

            {/* Fin : la suite de la visite */}
            <div className="relative flex h-full w-[min(100vw,560px)] shrink-0 flex-col items-center justify-center gap-5 bg-[#1f3fbf] px-8 text-center text-[#fdfaf3]">
              <p className="v3-hand text-4xl leading-tight md:text-5xl">{t("Merci d'être passé·e.", "Thanks for stopping by.")}</p>
              <p className="v3-hand text-2xl opacity-80">{t("Et si on peignait ensemble la prochaine fois ?", "Shall we paint together next time?")}</p>
              <CurtainLink href="/proposition-3/atelier" className="v3-hand cursor-pointer rounded-lg bg-[#fdfaf3] px-5 py-2 text-2xl text-[#1d1d1b] shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b] hover:bg-[#ffe39a]">
                {t("Voir les ateliers →", "See the workshops →")}
              </CurtainLink>
              <CurtainLink href="/proposition-3/galerie" className="v3-hand cursor-pointer text-2xl underline underline-offset-4">
                {t("Entrer dans la galerie", "Enter the gallery")}
              </CurtainLink>
            </div>
          </div>

          {/* Bulle d'İlayda quand une tâche est faite */}
          {bubble && (
            <div className="v3-pop v3-hand absolute top-24 left-1/2 z-20 -translate-x-1/2 rounded-2xl bg-[#fdfaf3] px-5 py-2 text-2xl shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b]">{bubble}</div>
          )}
          {all && !bubble && (
            <div className="v3-hand absolute top-24 left-1/2 z-20 -translate-x-1/2 rounded-2xl bg-[#f2b33d] px-5 py-2 text-2xl shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b]">
              {t("Toute la liste est faite, bravo !", "The whole list is done, well done!")}
            </div>
          )}

          <button
            type="button"
            onClick={() => setList((v) => !v)}
            aria-label={t("Voir la liste du jour", "Show today's list")}
            className="v3-hand absolute right-5 bottom-20 z-20 grid size-16 cursor-pointer place-items-center rounded-md bg-[#fdfaf3] text-lg leading-none shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b] md:right-8 md:bottom-8"
          >
            {done.size}/{tasks.length}
            <span className="text-sm">{t("liste", "list")}</span>
          </button>
          {list && <TodoList done={done} className="absolute right-5 bottom-40 z-20 md:right-8 md:bottom-28" />}
        </div>
      </div>

      {puzzle && <Puzzle onDone={() => mark("puzzle", t("Bravo, la toile est complète !", "Well done, the painting is complete!"))} onClose={() => setPuzzle(false)} />}
      {coloring && <Coloring fills={fills} setFills={setFills} onClose={() => setColoring(false)} />}
    </>
  );
}
