"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CurtainLink, HandNote, useScene } from "@/components/v3/chrome";
import { cn } from "@/lib/utils";

// BROUILLON : textes à relire et réécrire avec İlayda.
const chapters = [
  {
    n: "01",
    title: "L'atelier",
    titleEn: "The studio",
    leftEn: "This is my studio, in Paris.",
    rightEn: "A place where paint is allowed to run, overflow and make mistakes.",
    img: "/ilayda/portrait-atelier.jpg",
    pos: "50% 30%",
    left: "Ici, c'est mon atelier, à Paris.",
    right: "Un endroit où la peinture a le droit de couler, de déborder, de se tromper.",
  },
  {
    n: "02",
    title: "İlayda",
    titleEn: "İlayda",
    leftEn: "I'm İlayda.",
    rightEn: "I've always painted, and I trained in art therapy to share what painting gives me.",
    img: "/ilayda/portrait-bougie.jpg",
    pos: "50% 25%",
    left: "Moi, c'est İlayda.",
    right: "Je peins depuis toujours, et je me suis formée à l'art-thérapie pour partager ce que la peinture m'apporte.",
  },
  {
    n: "03",
    title: "Le geste",
    titleEn: "The gesture",
    leftEn: "I mix my colours, then I pour them.",
    rightEn: "I tilt the canvas and watch where they go. I'm never fully in control.",
    img: "/ilayda/oeuvre-jaune-vert-mur.jpg",
    pos: "50% 60%",
    left: "Je prépare mes couleurs, puis je les verse.",
    right: "Je penche la toile et je regarde où elles vont. Je ne contrôle jamais tout.",
  },
  {
    n: "04",
    title: "La matière",
    titleEn: "The matter",
    leftEn: "What stays is a trace.",
    rightEn: "A memory, a feeling in the body, something I couldn't say with words.",
    img: "/ilayda/oeuvre-bleu-orange.jpg",
    pos: "50% 50%",
    left: "Ce qui reste, c'est une trace.",
    right: "Une mémoire, un état du corps, quelque chose que je n'arrivais pas à dire avec des mots.",
  },
  {
    n: "05",
    title: "Venir peindre",
    titleEn: "Come and paint",
    leftEn: "My studio is yours too.",
    rightEn: "Come and try, no experience needed. We paint together, at your pace.",
    img: "/ilayda/oeuvre-bleu-blanc.jpg",
    pos: "50% 50%",
    left: "Mon atelier est aussi le vôtre.",
    right: "Venez essayer, sans rien savoir. On peint ensemble, à votre rythme.",
  },
];

function Camera({ onShoot, flash }: { onShoot: () => void; flash: boolean }) {
  const { t } = useScene();
  return (
    <div className="relative z-10 mx-auto w-[min(78vw,340px)]">
      <svg viewBox="0 0 340 170" className="w-full drop-shadow-[4px_4px_0_#1d1d1b]">
        <rect x="6" y="40" width="328" height="124" rx="22" fill="#4a4a48" stroke="#1d1d1b" strokeWidth="5" />
        <rect x="40" y="8" width="260" height="46" rx="14" fill="#5b5b58" stroke="#1d1d1b" strokeWidth="5" />
        <rect x="70" y="18" width="200" height="28" rx="6" fill="#3a3a38" stroke="#1d1d1b" strokeWidth="3" />
        <rect x="6" y="122" width="328" height="42" rx="0" fill="#3f3f3d" stroke="#1d1d1b" strokeWidth="5" />
        <circle cx="170" cy="96" r="30" fill="#2b2b29" stroke="#1d1d1b" strokeWidth="5" />
        <circle cx="170" cy="96" r="16" fill="#1f3fbf" stroke="#1d1d1b" strokeWidth="3" />
        <circle cx="164" cy="90" r="5" fill="#fdfaf3" opacity="0.7" />
        <rect x="236" y="66" width="70" height="40" rx="6" fill="#2b2b29" stroke="#1d1d1b" strokeWidth="3" />
        <circle cx="60" cy="96" r="10" fill={flash ? "#fff6c4" : "#f2b33d"} stroke="#1d1d1b" strokeWidth="3" />
        <text x="170" y="38" textAnchor="middle" className="v3-hand" fontSize="20" fill="#9a9a96">
          İlayda
        </text>
        <rect x="80" y="140" width="180" height="8" rx="4" fill="#1d1d1b" />
      </svg>
      <button
        type="button"
        aria-label="Shutter"
        onClick={onShoot}
        className="group absolute top-[38%] right-[8%] h-[26%] w-[22%] cursor-pointer"
      >
        <span className="v3-hand absolute -top-10 left-1/2 -translate-x-1/2 rounded-full bg-[#fdfaf3] px-2 text-lg whitespace-nowrap ring-2 ring-[#1d1d1b] transition-transform group-hover:-translate-y-1">
          {t("clic !", "click!")}
        </span>
      </button>
      {flash && <span aria-hidden className="pointer-events-none fixed inset-0 z-50 animate-[ping_0.4s_ease-out_1] bg-white/80" />}
    </div>
  );
}

export function PolaroidStory() {
  const [i, setI] = useState(0);
  const [flash, setFlash] = useState(false);
  const [end, setEnd] = useState(false);
  const lock = useRef(false);
  const { setDarkHeader, t } = useScene();
  useEffect(() => setDarkHeader(end), [end, setDarkHeader]);
  const ch = chapters[i];

  const shoot = () => {
    if (lock.current) return;
    lock.current = true;
    setFlash(true);
    setTimeout(() => setFlash(false), 250);
    if (i < chapters.length - 1) setI(i + 1);
    else setEnd(true);
    setTimeout(() => (lock.current = false), 900);
  };

  // Au dernier chapitre, la molette (ou un swipe) ouvre la planche finale.
  useEffect(() => {
    if (i !== chapters.length - 1 || end) return;
    const onWheel = (e: WheelEvent) => e.deltaY > 20 && setEnd(true);
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [i, end]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") shoot();
      if (e.key === "ArrowLeft" && i > 0 && !end) setI(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (end) {
    return (
      <section className="relative flex min-h-svh flex-col bg-[#1f3fbf] text-[#fdfaf3]">
        <div className="flex flex-1 flex-col items-center justify-center px-5 pt-24 pb-10">
          <p className="v3-hand text-4xl md:text-5xl">{t("La suite", "What's next")}</p>
          <p className="v3-hand mt-1 text-xl opacity-80 md:text-2xl">{t("l'atelier continue de grandir", "the studio keeps growing")}</p>
          <div className="relative mt-10 h-[46svh] w-full max-w-3xl">
            {chapters.map((c, k) => (
              <div
                key={c.n}
                className="absolute top-1/2 left-1/2 w-[34%] max-w-[210px]"
                style={{
                  transform: `translate(-50%, -50%) translate(${(k - 2) * 62}%, ${[10, -14, 6, -8, 14][k]}%) rotate(${[-9, 5, -3, 8, -6][k]}deg)`,
                  zIndex: k === 2 ? 5 : k,
                }}
              >
                <div className="v3-pop relative bg-[#fdfaf3] p-2 pb-8 shadow-[4px_4px_0_#1d1d1b] ring-2 ring-[#1d1d1b]" style={{ animationDelay: `${k * 90}ms` }}>
                  <div className="relative aspect-square">
                    <Image src={c.img} alt="" fill sizes="210px" className="object-cover" style={{ objectPosition: c.pos }} />
                  </div>
                  <span className="v3-hand absolute bottom-1 left-2 text-lg text-[#1d1d1b]">
                    {c.n} · {t(c.title, c.titleEn)}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="v3-hand mt-8 max-w-xl text-center text-2xl md:text-3xl">
            {t("De nouvelles", "New")}{" "}
            <span className="rounded-[50%] px-2 ring-2 ring-[#fdfaf3]/80">{t("toiles", "paintings")}</span> {t("et de nouveaux", "and new")}{" "}
            <span className="rounded-[50%] px-2 ring-2 ring-[#fdfaf3]/80">{t("ateliers", "workshops")}</span> {t("arrivent ici, petit à petit.", "will slowly find their way here.")}
          </p>
        </div>
        <div className="v3-hand flex items-center justify-between border-t-2 border-[#fdfaf3]/30 bg-[#fdfaf3] px-5 py-5 text-2xl text-[#1d1d1b] md:px-10 md:text-[28px]">
          <CurtainLink href="/proposition-3/maison" className="cursor-pointer hover:underline">
            {t("Visiter la maison", "Visit the house")}
          </CurtainLink>
          <CurtainLink href="/proposition-3/galerie" className="cursor-pointer hover:underline">
            {t("Entrer dans la galerie →", "Enter the gallery →")}
          </CurtainLink>
        </div>
      </section>
    );
  }

  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center px-5 pt-20 pb-24">
      <h1 className="sr-only">À propos d&apos;İlayda</h1>
      <Camera onShoot={shoot} flash={flash} />

      {/* Photo qui sort de l'appareil et se révèle */}
      <div className="relative -mt-3 w-[min(60vw,260px)]">
        <div key={ch.n} className="v3-eject bg-[#fdfaf3] p-3 pb-10 shadow-[4px_4px_0_#1d1d1b] ring-2 ring-[#1d1d1b]">
          <div className="relative aspect-square overflow-hidden bg-[#e9e4d8]">
            <Image src={ch.img} alt={ch.title} fill sizes="260px" className="v3-develop object-cover" style={{ objectPosition: ch.pos, animationDelay: "0.5s" }} />
          </div>
        </div>
      </div>

      {/* Notes manuscrites de part et d'autre */}
      <div key={`notes-${ch.n}`} className="pointer-events-none mt-6 grid w-full max-w-5xl gap-4 md:absolute md:top-1/2 md:mt-0 md:grid-cols-[1fr_340px_1fr] md:gap-0">
        <HandNote className="md:col-start-1 md:max-w-[260px] md:justify-self-end md:pr-6 md:text-right" arrow="up-right" delay={1600}>
          {t(ch.left, ch.leftEn)}
        </HandNote>
        <HandNote className="md:col-start-3 md:max-w-[300px] md:pl-6" arrow="down-left" delay={2300}>
          {t(ch.right, ch.rightEn)}
        </HandNote>
      </div>

      <div className="v3-hand absolute inset-x-0 bottom-16 flex items-end justify-between px-5 text-2xl md:bottom-6 md:px-10 md:text-[28px]">
        <span>{ch.n}</span>
        {i === chapters.length - 1 && (
          <button type="button" onClick={() => setEnd(true)} className="cursor-pointer text-xl opacity-80 hover:opacity-100">
            ↓ ( {t("la suite", "scroll")} )
          </button>
        )}
        <span className={cn(i === chapters.length - 1 && "max-md:hidden")}>{t(ch.title, ch.titleEn)}</span>
      </div>
    </section>
  );
}
