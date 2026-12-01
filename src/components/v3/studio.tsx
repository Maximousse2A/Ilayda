"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CurtainLink, useScene } from "@/components/v3/chrome";
import { artist } from "@/lib/content";
import { cn } from "@/lib/utils";

const INK = "#1d1d1b";
const contactHref = artist.email ? `mailto:${artist.email}` : artist.instagramUrl;

type MissionId = "therapie" | "initiation" | "dates" | "prive";
type L = [string, string]; // [français, anglais]

const missions: { id: MissionId; label: L }[] = [
  { id: "therapie", label: ["S'asseoir dans le fauteuil", "Sit in the armchair"] },
  { id: "initiation", label: ["Approcher le chevalet", "Walk up to the easel"] },
  { id: "dates", label: ["Lire le tableau des dates", "Read the dates board"] },
  { id: "prive", label: ["Regarder la grande table", "Look at the big table"] },
];

// BROUILLON : formats repris des propositions 1 et 2, à valider avec İlayda.
const cards: Record<MissionId, { tag: L; title: L; text: L; details: [L, L][] }> = {
  therapie: {
    tag: ["Atelier 01", "Workshop 01"],
    title: ["Art-thérapie", "Art therapy"],
    text: [
      "On ne vient pas pour faire un beau tableau. On vient poser quelque chose sur la toile : une humeur, un souvenir, une fatigue. Je guide, je propose des gestes et des couleurs, chacun avance à son rythme.",
      "You don't come to make a pretty painting. You come to put something on the canvas: a mood, a memory, a tiredness. I guide, suggest gestures and colours, and everyone goes at their own pace.",
    ],
    details: [
      [["Durée", "Length"], ["2 h", "2 h"]],
      [["Groupe", "Group"], ["6 à 10 personnes", "6 to 10 people"]],
      [["Niveau", "Level"], ["Aucun", "None"]],
    ],
  },
  initiation: {
    tag: ["Atelier 02", "Workshop 02"],
    title: ["Apprendre à peindre", "Learn to paint"],
    text: [
      "La technique de mes toiles : préparer les couleurs, les verser, jouer avec les densités et laisser la peinture avoir son mot à dire. Chacun repart avec sa toile.",
      "The technique behind my paintings: mixing colours, pouring them, playing with thickness and letting the paint have its say. Everyone leaves with their own canvas.",
    ],
    details: [
      [["Durée", "Length"], ["2 h 30", "2.5 h"]],
      [["Groupe", "Group"], ["6 à 12 personnes", "6 to 12 people"]],
      [["Matériel", "Materials"], ["Fourni", "Provided"]],
    ],
  },
  dates: {
    tag: ["Calendrier", "Calendar"],
    title: ["Prochaines dates", "Upcoming dates"],
    text: [
      "Les dates des prochains ateliers sont annoncées sur Instagram. Écrivez-moi pour réserver votre place ou être prévenu·e de la prochaine session.",
      "Upcoming workshop dates are announced on Instagram. Message me to book a spot or to hear about the next session.",
    ],
    details: [
      [["Où", "Where"], ["Paris", "Paris"]],
      [["Quand", "When"], ["Week-ends", "Weekends"]],
      [["Réserver", "Booking"], ["Par message", "By message"]],
    ],
  },
  prive: {
    tag: ["Atelier 03", "Workshop 03"],
    title: ["Ateliers privés", "Private workshops"],
    text: [
      "Pour un groupe d'amis, une équipe, une association ou un lieu culturel. On choisit ensemble la date, le thème et le format.",
      "For a group of friends, a team, a charity or a cultural venue. We choose the date, theme and format together.",
    ],
    details: [
      [["Lieu", "Place"], ["Paris & Île-de-France", "Paris area"]],
      [["Format", "Format"], ["Séance ou cycle", "One-off or series"]],
      [["Tarif", "Price"], ["Sur devis", "On quote"]],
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
  const { t } = useScene();
  return (
    <div className={cn("relative w-[300px] -rotate-2 bg-[#fdfaf3] px-6 pt-7 pb-6 shadow-[4px_4px_0_#1d1d1b] ring-2 ring-[#1d1d1b]", className)}>
      <span className="absolute -top-3 left-6 h-6 w-20 rotate-[-8deg] bg-[#e9dcb8]/90" />
      <span className="absolute -top-3 right-6 h-6 w-20 rotate-[8deg] bg-[#e9dcb8]/90" />
      <p className="v3-hand text-center text-3xl text-[#c2521f] underline decoration-2 underline-offset-4">{t("Au programme", "On the programme")}</p>
      <ul className="v3-hand mt-4 space-y-3 text-[22px]">
        {missions.map((m) => (
          <li key={m.id} className="flex items-start gap-3 border-b border-dashed border-[#1d1d1b]/30 pb-2">
            <span className={cn("mt-1 grid size-5 shrink-0 place-items-center rounded-sm ring-2 ring-[#1d1d1b]", done.has(m.id) && "bg-[#f2b33d]")}>
              {done.has(m.id) ? "✓" : ""}
            </span>
            <span className={cn(done.has(m.id) && "line-through opacity-50")}>{t(m.label[0], m.label[1])}</span>
          </li>
        ))}
      </ul>
      <p className="v3-hand mt-4 text-xl">
        {t("Défilez vers la droite et touchez les objets", "Scroll right and tap the objects")} <span className="text-[#c2521f]">●</span>
      </p>
      <p className="v3-hand text-lg opacity-60">{t("( promenez-vous dans l'atelier )", "( wander around the studio )")}</p>
    </div>
  );
}

export function Studio() {
  const { t } = useScene();
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState<Set<MissionId>>(new Set());
  const [card, setCard] = useState<MissionId | null>(null);
  const [list, setList] = useState(false);

  const mark = (id: MissionId) => setDone((d) => new Set(d).add(id));
  const open = (id: MissionId) => {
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
    document.documentElement.style.overflow = card ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [card]);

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
            <svg viewBox="0 0 3400 1000" preserveAspectRatio="xMinYMax slice" className="h-full w-auto shrink-0" aria-label={t("L'atelier d'İlayda", "İlayda's studio")}>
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
                <Spot label={t("Le fauteuil : l'art-thérapie", "The armchair: art therapy")} onClick={() => open("therapie")} done={done.has("therapie")} at={[340, 560]}>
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

              {/* 2. Panneau en liège → calendrier des ateliers */}
              <Spot label={t("Le tableau des dates", "The dates board")} onClick={() => open("dates")} done={done.has("dates")} at={[1410, 160]}>
                <rect x="900" y="150" width="520" height="420" rx="10" fill="#c9965b" stroke={INK} strokeWidth="6" className="transition-colors group-hover:fill-[#d8a66a]" />
                {/* Feuille de calendrier épinglée */}
                <g transform="rotate(-3 1100 360)">
                  <rect x="950" y="190" width="300" height="320" fill="#fdfaf3" stroke={INK} strokeWidth="4" />
                  <rect x="950" y="190" width="300" height="50" fill="#d9622b" stroke={INK} strokeWidth="4" />
                  <circle cx="1100" cy="196" r="8" fill="#2e57c7" stroke={INK} strokeWidth="3" />
                  {Array.from({ length: 28 }).map((_, k) => (
                    <rect key={k} x={962 + (k % 7) * 40} y={252 + Math.floor(k / 7) * 60} width="36" height="54" fill="none" stroke={INK} strokeWidth="1.5" opacity="0.4" />
                  ))}
                  {[
                    [5, 0],
                    [6, 2],
                    [5, 3],
                  ].map(([col, row], k) => (
                    <ellipse key={k} cx={980 + col * 40} cy={279 + row * 60} rx="22" ry="26" fill="none" stroke="#2e57c7" strokeWidth="4" />
                  ))}
                </g>
                <rect x="1150" y="200" width="110" height="140" fill="#fdfaf3" stroke={INK} strokeWidth="4" transform="rotate(6 1205 270)" />
                <image href="/ilayda/oeuvre-jaune-vert.jpg" x="1158" y="208" width="94" height="104" preserveAspectRatio="xMidYMid slice" transform="rotate(6 1205 270)" />
                <g>
                  <rect x="1290" y="420" width="190" height="96" fill="#fdfaf3" stroke={INK} strokeWidth="4" transform="rotate(4 1385 468)" />
                  <text x="1385" y="460" textAnchor="middle" className="v3-hand" fontSize="28" fill={INK} transform="rotate(4 1385 468)">
                    {t("Prochaines", "Upcoming")}
                  </text>
                  <text x="1385" y="494" textAnchor="middle" className="v3-hand" fontSize="28" fill={INK} transform="rotate(4 1385 468)">
                    {t("dates ici !", "dates here!")}
                  </text>
                </g>
              </Spot>

              {/* 3. Chevalet + table de peinture → initiation */}
              <Spot label={t("Le chevalet : apprendre à peindre", "The easel: learn to paint")} onClick={() => open("initiation")} done={done.has("initiation")} at={[1890, 260]}>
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
              <Spot label={t("La grande table : les ateliers privés", "The big table: private workshops")} onClick={() => open("prive")} done={done.has("prive")} at={[2950, 480]}>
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
              <p className="v3-hand text-4xl leading-tight md:text-5xl">{t("Une place vous attend à la table.", "There's a seat waiting for you.")}</p>
              <p className="v3-hand text-2xl opacity-80">{t("Dites-moi quel atelier vous tente, je vous réponds vite.", "Tell me which workshop you fancy, I'll reply quickly.")}</p>
              <CurtainLink href="/proposition-3/contact" className="v3-hand cursor-pointer rounded-lg bg-[#fdfaf3] px-5 py-2 text-2xl text-[#1d1d1b] shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b] hover:bg-[#ffe39a]">
                {t("M'écrire une lettre →", "Write me a letter →")}
              </CurtainLink>
            </div>
          </div>

          {/* Petite liste toujours accessible */}
          <button
            type="button"
            onClick={() => setList((v) => !v)}
            aria-label={t("Voir la liste du programme", "Show the list")}
            className="v3-hand absolute right-5 bottom-20 z-20 grid size-16 cursor-pointer place-items-center rounded-md bg-[#fdfaf3] text-lg leading-none shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b] md:right-8 md:bottom-8"
          >
            {done.size}/4
            <span className="text-sm">{t("liste", "list")}</span>
          </button>
          {list && <TodoList done={done} className="absolute right-5 bottom-40 z-20 md:right-8 md:bottom-28" />}
        </div>
      </div>

      {/* Fiche d'atelier */}
      {c && (
        <div className="fixed inset-0 z-[45] grid place-items-center bg-[#1d1d1b]/50 p-5" onClick={() => setCard(null)} role="dialog" aria-modal aria-label={t(c.title[0], c.title[1])}>
          <div onClick={(e) => e.stopPropagation()} className="v3-pop relative w-full max-w-lg">
            <div className="v3-torn bg-[#f4f1e8] px-7 pt-10 pb-9 md:px-10">
              <p className="v3-hand text-2xl text-[#c2521f]">{t(c.tag[0], c.tag[1])}</p>
              <h2 className="v3-hand text-5xl leading-none font-bold">{t(c.title[0], c.title[1])}</h2>
              <p className="v3-hand mt-4 text-[22px] leading-snug">{t(c.text[0], c.text[1])}</p>
              <dl className="v3-hand mt-5 grid grid-cols-3 gap-3 border-t-2 border-dashed border-[#1d1d1b]/30 pt-4">
                {c.details.map(([k, v]) => (
                  <div key={k[0]}>
                    <dt className="text-lg opacity-60">{t(k[0], k[1])}</dt>
                    <dd className="text-2xl leading-tight">{t(v[0], v[1])}</dd>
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
                  {t("Réserver une place", "Book a spot")}
                </a>
                <button type="button" onClick={() => setCard(null)} className="v3-hand cursor-pointer text-2xl underline underline-offset-4">
                  {t("Continuer la visite", "Keep exploring")}
                </button>
              </div>
            </div>
            <span className="absolute -top-3 left-10 h-7 w-24 rotate-[-6deg] bg-[#e9dcb8]/90" />
          </div>
        </div>
      )}
    </>
  );
}
