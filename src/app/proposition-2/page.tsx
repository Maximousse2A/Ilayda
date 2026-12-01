import type { Metadata } from "next";
import Image from "next/image";
import { Inter_Tight } from "next/font/google";
import { Reveal } from "@/components/site/reveal";
import { VersionSwitch } from "@/components/site/version-switch";
import { OfferList, RotatingWord, ScrollHighlight, type OfferRow } from "@/components/v2/interactive";
import { artist, artworks } from "@/lib/content";

// Proposition 2 : inspirée d'opalhaus (fond crème, cartes arrondies, accent cuivre).
// Même contenu que la proposition 1, mise en page différente.

const interTight = Inter_Tight({ subsets: ["latin", "latin-ext"], variable: "--font-inter-tight" });

export const metadata: Metadata = {
  title: "İlayda Çiftçi · Peinture & ateliers à Paris (proposition 2)",
};

const contactHref = artist.email ? `mailto:${artist.email}` : artist.instagramUrl;

const nav = [
  { href: "#oeuvres", label: "Œuvres" },
  { href: "#demarche", label: "Démarche" },
  { href: "#ateliers", label: "Ateliers" },
  { href: "#questions", label: "Questions" },
];

// BROUILLON : textes à relire avec İlayda.
const offers: OfferRow[] = [
  {
    index: "01.",
    title: "Art-thérapie",
    text: "Poser sur la toile ce qui pèse ou ce qui déborde. Pas de résultat attendu, juste un moment pour soi, en petit groupe.",
    image: "/ilayda/oeuvre-bleu-blanc.jpg",
  },
  {
    index: "02.",
    title: "Apprendre à peindre",
    text: "La peinture fluide pas à pas : préparer les couleurs, les verser, jouer avec les densités. Chacun repart avec sa toile.",
    image: "/ilayda/oeuvre-jaune-vert.jpg",
  },
  {
    index: "03.",
    title: "Ateliers pour votre lieu",
    text: "Une association, un studio, une entreprise ? On imagine ensemble un format pour votre public.",
    image: "/ilayda/portrait-atelier.jpg",
  },
  {
    index: "04.",
    title: "Acquérir une œuvre",
    text: "Les toiles disponibles sont visibles dans l'atelier ou sur demande. Écrivez-moi, je vous envoie photos et prix.",
    image: "/ilayda/oeuvre-bleu-orange.jpg",
  },
];

const faq = [
  {
    q: "Faut-il savoir peindre pour venir ?",
    a: "Non. La plupart des personnes qui viennent n'ont jamais tenu un pinceau depuis l'école. La peinture fluide est justement parfaite pour commencer.",
  },
  {
    q: "C'est quoi, concrètement, l'art-thérapie ?",
    a: "On utilise la peinture pour exprimer ce qui est difficile à dire avec des mots. Je ne juge pas ce qui est produit, ce qui compte c'est ce qui se passe pendant.",
  },
  {
    q: "Qu'est-ce que je dois apporter ?",
    a: "Rien, tout le matériel est fourni. Venez avec des vêtements qui ne craignent pas la peinture.",
  },
  {
    q: "Peut-on organiser un atelier privé ?",
    a: "Oui, pour un groupe d'amis, une équipe ou un lieu culturel. Écrivez-moi avec la date, le nombre de personnes et l'endroit.",
  },
  {
    q: "Comment acheter une toile ?",
    a: "Envoyez-moi un message avec le nom de l'œuvre. Je vous réponds avec le prix, le format et les options de livraison.",
  },
];

const stats = [
  { value: "2 h", label: "Pour une séance, le temps de se poser" },
  { value: "6–12", label: "Personnes par atelier, pas plus" },
  { value: "0", label: "Niveau requis pour commencer" },
  { value: "100 %", label: "Du matériel fourni sur place" },
];

export default function PropositionDeux() {
  return (
    <div
      className={`${interTight.variable} bg-white text-[#0a0a0a] [--v2-accent:#d9622b] [font-family:var(--font-inter-tight),ui-sans-serif,system-ui]`}
    >
      <TopBar />
      <main className="overflow-x-clip">
        <Hero />
        <Statement />
        <Works />
        <Workshops />
        <Stats />
        <Faq />
      </main>
      <Footer />
      <VersionSwitch current={2} />
    </div>
  );
}

/* ───────────── Barre du haut ───────────── */

function PillButton({ children, href, dark = false }: { children: React.ReactNode; href: string; dark?: boolean }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className={`group inline-flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-5 text-sm font-semibold transition-colors ${
        dark ? "bg-[#0a0a0a] text-white" : "bg-[var(--v2-accent)] text-white hover:bg-[#c2521f]"
      }`}
    >
      {children}
      <span className="grid size-8 place-items-center rounded-full bg-white text-[#0a0a0a] transition-transform duration-300 group-hover:-rotate-45">
        →
      </span>
    </a>
  );
}

function TopBar() {
  return (
    <header className="mx-auto flex max-w-[1280px] items-start justify-between gap-6 px-5 py-6 md:px-10 md:py-8">
      <a href="#top" className="text-xl font-semibold tracking-[-0.02em]">
        {artist.fullName}
        <span className="align-super text-xs text-[var(--v2-accent)]">●</span>
      </a>
      <p className="hidden max-w-[16ch] text-[15px] leading-tight lg:block">Peinture fluide & ateliers à {artist.city}</p>
      <nav className="hidden grid-cols-2 gap-x-14 gap-y-2 md:grid">
        {nav.map((l) => (
          <a key={l.href} href={l.href} className="flex items-center gap-2 text-[15px] text-[#0a0a0a]/70 transition-colors hover:text-[#0a0a0a]">
            <span className="size-1.5 rounded-full bg-[#0a0a0a]/40" />
            {l.label}
          </a>
        ))}
      </nav>
      <PillButton href={contactHref}>Me contacter</PillButton>
    </header>
  );
}

/* ───────────── Hero ───────────── */

function Hero() {
  return (
    <section id="top" className="relative mx-2 overflow-hidden rounded-t-[28px] bg-[#0a0a0a] text-white md:mx-3">
      <Image
        src="/ilayda/portrait-atelier.jpg"
        alt="İlayda devant l'une de ses toiles"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[50%_35%] opacity-55 grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />

      <div className="relative mx-auto flex min-h-[88svh] max-w-[1280px] flex-col justify-between px-5 pt-16 pb-10 md:px-10 md:pt-24">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium tracking-[0.02em] uppercase">
            <span className="size-1.5 rounded-full bg-[var(--v2-accent)]" /> Artiste peintre · {artist.city}
          </p>
          <h1 className="v2-blur-in mt-6 text-[clamp(56px,10.5vw,150px)] leading-[1.05] font-semibold tracking-[-0.04em]">
            İlayda
            <br />
            <span className="text-white/85">
              <RotatingWord words={["Peinture", "Mémoire", "Matière", "Ateliers"]} />
            </span>
          </h1>
        </div>

        <div className="mt-16 grid gap-8 border-t border-white/20 pt-8 md:grid-cols-[1fr_2fr]">
          <p className="text-lg font-medium">Ce que je propose</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
            {["Œuvres originales", "Art-thérapie", "Apprendre à peindre", "Ateliers privés"].map((item, i) => (
              <li key={item} className="flex items-baseline justify-between gap-3 border-b border-white/20 pb-3">
                <span className="text-[15px] font-semibold">{item}</span>
                <span className="text-xs text-white/50">0{i + 1}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Démarche ───────────── */

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-2 text-xs font-medium tracking-[0.04em] uppercase ${light ? "text-white" : ""}`}>
      <span className="size-1.5 rounded-full bg-[var(--v2-accent)]" />
      {children}
    </p>
  );
}

function Statement() {
  return (
    <section id="demarche" className="mx-auto max-w-[1280px] scroll-mt-10 px-5 py-24 md:px-10 md:py-36">
      <div className="grid gap-6 md:grid-cols-[1fr_3fr]">
        <SectionLabel>Démarche</SectionLabel>
        <ScrollHighlight
          className="text-[clamp(26px,3vw,40px)] leading-[1.2] font-medium tracking-[-0.02em]"
          text="« Je prépare mes couleurs, je les verse, je penche la toile et je regarde. Je ne contrôle jamais tout, et c'est ce qui m'intéresse. Formée à l'art-thérapie, j'ouvre aussi mon atelier à celles et ceux qui ont envie d'essayer. »"
        />
      </div>
    </section>
  );
}

/* ───────────── Œuvres ───────────── */

function WorkCard({ work, className, ratio }: { work: (typeof artworks)[number]; className?: string; ratio: string }) {
return (
  <Reveal className={className}>
    <a href={contactHref} target="_blank" rel="noreferrer" className="group block">
      <div className={`relative overflow-hidden rounded-2xl ${ratio}`} style={{ background: work.tone }}>
        <Image
          src={work.image}
          alt={`${work.title}, ${work.medium.toLowerCase()}, ${work.size}`}
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 right-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
          Voir
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-xl font-semibold tracking-[-0.01em] md:text-2xl">{work.title}</h3>
        <span className="text-sm text-[#0a0a0a]/60">
          {work.size} · {work.year}
        </span>
      </div>
    </a>
  </Reveal>
);
}

function Works() {
  const [a, b, c] = artworks;
  return (
    <section id="oeuvres" className="scroll-mt-10 bg-[#f8f7f5] py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="grid gap-6 md:grid-cols-[1fr_3fr]">
          <SectionLabel>Œuvres</SectionLabel>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className="text-[clamp(40px,4.4vw,62px)] leading-[1.15] font-semibold tracking-[-0.02em]">
              Ce que la peinture
              <br />
              a laissé
            </h2>
            <PillButton href={contactHref}>Demander un prix</PillButton>
          </div>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-12 md:gap-6">
          <WorkCard work={a} className="md:col-span-5" ratio="aspect-[3/4]" />
          <div className="grid gap-8 md:col-span-7 md:grid-cols-2 md:gap-6 md:pt-32">
            <WorkCard work={b} ratio="aspect-[5/7]" />
            <WorkCard work={c} className="md:mt-24" ratio="aspect-[5/7]" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Ateliers ───────────── */

function Workshops() {
  return (
    <section id="ateliers" className="mx-2 scroll-mt-4 rounded-b-[28px] bg-[#0a0a0a] py-24 text-white md:mx-3 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="grid gap-6 md:grid-cols-[1fr_3fr]">
          <SectionLabel light>Ateliers</SectionLabel>
          <h2 className="text-[clamp(40px,4.4vw,62px)] leading-[1.15] font-semibold tracking-[-0.02em]">
            Venir peindre,
            <br />
            sans rien savoir
          </h2>
        </div>
        <div className="mt-16">
          <OfferList rows={offers} ctaHref={contactHref} />
        </div>
      </div>
    </section>
  );
}

/* ───────────── Chiffres pratiques ───────────── */

function Stats() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-24 md:px-10 md:py-36">
      <div className="grid gap-6 md:grid-cols-[1fr_3fr]">
        <SectionLabel>En pratique</SectionLabel>
        <p className="text-[clamp(26px,3vw,40px)] leading-[1.2] font-medium tracking-[-0.02em]">
          Des petits groupes, du temps, et aucune pression sur le résultat.
        </p>
      </div>
      <div className="mt-16 grid gap-10 md:grid-cols-12 md:gap-6">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl md:col-span-6">
          <Image src="/ilayda/portrait-bougie.jpg" alt="İlayda à la lumière d'une bougie" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover grayscale" />
        </Reveal>
        <dl className="grid grid-cols-2 content-center gap-x-6 gap-y-12 md:col-span-6 md:pl-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <dt className="text-[clamp(44px,4.4vw,62px)] leading-none font-bold tracking-[-0.03em]">{s.value}</dt>
              <dd className="mt-3 max-w-[22ch] text-[15px] leading-snug text-[#0a0a0a]/60">{s.label}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ───────────── Questions ───────────── */

function Faq() {
  return (
    <section id="questions" className="mx-auto max-w-[1280px] scroll-mt-10 px-5 pb-24 md:px-10 md:pb-36">
      <div className="grid gap-6 md:grid-cols-[1fr_3fr]">
        <SectionLabel>Questions</SectionLabel>
        <div>
          <h2 className="text-[clamp(40px,4.4vw,62px)] leading-[1.15] font-semibold tracking-[-0.02em]">
            Ce qu&apos;on me
            <br />
            demande souvent
          </h2>
          <div className="mt-12 flex max-w-3xl flex-col gap-3">
            {faq.map((item, i) => (
              <details key={item.q} open={i === 0} className="group rounded-xl bg-[#f8f7f5] px-5 py-4 md:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden className="text-2xl font-light transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[#0a0a0a]/65">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Pied de page ───────────── */

function MarqueeRow({ reverse = false }: { reverse?: boolean }) {
  const thumbs = ["/ilayda/oeuvre-bleu-orange.jpg", "/ilayda/oeuvre-jaune-vert.jpg", "/ilayda/oeuvre-bleu-blanc.jpg", "/ilayda/portrait-atelier.jpg"];
  const items = [...thumbs, ...thumbs];
  return (
    <div className="flex overflow-hidden">
      <div className={`flex shrink-0 items-center gap-6 pr-6 ${reverse ? "v2-marquee-reverse" : "v2-marquee"}`}>
        {items.map((src, i) => (
          <span key={i} className="flex shrink-0 items-center gap-6">
            <span className="text-[clamp(48px,8vw,120px)] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap">
              {i % 2 === 0 ? "Venir peindre" : "Me contacter"}
            </span>
            <span className="relative block size-[clamp(56px,8vw,110px)] shrink-0 overflow-hidden rounded-2xl">
              <Image src={src} alt="" fill sizes="110px" className="object-cover" />
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-0 bg-[#0a0a0a] pt-20 pb-24 text-white md:pb-10">
      <div className="mb-10 flex justify-center">
        <SectionLabel light>Me contacter</SectionLabel>
      </div>
      <a href={contactHref} target="_blank" rel="noreferrer" className="block space-y-2" aria-label="Me contacter sur Instagram">
        <MarqueeRow />
        <MarqueeRow reverse />
      </a>

      <div className="mx-auto mt-20 grid max-w-[1280px] gap-10 px-5 md:grid-cols-[2fr_1fr_1fr] md:px-10">
        <div>
          <p className="text-lg font-semibold">{artist.fullName}</p>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/60">
            Peinture fluide et ateliers d&apos;expression créative à {artist.city}.
          </p>
        </div>
        <div>
          <p className="font-semibold">Pages</p>
          <ul className="mt-4 space-y-2 text-[15px] text-white/60">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold">Suivre</p>
          <ul className="mt-4 space-y-2 text-[15px] text-white/60">
            <li>
              <a href={artist.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                Instagram @{artist.instagram}
              </a>
            </li>
            <li>{artist.city}, France</li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-16 max-w-[1280px] border-t border-white/10 px-5 pt-6 text-center text-sm text-white/50 md:px-10">
        © 2026 {artist.fullName}
      </p>
    </footer>
  );
}
