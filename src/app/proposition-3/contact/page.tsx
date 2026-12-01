import Image from "next/image";
import { artist } from "@/lib/content";

export const metadata = { title: "Contact · L'atelier d'İlayda" };

const INK = "#1d1d1b";

export default function Contact() {
  const write = artist.email ? `mailto:${artist.email}` : artist.instagramUrl;
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden px-5 pt-24 pb-28">
      <h1 className="sr-only">Écrire à İlayda</h1>

      {/* Téléphone suspendu à son fil */}
      <div aria-hidden className="v3-swing-b absolute top-0 right-[8%] origin-top max-md:hidden">
        <svg viewBox="0 0 80 560" className="h-[62svh] w-16">
          <path d="M40 0 C 30 80, 52 140, 38 220 S 30 360, 40 420" fill="none" stroke={INK} strokeWidth="3" />
          <rect x="18" y="415" width="44" height="130" rx="22" fill="#f2b33d" stroke={INK} strokeWidth="4" />
          <rect x="28" y="450" width="24" height="60" rx="8" fill="#e09f2a" stroke={INK} strokeWidth="3" />
        </svg>
      </div>

      <div className="relative w-full max-w-2xl">
        {/* Lettre qui sort de l'enveloppe */}
        <div className="relative z-10 mx-auto w-[88%] animate-[v3-letter_1.2s_0.7s_cubic-bezier(0.2,0.8,0.2,1)_both]">
          <div className="relative bg-[#fdfaf3] px-6 pt-8 pb-28 text-center shadow-[4px_4px_0_#1d1d1b] ring-2 ring-[#1d1d1b] [clip-path:polygon(0_0,88%_0,100%_9%,100%_100%,0_100%)] md:px-12">
            <p className="v3-hand text-4xl leading-none md:text-5xl">Écrire à İlayda</p>
            <p className="v3-hand mx-auto mt-4 max-w-md text-[22px] leading-snug md:text-2xl">
              Un atelier, une toile qui vous parle, une collaboration, ou juste envie de dire bonjour : glissez-moi un mot.
            </p>
            <a
              href={write}
              target="_blank"
              rel="noreferrer"
              className="v3-hand mt-6 inline-block rounded-lg bg-[#1f3fbf] px-5 py-2 text-2xl text-[#fdfaf3] shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b] transition-transform hover:-translate-y-0.5"
            >
              Écrire un message
            </a>
            <p className="v3-hand mt-6 text-2xl underline decoration-2 underline-offset-4">Me retrouver aussi</p>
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
          <div className="absolute bottom-4 left-5 -rotate-6 bg-[#fdfaf3] p-1 ring-2 ring-[#1d1d1b]">
            <div className="relative size-16">
              <Image src="/ilayda/oeuvre-bleu-orange.jpg" alt="" fill sizes="64px" className="object-cover" />
            </div>
          </div>
          <p className="v3-hand absolute right-6 bottom-5 text-2xl">Atelier İlayda · Paris</p>
        </div>
        {/* Rabat ouvert, derrière la lettre */}
        <div className="absolute inset-x-0 top-0 z-0 h-40 origin-bottom animate-[v3-flap_0.7s_ease-out_both] bg-[#b98549] ring-2 ring-[#1d1d1b] [clip-path:polygon(0_100%,50%_0,100%_100%)]" style={{ top: "calc(100% - 14rem - 10rem)" }} />

        {/* İlayda, assise à côté */}
        <div className="absolute -bottom-10 -left-6 z-30 w-28 -rotate-6 bg-[#fdfaf3] p-1.5 pb-6 shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b] md:-left-28 md:w-36">
          <div className="relative aspect-square">
            <Image src="/ilayda/portrait-atelier.jpg" alt="İlayda" fill sizes="144px" className="object-cover object-[60%_75%]" />
          </div>
          <span className="v3-hand absolute bottom-0.5 left-2 text-base">à bientôt !</span>
        </div>
      </div>
    </main>
  );
}
