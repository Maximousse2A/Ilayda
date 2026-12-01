"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CharacterG } from "@/components/v3/character";
import { useScene } from "@/components/v3/chrome";
import { cn } from "@/lib/utils";

const INK = "#1d1d1b";
const SW = 5;

const skies = {
  matin: { top: "#f6c9a4", bottom: "#bfe0f2", ground: "#cfcabd" },
  jour: { top: "#3d8ad6", bottom: "#6fb0ea", ground: "#cfcabd" },
  soir: { top: "#5b4f9a", bottom: "#f09a62", ground: "#b9ab9d" },
  nuit: { top: "#0f1740", bottom: "#27306a", ground: "#8f8c99" },
};

/* Étiquette en papier qui pend au survol d'un objet (comme une étiquette de prix) */
function Tag({ x, y, label }: { x: number; y: number; label: string }) {
  const w = label.length * 14 + 44;
  return (
    <g className="pointer-events-none opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
      <line x1={x} y1={y - 50} x2={x} y2={y - 22} stroke={INK} strokeWidth={2} />
      <g className="v3-swing-a" style={{ transformOrigin: `${x}px ${y - 50}px`, transformBox: "view-box" }}>
        <rect x={x - w / 2} y={y - 24} width={w} height={46} rx={6} fill="#fdfaf3" stroke={INK} strokeWidth={3} />
        <circle cx={x} cy={y - 12} r={4} fill={INK} />
        <text x={x} y={y + 12} textAnchor="middle" className="v3-hand" fontSize={27} fill={INK}>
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

/* Écran d'arrivée : une petite télé qui grésille, puis la scène apparaît */
function TvIntro({ onDone }: { onDone: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [out, setOut] = useState(false);
  useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    let raf = 0;
    const draw = () => {
      if (!c || !ctx) return;
      const img = ctx.createImageData(c.width, c.height);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.random() * 255;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      raf = requestAnimationFrame(draw);
    };
    draw();
    const a = setTimeout(() => setOut(true), 1700);
    const b = setTimeout(onDone, 2300);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [onDone]);
  return (
    <div className={cn("fixed inset-0 z-[80] grid place-items-center bg-[#fdfaf3] transition-opacity duration-500", out && "pointer-events-none opacity-0")}>
      <div className={cn("relative w-[min(70vw,300px)] transition-transform duration-500", out && "scale-[6]")}>
        <svg viewBox="0 0 300 220" className="w-full">
          <rect x="6" y="20" width="288" height="190" rx="28" fill="#4a4a48" stroke={INK} strokeWidth="6" />
          <rect x="120" y="6" width="60" height="18" rx="6" fill="#5b5b58" stroke={INK} strokeWidth="4" />
          <circle cx="60" cy="188" r="6" fill="#2b2b29" />
          <circle cx="240" cy="188" r="6" fill="#f2b33d" stroke={INK} strokeWidth="3" />
          <rect x="88" y="182" width="120" height="10" rx="5" fill="#2b2b29" />
        </svg>
        <canvas ref={canvas} width={120} height={70} className="absolute top-[20%] left-[9%] h-[56%] w-[82%] rounded-[18px] ring-4 ring-[#1d1d1b] [image-rendering:pixelated]" />
      </div>
    </div>
  );
}

export function Facade() {
  const { time, weather, t } = useScene();
  const night = time === "nuit";
  const lit = night || time === "soir";
  const rain = weather === "pluie";
  const sky = skies[time];
  const [hello, setHello] = useState(false);
  const [intro, setIntro] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const [narrow, setNarrow] = useState(false);

  // Sur téléphone, on montre plus de ciel au-dessus pour que la maison tienne mieux dans l'écran.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // L'écran-télé ne s'affiche qu'une fois par visite.
  useEffect(() => {
    if (!sessionStorage.getItem("ilayda-tv")) {
      sessionStorage.setItem("ilayda-tv", "1");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- une seule fois par session
      setIntro(true);
    }
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = (el.scrollWidth - el.clientWidth) * 0.5;
  }, []);

  useEffect(() => {
    if (!hello) return;
    const id = setTimeout(() => setHello(false), 3200);
    return () => clearTimeout(id);
  }, [hello]);

  const glass = lit ? "#ffe39a" : time === "matin" ? "#e8f1f6" : "#cfe5f2";

  return (
    <div className="relative h-svh overflow-hidden">
      <div ref={scroller} className="h-full overflow-x-auto overflow-y-hidden [scrollbar-width:none] md:overflow-hidden">
        <svg viewBox={narrow ? "0 -520 1600 1520" : "0 0 1600 1000"} preserveAspectRatio="xMidYMax slice" className="h-full w-auto min-w-full max-md:w-[106svh]" role="img" aria-label={t("La petite maison d'İlayda", "İlayda's little house")}>
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
              <stop offset="0" stopColor={sky.top} />
              <stop offset="1" stopColor={sky.bottom} />
            </linearGradient>
            <radialGradient id="glow">
              <stop offset="0" stopColor="#ffd36b" stopOpacity="0.9" />
              <stop offset="1" stopColor="#ffd36b" stopOpacity="0" />
            </radialGradient>
            <pattern id="grain" width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.8" fill={INK} opacity="0.08" />
            </pattern>
            <pattern id="tiles" width="60" height="30" patternUnits="userSpaceOnUse">
              <rect width="60" height="30" fill="#2e6fc0" />
              <path d="M0 30 q15 -14 30 0 q15 -14 30 0" fill="none" stroke={INK} strokeWidth="2.5" opacity="0.5" />
            </pattern>
            <pattern id="stripes" width="60" height="10" patternUnits="userSpaceOnUse">
              <rect width="30" height="10" fill="#f2b33d" />
              <rect x="30" width="30" height="10" fill="#fdfaf3" />
            </pattern>
            <clipPath id="shop">
              <rect x="430" y="640" width="190" height="130" />
            </clipPath>
          </defs>

          {/* ───── Ciel ───── */}
          <rect y="-600" width="1600" height="1600" fill="url(#sky)" className="transition-all duration-1000" />
          {night && (
            <g fill="#fdfaf3">
              {[
                [140, 120],
                [300, 230],
                [520, 90],
                [700, 170],
                [1010, 110],
                [1230, 250],
                [1400, 140],
                [1520, 320],
                [860, 60],
                [80, 330],
              ].map(([x, y], i) => (
                <circle key={i} className="v3-star" style={{ animationDelay: `${i * 0.37}s` }} cx={x} cy={y} r={i % 3 ? 3 : 4.5} />
              ))}
              <circle cx="1350" cy="150" r="46" fill="#fdf3c8" stroke={INK} strokeWidth={4} />
              <circle cx="1372" cy="136" r="42" fill={sky.top} />
              <line className="v3-shooting" x1="1100" y1="80" x2="1160" y2="50" stroke="#fdfaf3" strokeWidth={3} strokeLinecap="round" />
            </g>
          )}
          {time === "jour" && !rain && <circle cx="1380" cy="140" r="50" fill="#ffe08a" stroke={INK} strokeWidth={4} />}
          {/* Grands nuages derrière la maison */}
          {!night && (
            <g fill={rain || weather === "nuages" ? "#dfe3ea" : "#fdfaf3"} stroke={INK} strokeWidth={5} strokeLinejoin="round">
              <path d="M160 520 q-20 -120 110 -130 q40 -120 200 -90 q60 -110 220 -40 q140 -40 190 80 q120 -10 140 110 q120 -20 160 80 q90 20 60 110 h-1060 q-60 -40 -20 -120z" />
            </g>
          )}
          {(weather === "nuages" || rain) && (
            <g fill={rain ? "#b9c0cc" : "#eef0f4"} stroke={INK} strokeWidth={4}>
              <path className="v3-drift" d="M80 200 q10 -50 70 -45 q25 -45 85 -20 q55 -5 60 40 q40 5 30 40 h-240 q-35 -5 -5 -15z" />
              <path className="v3-drift" style={{ animationDelay: "-14s" }} d="M900 160 q15 -55 85 -45 q40 -45 100 -10 q55 5 55 55 q40 15 20 50 h-250 q-40 -10 -10 -50z" />
              <path className="v3-drift" style={{ animationDelay: "-28s" }} d="M500 110 q10 -40 60 -35 q25 -35 70 -12 q45 0 45 35 q30 8 18 30 h-190 q-30 -5 -3 -18z" />
            </g>
          )}

          {/* ───── Trottoir ───── */}
          <rect x="0" y="880" width="1600" height="120" fill={sky.ground} stroke={INK} strokeWidth={SW} className="transition-colors duration-1000" />
          <rect x="0" y="880" width="1600" height="120" fill="url(#grain)" />
          {rain && (
            <g fill="#9fb3cf" opacity="0.7">
              <ellipse cx="300" cy="940" rx="70" ry="10" />
              <ellipse cx="1150" cy="960" rx="90" ry="12" />
            </g>
          )}

          {/* ───── Maison ───── */}
          {/* Garde-corps du toit-terrasse + jardinière */}
          <g stroke={INK} strokeWidth={4}>
            <line x1="430" y1="318" x2="1170" y2="318" />
            {Array.from({ length: 16 }).map((_, i) => (
              <line key={i} x1={440 + i * 48} y1="318" x2={440 + i * 48} y2="350" />
            ))}
          </g>
          <rect x="980" y="292" width="150" height="34" fill="#c8735a" stroke={INK} strokeWidth={4} />
          <path d="M990 292 q-10 -40 25 -46 q10 -30 40 -14 q30 -24 50 6 q30 0 20 54z" fill="#5c9a5b" stroke={INK} strokeWidth={4} strokeLinejoin="round" />

          {/* Toit en tuiles bleues */}
          <path d="M330 470 L410 350 H1190 L1270 470 Z" fill="url(#tiles)" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          {/* Lucarne */}
          <path d="M440 400 L520 330 L600 400 Z" fill="#f4ead2" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M425 405 L520 320 L615 405" fill="none" stroke="#2e6fc0" strokeWidth={14} strokeLinejoin="round" />
          <path d="M425 405 L520 320 L615 405" fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <rect x="488" y="360" width="64" height="40" fill={glass} stroke={INK} strokeWidth={4} />
          <line x1="520" y1="360" x2="520" y2="400" stroke={INK} strokeWidth={3} />

          {/* Façade principale */}
          <rect x="380" y="470" width="840" height="410" fill="#f4ead2" stroke={INK} strokeWidth={SW} />
          <rect x="380" y="470" width="840" height="410" fill="url(#grain)" />

          {/* Pignon central + enseigne + lampe → à propos */}
          <Hotspot href="/proposition-3/a-propos" label={t("À propos", "About")} tag={{ x: 800, y: 300 }}>
            <path d="M600 520 L800 330 L1000 520 Z" fill="#f7eedb" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M580 528 L800 318 L1020 528" fill="none" stroke="#fdfaf3" strokeWidth={16} strokeLinejoin="round" />
            <path d="M580 528 L800 318 L1020 528" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            {lit && <ellipse cx="800" cy="470" rx="170" ry="70" fill="url(#glow)" />}
            <text x="800" y="490" textAnchor="middle" className="v3-hand transition-colors" fontSize={56} fontWeight={700} fill={lit ? "#d9622b" : "#9a9384"} stroke={INK} strokeWidth={lit ? 1.5 : 0}>
              İlayda
            </text>
            <g className="origin-[800px_400px] transition-transform duration-300 [transform-box:view-box] group-hover:rotate-6">
              <line x1="800" y1="380" x2="800" y2="400" stroke={INK} strokeWidth={4} />
              <path d="M772 422 q28 -36 56 0 z" fill="#2e6fc0" stroke={INK} strokeWidth={4} />
              <ellipse cx="800" cy="424" rx="12" ry="6" fill={lit ? "#ffe39a" : "#fdfaf3"} stroke={INK} strokeWidth={3} className="transition-colors group-hover:fill-[#ffe39a]" />
            </g>
          </Hotspot>

          {/* Vitrine avec store rayé → galerie */}
          <Hotspot href="/proposition-3/galerie" label={t("La galerie", "Gallery")} tag={{ x: 525, y: 610 }}>
            <g clipPath="url(#shop)">
              <rect x="430" y="640" width="190" height="130" fill={glass} className="transition-colors duration-700" />
              <image href="/ilayda/oeuvre-bleu-orange.jpg" x="520" y="655" width="70" height="100" preserveAspectRatio="xMidYMid slice" />
              <rect x="514" y="649" width="82" height="112" fill="none" stroke="#d9a93c" strokeWidth={6} />
              {/* Vase avec fleurs */}
              <path d="M455 770 q-8 -40 15 -52 h12 q22 12 15 52z" fill="#2e6fc0" stroke={INK} strokeWidth={3} />
              <path d="M475 718 q-14 -26 -22 -40 M478 718 q2 -30 10 -44 M480 718 q14 -20 24 -30" fill="none" stroke="#5c9a5b" strokeWidth={3} />
              <circle cx="452" cy="676" r="9" fill="#d9622b" stroke={INK} strokeWidth={2.5} />
              <circle cx="489" cy="672" r="9" fill="#f2b33d" stroke={INK} strokeWidth={2.5} />
              <circle cx="505" cy="687" r="8" fill="#d9622b" stroke={INK} strokeWidth={2.5} />
              <rect x="430" y="640" width="190" height="130" fill="#ffffff" opacity={lit ? 0 : 0.18} className="transition-opacity group-hover:opacity-0" />
            </g>
            <rect x="430" y="640" width="190" height="130" fill="none" stroke={INK} strokeWidth={SW} />
            <rect x="420" y="770" width="210" height="16" fill="#e5d6b8" stroke={INK} strokeWidth={4} />
            {/* Store */}
            <path d="M405 585 h240 l-20 50 h-200 z" fill="url(#stripes)" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M425 635 q12.5 18 25 0 q12.5 18 25 0 q12.5 18 25 0 q12.5 18 25 0 q12.5 18 25 0 q12.5 18 25 0 q12.5 18 25 0 q12.5 18 25 0" fill="#f2b33d" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          </Hotspot>

          {/* Double porte bleue → maison (intérieur) */}
          <Hotspot href="/proposition-3/maison" label={t("Entrer", "Come in")} tag={{ x: 800, y: 600 }}>
            <rect x="690" y="580" width="220" height="300" fill={lit ? "#ffe39a" : "#2b2a26"} stroke={INK} strokeWidth={SW} />
            {[
              [690, "origin-[690px_730px] group-hover:[transform:perspective(700px)_rotateY(-35deg)]"],
              [800, "origin-[910px_730px] group-hover:[transform:perspective(700px)_rotateY(35deg)]"],
            ].map(([x, cls]) => (
              <g key={String(x)} className={cn("transition-transform duration-500 [transform-box:view-box]", String(cls))}>
                <rect x={Number(x)} y="580" width="110" height="300" fill="#2e6fc0" stroke={INK} strokeWidth={SW} />
                <rect x={Number(x) + 18} y="604" width="74" height="150" rx="4" fill={glass} stroke={INK} strokeWidth={4} />
                <rect x={Number(x) + 18} y="780" width="74" height="76" rx="4" fill="none" stroke={INK} strokeWidth={3} opacity={0.4} />
              </g>
            ))}
            <circle cx="788" cy="770" r="6" fill="#f2b33d" stroke={INK} strokeWidth={3} />
            <circle cx="812" cy="770" r="6" fill="#f2b33d" stroke={INK} strokeWidth={3} />
            {/* Panneau OUVERT */}
            <line x1="772" y1="648" x2="800" y2="620" stroke={INK} strokeWidth={2} />
            <line x1="828" y1="648" x2="800" y2="620" stroke={INK} strokeWidth={2} />
            <circle cx="800" cy="618" r="5" fill="#d9622b" stroke={INK} strokeWidth={2} />
            <g className="v3-swing-b" style={{ transformOrigin: "800px 620px", transformBox: "view-box" }}>
              <rect x="752" y="646" width="96" height="40" rx="4" fill="#fdfaf3" stroke={INK} strokeWidth={3} />
              <text x="800" y="674" textAnchor="middle" className="v3-hand" fontSize={26} fontWeight={700} fill={INK}>
                {t("OUVERT", "OPEN")}
              </text>
            </g>
            <rect x="670" y="878" width="260" height="16" fill="#e5d6b8" stroke={INK} strokeWidth={4} />
          </Hotspot>

          {/* Fenêtre droite */}
          <rect x="990" y="620" width="170" height="150" fill={glass} stroke={INK} strokeWidth={SW} className="transition-colors duration-700" />
          <line x1="1075" y1="620" x2="1075" y2="770" stroke={INK} strokeWidth={4} />
          <path d="M1010 660 l20 -20 M1095 660 l20 -20" stroke="#fdfaf3" strokeWidth={5} strokeLinecap="round" opacity={lit ? 0 : 0.9} />
          <rect x="980" y="770" width="190" height="14" fill="#e5d6b8" stroke={INK} strokeWidth={4} />

          {/* Oiseau sur le toit */}
          <g className="v3-hop">
            <ellipse cx="1080" cy="336" rx="26" ry="20" fill="#fdfaf3" stroke={INK} strokeWidth={4} />
            <circle cx="1098" cy="320" r="13" fill="#fdfaf3" stroke={INK} strokeWidth={4} />
            <circle cx="1102" cy="318" r="2.5" fill={INK} />
            <path d="M1110 320 l12 4 l-12 4" fill="#f2b33d" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <path d="M1060 330 q-18 -2 -24 10" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
            <path d="M1074 356 v10 M1086 356 v10" stroke={INK} strokeWidth={3} />
          </g>

          {/* Ardoise sur le trottoir → ateliers */}
          <Hotspot href="/proposition-3/atelier" label={t("Ateliers", "Workshops")} tag={{ x: 220, y: 650 }}>
            <g className="origin-[220px_900px] transition-transform duration-300 [transform-box:view-box] group-hover:-rotate-3">
              <path d="M150 905 L200 690 M290 905 L240 690" stroke="#c9965b" strokeWidth={12} strokeLinecap="round" />
              <rect x="140" y="700" width="160" height="170" rx="6" fill="#d9a93c" stroke={INK} strokeWidth={SW} />
              <rect x="152" y="712" width="136" height="146" fill="#2f3a33" stroke={INK} strokeWidth={3} />
              <text x="220" y="752" textAnchor="middle" className="v3-hand" fontSize={26} fill="#fdfaf3">
                {t("Atelier", "Workshop")}
              </text>
              <text x="220" y="782" textAnchor="middle" className="v3-hand" fontSize={24} fill="#fdfaf3">
                {t("ce samedi", "this Saturday")}
              </text>
              <path d="M180 812 q20 -20 40 0 t40 0" fill="none" stroke="#f2b33d" strokeWidth={4} />
              <circle cx="200" cy="836" r="6" fill="#d9622b" />
              <circle cx="222" cy="838" r="6" fill="#2e6fc0" />
              <circle cx="244" cy="836" r="6" fill="#5c9a5b" />
            </g>
          </Hotspot>

          {/* Boîte aux lettres → contact */}
          <Hotspot href="/proposition-3/contact" label={t("M'écrire", "Contact")} tag={{ x: 1340, y: 650 }}>
            <rect x="1332" y="770" width="16" height="112" fill="#6d5a45" stroke={INK} strokeWidth={4} />
            <path d="M1280 700 h120 v80 h-120 z" fill="#d9622b" stroke={INK} strokeWidth={SW} />
            <path d="M1280 700 q60 -54 120 0" fill="#e57a3f" stroke={INK} strokeWidth={SW} />
            <rect x="1310" y="726" width="60" height="10" rx="3" fill={INK} />
            <path d="M1400 712 h14 v-36 h22 v18 h-22" fill="#d9622b" stroke={INK} strokeWidth={3} className="origin-[1407px_712px] transition-transform duration-300 [transform-box:view-box] group-hover:-rotate-90" />
            <g className="translate-y-6 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <rect x="1312" y="690" width="56" height="36" fill="#fdfaf3" stroke={INK} strokeWidth={3} />
              <path d="M1312 690 l28 18 l28 -18" fill="none" stroke={INK} strokeWidth={3} />
            </g>
          </Hotspot>

          {/* Buissons fleuris */}
          {[
            [330, 880, 1],
            [1210, 880, 1],
            [40, 880, 1.2],
            [1480, 880, 1.2],
          ].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <path d="M-70 0 q0 -60 50 -56 q20 -40 64 -14 q44 -10 46 70z" fill="#6aa86a" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
              {[
                [-40, -30],
                [0, -46],
                [40, -24],
                [-10, -16],
              ].map(([fx, fy], k) => (
                <circle key={k} cx={fx} cy={fy} r={6} fill="#f2d84a" stroke={INK} strokeWidth={2} />
              ))}
            </g>
          ))}

          {/* İlayda devant la maison */}
          <g
            role="button"
            tabIndex={0}
            aria-label={t("Dire bonjour à İlayda", "Say hi to İlayda")}
            onClick={() => setHello(true)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setHello(true)}
            className="group cursor-pointer outline-none"
          >
            <g className="v3-breathe" style={{ transformOrigin: "1020px 960px", transformBox: "view-box" }}>
              <CharacterG x={925} y={655} scale={1.02} wave={hello} />
            </g>
            <Tag x={1030} y={640} label={t("Coucou~", "Hi~")} />
          </g>
          {hello && (
            <g className="v3-pop" style={{ transformOrigin: "1120px 600px", transformBox: "view-box" }}>
              <path d="M1080 520 h300 a16 16 0 0 1 16 16 v62 a16 16 0 0 1 -16 16 h-230 l-30 28 l-2 -28 h-38 a16 16 0 0 1 -16 -16 v-62 a16 16 0 0 1 16 -16z" fill="#fdfaf3" stroke={INK} strokeWidth={4} />
              <text x="1230" y="566" textAnchor="middle" className="v3-hand" fontSize={30} fill={INK}>
                {t("Coucou, moi c'est İlayda !", "Hi, I'm İlayda!")}
              </text>
              <text x="1230" y="598" textAnchor="middle" className="v3-hand" fontSize={24} fill={INK} opacity={0.7}>
                {t("Entre, je te fais visiter.", "Come in, I'll show you around.")}
              </text>
            </g>
          )}
          {lit && <rect y="-600" width="1600" height="1600" fill="#0b1033" opacity={night ? 0.25 : 0.08} pointerEvents="none" />}
          {rain && <rect y="-600" width="1600" height="1600" fill="#5a6782" opacity={0.18} pointerEvents="none" />}
        </svg>
      </div>

      {/* Pluie */}
      {rain && (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {Array.from({ length: 80 }).map((_, i) => (
            <span
              key={i}
              className="v3-drop absolute -top-24 block h-16 w-[2px] rotate-[14deg] bg-white/75"
              style={{ left: `${(i * 137) % 100}%`, animationDuration: `${0.55 + ((i * 53) % 40) / 100}s`, animationDelay: `-${((i * 29) % 100) / 100}s` }}
            />
          ))}
        </div>
      )}
      {/* Feuilles qui tombent */}
      {!rain && (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {[12, 46, 78, 63].map((left, i) => (
            <svg key={left} viewBox="0 0 20 30" className="v3-leaf absolute top-0 h-7 w-5" style={{ left: `${left}%`, animationDelay: `${i * -3.1}s` }}>
              <path d="M10 1 q9 12 0 28 q-9-16 0-28z" fill="#6aa86a" stroke={INK} strokeWidth={1.5} />
            </svg>
          ))}
        </div>
      )}

      <p className="v3-hand pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 rounded-full bg-[#fdfaf3]/90 px-4 py-1 text-center text-xl whitespace-nowrap ring-2 ring-[#1d1d1b] md:top-24 md:text-2xl">
        <span className="md:hidden">{t("Glissez et touchez la maison", "Swipe and tap the house")}</span>
        <span className="max-md:hidden">{t("Touchez la porte, la vitrine, l'ardoise, la lampe ou la boîte aux lettres", "Tap the door, the window, the board, the lamp or the mailbox")}</span>
      </p>

      {intro && <TvIntro onDone={() => setIntro(false)} />}
    </div>
  );
}
