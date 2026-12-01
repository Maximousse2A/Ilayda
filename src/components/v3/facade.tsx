"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useScene } from "@/components/v3/chrome";
import { cn } from "@/lib/utils";

const INK = "#1d1d1b";
const SW = 5; // épaisseur du trait

const skies = {
  jour: { top: "#6fa9e0", bottom: "#a9d0f0" },
  crepuscule: { top: "#5b5ea6", bottom: "#f3a46b" },
  nuit: { top: "#121a3f", bottom: "#2a3470" },
};

/* Étiquette en papier qui pend au survol d'un objet */
function Tag({ x, y, label }: { x: number; y: number; label: string }) {
  const w = label.length * 15 + 40;
  return (
    <g className="pointer-events-none opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
      <line x1={x} y1={y - 46} x2={x} y2={y - 18} stroke={INK} strokeWidth={2} />
      <g className="v3-swing-a" style={{ transformOrigin: `${x}px ${y - 46}px`, transformBox: "view-box" }}>
        <rect x={x - w / 2} y={y - 20} width={w} height={46} rx={6} fill="#fdfaf3" stroke={INK} strokeWidth={3} />
        <circle cx={x} cy={y - 8} r={4} fill={INK} />
        <text x={x} y={y + 14} textAnchor="middle" className="v3-hand" fontSize={28} fill={INK}>
          {label}
        </text>
      </g>
    </g>
  );
}

function Hotspot({ href, label, tag, children }: { href: string; label: string; tag: { x: number; y: number }; children: ReactNode }) {
  const { go } = useScene();
  return (
    <a
      href={href}
      aria-label={label}
      className="group cursor-pointer outline-none"
      onClick={(e) => {
        e.preventDefault();
        go(href);
      }}
    >
      {children}
      <Tag x={tag.x} y={tag.y} label={label} />
    </a>
  );
}

export function Facade() {
  const { time, rain } = useScene();
  const night = time === "nuit";
  const dusk = time === "crepuscule";
  const lit = night || dusk;
  const sky = skies[time];
  const [hello, setHello] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  // Sur mobile, la façade défile à l'horizontale : on démarre centré sur la porte.
  useEffect(() => {
    const el = scroller.current;
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = (el.scrollWidth - el.clientWidth) * 0.45;
  }, []);

  useEffect(() => {
    if (!hello) return;
    const id = setTimeout(() => setHello(false), 3200);
    return () => clearTimeout(id);
  }, [hello]);

  return (
    <div className="relative h-svh overflow-hidden">
      <div ref={scroller} className="h-full overflow-x-auto overflow-y-hidden [scrollbar-width:none] md:overflow-hidden">
        <svg
          viewBox="0 0 1600 1000"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-auto min-w-full max-md:w-[160svh]"
          role="img"
          aria-label="La façade de l'atelier d'İlayda"
        >
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={sky.top} style={{ transition: "stop-color 1s" }} />
              <stop offset="1" stopColor={sky.bottom} style={{ transition: "stop-color 1s" }} />
            </linearGradient>
            <radialGradient id="glow">
              <stop offset="0" stopColor="#ffd36b" stopOpacity="0.85" />
              <stop offset="1" stopColor="#ffd36b" stopOpacity="0" />
            </radialGradient>
            <pattern id="paperdots" width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.8" fill={INK} opacity="0.07" />
            </pattern>
            <clipPath id="verriere">
              <rect x="400" y="440" width="400" height="320" />
            </clipPath>
          </defs>

          {/* Ciel */}
          <rect width="1600" height="1000" fill="url(#sky)" />
          {!night && !rain && (
            <g fill="#fdfaf3" stroke={INK} strokeWidth={4}>
              <path className="v3-float" d="M120 230 q10-60 80-55 q30-50 95-25 q60-10 70 45 q45 5 35 45 h-270 q-45-5-10-10z" />
              <path className="v3-float" style={{ animationDelay: "-1.5s" }} d="M1180 170 q15-55 85-45 q40-45 100-10 q55 5 55 55 q40 15 20 50 h-250 q-40-10-10-50z" />
            </g>
          )}
          {rain && <rect width="1600" height="1000" fill="#5a6782" opacity={night ? 0.35 : 0.45} />}
          {night && (
            <g fill="#fdfaf3">
              {[
                [140, 120],
                [300, 220],
                [520, 90],
                [700, 180],
                [1000, 110],
                [1220, 240],
                [1400, 140],
                [1520, 300],
                [860, 60],
              ].map(([x, y], i) => (
                <circle key={i} className="v3-star" style={{ animationDelay: `${i * 0.37}s` }} cx={x} cy={y} r={i % 3 ? 3 : 4.5} />
              ))}
              <circle cx="1350" cy="150" r="44" fill="#fdf3c8" stroke={INK} strokeWidth={4} />
              <circle cx="1370" cy="138" r="40" fill={sky.top} />
              <line className="v3-shooting" x1="1100" y1="80" x2="1160" y2="50" stroke="#fdfaf3" strokeWidth={3} strokeLinecap="round" />
            </g>
          )}

          {/* Trottoir */}
          <rect x="0" y="880" width="1600" height="120" fill="#cfcabd" stroke={INK} strokeWidth={SW} />
          <rect x="0" y="880" width="1600" height="120" fill="url(#paperdots)" />

          {/* Bâtiment */}
          <rect x="330" y="300" width="940" height="580" fill="#f1e6cf" stroke={INK} strokeWidth={SW} />
          <rect x="330" y="300" width="940" height="580" fill="url(#paperdots)" />
          <rect x="310" y="280" width="980" height="30" fill="#e5d6b8" stroke={INK} strokeWidth={SW} />
          {/* Toit en zinc */}
          <path d="M350 280 L400 200 H1200 L1250 280 Z" fill="#8e9aa8" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          {[480, 600, 720, 840, 960, 1080].map((x) => (
            <line key={x} x1={x} y1={203} x2={x - 12} y2={278} stroke={INK} strokeWidth={2.5} opacity={0.6} />
          ))}
          {/* Cheminée + plantes sur le toit */}
          <rect x="1110" y="140" width="50" height="62" fill="#c8735a" stroke={INK} strokeWidth={SW} />
          <rect x="1100" y="130" width="70" height="16" fill="#b6644d" stroke={INK} strokeWidth={4} />

          {/* Oiseau */}
          <g className="v3-float" style={{ animationDelay: "-0.8s" }}>
            <ellipse cx="560" cy="186" rx="26" ry="20" fill="#fdfaf3" stroke={INK} strokeWidth={4} />
            <circle cx="578" cy="172" r="13" fill="#fdfaf3" stroke={INK} strokeWidth={4} />
            <circle cx="582" cy="170" r="2.5" fill={INK} />
            <path d="M590 172 l12 4 l-12 4" fill="#f2b33d" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <path d="M540 180 q-18-2-24 10" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          </g>

          {/* Enseigne */}
          <rect x="560" y="330" width="480" height="70" rx="6" fill="#fdfaf3" stroke={INK} strokeWidth={SW} />
          <text x="800" y="378" textAnchor="middle" className="v3-hand" fontSize={44} fontWeight={700} fill={lit ? "#c2521f" : INK}>
            Atelier İlayda
          </text>
          {lit && <ellipse cx="800" cy="365" rx="300" ry="80" fill="url(#glow)" opacity={0.5} />}

          {/* Verrière → galerie */}
          <Hotspot href="/proposition-3/galerie" label="La galerie" tag={{ x: 600, y: 470 }}>
            <g clipPath="url(#verriere)">
              <rect x="400" y="440" width="400" height="320" fill={lit ? "#ffe39a" : "#dbe9f2"} className="transition-colors duration-700" />
              <image href="/ilayda/oeuvre-bleu-orange.jpg" x="470" y="470" width="150" height="245" preserveAspectRatio="xMidYMid slice" opacity={lit ? 1 : 0.55} />
              <image href="/ilayda/oeuvre-bleu-blanc.jpg" x="645" y="520" width="120" height="168" preserveAspectRatio="xMidYMid slice" opacity={lit ? 1 : 0.55} />
              <rect x="400" y="440" width="400" height="320" fill="#ffffff" opacity={lit ? 0 : 0.25} className="transition-opacity duration-300 group-hover:opacity-0" />
            </g>
            <rect x="400" y="440" width="400" height="320" fill="none" stroke={INK} strokeWidth={SW} />
            {[480, 560, 640, 720].map((x) => (
              <line key={x} x1={x} y1={440} x2={x} y2={760} stroke={INK} strokeWidth={4} />
            ))}
            {[520, 600, 680].map((y) => (
              <line key={y} x1={400} y1={y} x2={800} y2={y} stroke={INK} strokeWidth={4} />
            ))}
            <rect x="385" y="760" width="430" height="20" fill="#e5d6b8" stroke={INK} strokeWidth={4} />
          </Hotspot>

          {/* Lampe au-dessus de la porte */}
          {lit && <circle cx="970" cy="500" r="120" fill="url(#glow)" />}
          <path d="M940 455 h60 l-10 26 h-40 z" fill="#1f3fbf" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <line x1="970" y1="430" x2="970" y2="455" stroke={INK} strokeWidth={4} />
          <ellipse cx="970" cy="484" rx="12" ry="6" fill={lit ? "#ffd36b" : "#fdfaf3"} stroke={INK} strokeWidth={3} />

          {/* Porte → à propos */}
          <Hotspot href="/proposition-3/a-propos" label="Entrer" tag={{ x: 970, y: 590 }}>
            <rect x="880" y="540" width="180" height="340" fill={lit ? "#ffe39a" : "#2b2a26"} stroke={INK} strokeWidth={SW} />
            <g className="origin-[880px_710px] transition-transform duration-500 [transform-box:view-box] group-hover:[transform:perspective(600px)_rotateY(-28deg)]">
              <rect x="880" y="540" width="180" height="340" fill="#1f3fbf" stroke={INK} strokeWidth={SW} />
              <rect x="905" y="570" width="130" height="120" fill={lit ? "#ffe39a" : "#dbe9f2"} stroke={INK} strokeWidth={4} />
              <line x1="970" y1="570" x2="970" y2="690" stroke={INK} strokeWidth={3} />
              <rect x="905" y="720" width="130" height="130" fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
              <circle cx="1040" cy="740" r="7" fill="#f2b33d" stroke={INK} strokeWidth={3} />
              {/* Panneau OUVERT */}
              <line x1="950" y1="600" x2="970" y2="582" stroke={INK} strokeWidth={2} />
              <line x1="990" y1="600" x2="970" y2="582" stroke={INK} strokeWidth={2} />
              <rect x="930" y="598" width="80" height="34" rx="4" fill="#fdfaf3" stroke={INK} strokeWidth={3} />
              <text x="970" y="622" textAnchor="middle" className="v3-hand" fontSize={24} fontWeight={700} fill={INK}>
                OUVERT
              </text>
            </g>
          </Hotspot>

          {/* Fenêtre droite avec photo d'İlayda → bonjour */}
          <a
            href="#bonjour"
            aria-label="Dire bonjour à İlayda"
            className="group cursor-pointer outline-none"
            onClick={(e) => {
              e.preventDefault();
              setHello(true);
            }}
          >
            <rect x="1110" y="560" width="120" height="150" fill="#fdfaf3" stroke={INK} strokeWidth={SW} />
            <image href="/ilayda/portrait-bougie.jpg" x="1120" y="570" width="100" height="105" preserveAspectRatio="xMidYMin slice" className="transition-transform duration-300" />
            <rect x="1120" y="570" width="100" height="105" fill="none" stroke={INK} strokeWidth={3} />
            <text x="1170" y="700" textAnchor="middle" className="v3-hand" fontSize={20} fill={INK}>
              c&apos;est moi
            </text>
            <Tag x={1170} y={600} label="Bonjour" />
          </a>
          {hello && (
            <g className="v3-pop" style={{ transformOrigin: "1170px 540px", transformBox: "view-box" }}>
              <path d="M1040 440 h290 a14 14 0 0 1 14 14 v60 a14 14 0 0 1 -14 14 h-130 l-20 24 l-6 -24 h-134 a14 14 0 0 1 -14 -14 v-60 a14 14 0 0 1 14 -14z" fill="#fdfaf3" stroke={INK} strokeWidth={4} />
              <text x="1185" y="492" textAnchor="middle" className="v3-hand" fontSize={30} fill={INK}>
                Bonjour, moi c&apos;est İlayda !
              </text>
            </g>
          )}

          {/* Boîte aux lettres → contact */}
          <Hotspot href="/proposition-3/contact" label="M'écrire" tag={{ x: 1380, y: 680 }}>
            <rect x="1372" y="770" width="16" height="110" fill="#6d5a45" stroke={INK} strokeWidth={4} />
            <path d="M1325 690 h110 v80 h-110 z" fill="#c2521f" stroke={INK} strokeWidth={SW} />
            <path d="M1325 690 q55-50 110 0" fill="#d9622b" stroke={INK} strokeWidth={SW} />
            <rect x="1350" y="715" width="60" height="10" rx="3" fill={INK} />
            <g className="translate-y-6 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <rect x="1352" y="680" width="56" height="36" fill="#fdfaf3" stroke={INK} strokeWidth={3} />
              <path d="M1352 680 l28 18 l28 -18" fill="none" stroke={INK} strokeWidth={3} />
            </g>
          </Hotspot>

          {/* Chevalet sur le trottoir → atelier */}
          <Hotspot href="/proposition-3/atelier" label="Venir peindre" tag={{ x: 200, y: 640 }}>
            <line x1="150" y1="905" x2="200" y2="640" stroke="#8b6a45" strokeWidth={10} strokeLinecap="round" />
            <line x1="250" y1="905" x2="200" y2="640" stroke="#8b6a45" strokeWidth={10} strokeLinecap="round" />
            <line x1="200" y1="700" x2="215" y2="910" stroke="#8b6a45" strokeWidth={8} strokeLinecap="round" />
            <rect x="122" y="680" width="156" height="120" fill="#2f3a33" stroke={INK} strokeWidth={SW} className="transition-transform duration-300 group-hover:-rotate-2 [transform-box:fill-box] origin-center" />
            <text x="200" y="722" textAnchor="middle" className="v3-hand" fontSize={24} fill="#fdfaf3">
              Atelier
            </text>
            <text x="200" y="750" textAnchor="middle" className="v3-hand" fontSize={24} fill="#fdfaf3">
              ce samedi
            </text>
            <text x="200" y="780" textAnchor="middle" className="v3-hand" fontSize={22} fill="#f2b33d">
              ~ tous niveaux ~
            </text>
            <rect x="112" y="800" width="176" height="12" fill="#8b6a45" stroke={INK} strokeWidth={3} />
          </Hotspot>

          {/* Plantes en pot */}
          {[
            [830, 880],
            [1290, 880],
          ].map(([x, y]) => (
            <g key={x}>
              <path d={`M${x - 26} ${y - 50} h52 l-8 50 h-36 z`} fill="#c8735a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              <path d={`M${x} ${y - 50} q-40-40-20-90 q20 30 20 90 q5-70 40-95 q5 55-40 95`} fill="#5c9a5b" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            </g>
          ))}
          {/* Buissons */}
          <path d="M0 880 q20-60 70-50 q30-40 80-10 q40-10 50 60z" fill="#6aa86a" stroke={INK} strokeWidth={SW} />
          <path d="M1460 880 q20-70 70-55 q30-30 70 10 v45z" fill="#6aa86a" stroke={INK} strokeWidth={SW} />
          {night && <rect width="1600" height="1000" fill="#0b1033" opacity={0.28} pointerEvents="none" />}
        </svg>
      </div>

      {/* Pluie */}
      {rain && (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {Array.from({ length: 70 }).map((_, i) => (
            <span
              key={i}
              className="v3-drop absolute -top-24 block h-16 w-[2px] rotate-[14deg] bg-white/70"
              style={{ left: `${(i * 137) % 100}%`, animationDuration: `${0.6 + ((i * 53) % 40) / 100}s`, animationDelay: `-${(i * 29) % 100 / 100}s` }}
            />
          ))}
        </div>
      )}
      {/* Feuilles qui tombent */}
      {!rain && (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {[12, 46, 78].map((left, i) => (
            <svg key={left} viewBox="0 0 20 30" className="v3-leaf absolute top-0 h-7 w-5" style={{ left: `${left}%`, animationDelay: `${i * -3.7}s` }}>
              <path d="M10 1 q9 12 0 28 q-9-16 0-28z" fill="#6aa86a" stroke={INK} strokeWidth={1.5} />
            </svg>
          ))}
        </div>
      )}

      <p
        className={cn(
          "v3-hand pointer-events-none absolute bottom-20 left-1/2 -translate-x-1/2 rounded-full bg-[#fdfaf3]/90 px-4 py-1 text-center text-xl whitespace-nowrap ring-2 ring-[#1d1d1b] md:bottom-24 md:text-2xl",
        )}
      >
        <span className="md:hidden">Glissez et touchez les objets</span>
        <span className="max-md:hidden">Touchez la porte, la verrière, le chevalet ou la boîte aux lettres</span>
      </p>
    </div>
  );
}
