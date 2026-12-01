"use client";

import Image from "next/image";
import { useState } from "react";
import { Character } from "@/components/v3/character";
import { useScene } from "@/components/v3/chrome";
import { artist } from "@/lib/content";
import { cn } from "@/lib/utils";

const INK = "#1d1d1b";

export function ContactLetter() {
  const { t } = useScene();
  const [ring, setRing] = useState(false);
  const write = artist.email ? `mailto:${artist.email}` : artist.instagramUrl;

  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden px-5 pt-24 pb-28">
      <h1 className="sr-only">{t("Écrire à İlayda", "Write to İlayda")}</h1>

      {/* Téléphone suspendu à son fil : il sonne quand on le touche */}
      <button
        type="button"
        onClick={() => {
          setRing(true);
          setTimeout(() => setRing(false), 1500);
        }}
        aria-label={t("Le téléphone", "The phone")}
        className={cn("absolute top-0 right-[8%] origin-top cursor-pointer max-md:hidden", ring ? "animate-[v3-ring_0.12s_linear_10]" : "v3-swing-b")}
      >
        <svg viewBox="0 0 80 560" className="h-[62svh] w-16">
          <path d="M40 0 C 30 80, 52 140, 38 220 S 30 360, 40 420" fill="none" stroke={INK} strokeWidth="3" />
          <rect x="18" y="415" width="44" height="130" rx="22" fill="#f2b33d" stroke={INK} strokeWidth="4" />
          <rect x="28" y="450" width="24" height="60" rx="8" fill="#e09f2a" stroke={INK} strokeWidth="3" />
        </svg>
        {ring && <span className="v3-hand absolute top-[50svh] right-14 rounded-full bg-[#fdfaf3] px-3 text-xl whitespace-nowrap ring-2 ring-[#1d1d1b]">{t("Allô ? Écris-moi plutôt !", "Hello? Better write to me!")}</span>}
      </button>

      <div className="relative w-full max-w-2xl">
        {/* Lettre qui sort de l'enveloppe */}
        <div className="relative z-10 mx-auto w-[88%] animate-[v3-letter_1.2s_0.7s_cubic-bezier(0.2,0.8,0.2,1)_both]">
          <div className="relative bg-[#fdfaf3] px-6 pt-8 pb-28 text-center shadow-[4px_4px_0_#1d1d1b] ring-2 ring-[#1d1d1b] [clip-path:polygon(0_0,88%_0,100%_9%,100%_100%,0_100%)] md:px-12">
            <p className="v3-hand text-4xl leading-none md:text-5xl">{t("Écrire à İlayda", "Say hi to İlayda")}</p>
            <p className="v3-hand mx-auto mt-4 max-w-md text-[22px] leading-snug md:text-2xl">
              {t(
                "Un atelier, une toile qui vous parle, une collaboration, ou juste envie de dire bonjour : glissez-moi un mot.",
                "A workshop, a painting you love, a collaboration, or just to say hi: drop me a note.",
              )}
            </p>
            <a
              href={write}
              target="_blank"
              rel="noreferrer"
              className="v3-hand mt-6 inline-block rounded-lg bg-[#1f3fbf] px-5 py-2 text-2xl text-[#fdfaf3] shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b] transition-transform hover:-translate-y-0.5"
            >
              {t("Écrire un message", "Write a note")}
            </a>
            <p className="v3-hand mt-6 text-2xl underline decoration-2 underline-offset-4">{t("Me retrouver aussi", "Find me here too")}</p>
            <a href={artist.instagramUrl} target="_blank" rel="noreferrer" className="v3-hand text-2xl hover:text-[#c2521f]">
              Instagram @{artist.instagram}
            </a>
          </div>
          <span className="absolute top-0 right-0 h-[9%] w-[12%] bg-[#ebe4d2] ring-2 ring-[#1d1d1b] [clip-path:polygon(0_0,100%_100%,0_100%)]" />
        </div>

        {/* Enveloppe kraft */}
        <div className="relative z-20 -mt-28 h-48 md:h-56">
          <div className="absolute inset-0 bg-[#c9965b] ring-2 ring-[#1d1d1b] [clip-path:polygon(0_0,50%_55%,100%_0,100%_100%,0_100%)]" />
          <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full">
            <path d="M0 0 L50 27.5 L100 0" fill="none" stroke={INK} strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            <path d="M0 50 L42 22 M100 50 L58 22" fill="none" stroke={INK} strokeWidth="0.6" vectorEffect="non-scaling-stroke" opacity="0.5" />
          </svg>
          <div className="absolute right-6 bottom-14 rotate-6 bg-[#fdfaf3] p-1 ring-2 ring-[#1d1d1b]">
            <div className="relative size-14">
              <Image src="/ilayda/oeuvre-bleu-orange.jpg" alt="" fill sizes="56px" className="object-cover" />
            </div>
          </div>
          <p className="v3-hand absolute right-6 bottom-4 text-2xl">Atelier İlayda · Paris</p>
        </div>

        {/* İlayda, assise à côté de l'enveloppe */}
        <Character pose="sit" className="absolute -bottom-6 -left-4 z-30 w-28 md:-left-36 md:w-40" />
      </div>
    </main>
  );
}
