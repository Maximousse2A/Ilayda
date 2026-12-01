import Image from "next/image";
import { Header } from "@/components/site/header";
import { Reveal } from "@/components/site/reveal";
import { VersionSwitch } from "@/components/site/version-switch";
import { artist, artworks, navLinks, workshops } from "@/lib/content";

const contactHref = artist.email ? `mailto:${artist.email}` : artist.instagramUrl;

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="overflow-x-clip">
        <Hero />
        <Manifesto />
        <Works />
        <Workshops />
        <About />
        <CallToAction />
      </main>
      <Footer />
      <VersionSwitch current={1} />
    </>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  const featured = artworks[2];
  return (
    <section className="px-4 pt-4 md:px-6 md:pt-6">
      <h1 className="pt-16 font-display text-[25vw] md:pt-[3vw] leading-[0.8] font-semibold tracking-[-0.06em] uppercase md:text-[22vw]">
        {artist.name}
      </h1>

      <div className="mt-4 grid gap-4 md:mt-6 md:grid-cols-12 md:gap-6">
        <div className="grid grid-cols-2 gap-4 md:col-span-7 md:gap-6">
          <div className="rise relative aspect-[3/4] overflow-hidden" style={{ animationDelay: "0ms" }}>
            <Image
              src="/ilayda/portrait-atelier.jpg"
              alt="İlayda assise devant l'une de ses toiles bleu et cuivre"
              fill
              priority
              sizes="(min-width: 768px) 30vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="rise relative aspect-[3/4] overflow-hidden bg-[#0b1a6b]" style={{ animationDelay: "120ms" }}>
            <Image
              src="/ilayda/oeuvre-bleu-orange.jpg"
              alt="Peinture fluide bleu profond traversée de cuivre"
              fill
              priority
              sizes="(min-width: 768px) 30vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-10 md:col-span-5">
          <div className="rise" style={{ animationDelay: "200ms" }}>
            <p className="display-md max-w-[11ch] text-[clamp(32px,3.4vw,48px)]">
              Je peins ce qui ne se dit pas.
            </p>
            <p className="mt-5 max-w-sm font-display text-lg leading-snug font-medium tracking-[-0.02em] text-ink/60">
              Peintures fluides, et ateliers à {artist.city} pour celles et ceux qui ont envie
              d&apos;essayer.
            </p>
          </div>

          <div className="rise" style={{ animationDelay: "300ms" }}>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-base font-semibold tracking-[-0.01em] text-ink/60">
                À la une
              </span>
              <a href="#oeuvres" className="label text-ink/60 transition-colors hover:text-ink">
                Toutes les œuvres →
              </a>
            </div>
            <a href="#oeuvres" className="group block bg-ink/[0.03] p-4">
              <div className="relative mx-auto aspect-[4/5] w-3/5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:scale-[1.03]">
                <Image
                  src={featured.image}
                  alt={`${featured.title}, ${featured.medium.toLowerCase()}`}
                  fill
                  sizes="(min-width: 768px) 20vw, 60vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="label">{featured.title}</span>
                <span className="label text-ink/60">{featured.year}</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Manifeste ───────────────────────── */

const floating = [
  { src: "/ilayda/oeuvre-jaune-vert-mur.jpg", alt: "Toile jaune et verte accrochée au mur", cls: "ml-[4%] w-[46%] md:w-[24%]", ratio: "aspect-[3/4]" },
  { src: "/ilayda/oeuvre-bleu-blanc.jpg", alt: "Détail d'une forme blanche sur fond bleu", cls: "ml-auto mr-[4%] w-[44%] md:w-[22%]", ratio: "aspect-[4/5]" },
  { src: "/ilayda/portrait-bougie.jpg", alt: "Portrait d'İlayda à la lumière d'une bougie", cls: "ml-[14%] w-[52%] md:w-[28%]", ratio: "aspect-[4/5]" },
  { src: "/ilayda/oeuvre-bleu-orange.jpg", alt: "Détail bleu et cuivre", cls: "ml-auto mr-[10%] w-[40%] md:w-[20%]", ratio: "aspect-[3/5]" },
];

function Manifesto() {
  return (
    <section aria-label="Démarche" className="relative mt-24 md:mt-40">
      <div className="sticky top-0 z-10 flex h-svh items-center justify-center px-4 mix-blend-difference">
        <p className="display-md max-w-[22ch] text-center text-[clamp(26px,3.6vw,52px)] text-white">
          Je verse la couleur et je la laisse chercher son chemin. Ce qui reste sur la toile,
          c&apos;est ce que je n&apos;arrivais pas à dire.
        </p>
      </div>
      <div className="-mt-[100svh] flex flex-col gap-[28vh] pb-[30vh] pt-[60vh]">
        {floating.map((img) => (
          <div key={img.src + img.cls} className={`relative ${img.ratio} ${img.cls}`}>
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 28vw, 52vw" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── Œuvres ───────────────────────── */

function Works() {
  return (
    <section id="oeuvres" className="scroll-mt-24 px-4 pt-24 md:px-6 md:pt-32">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <h2 className="display-xl">
            Œuvres
            <br />
            récentes
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <a
            href={contactHref}
            target={artist.email ? undefined : "_blank"}
            rel="noreferrer"
            className="inline-block bg-ink px-4 py-3 label text-paper transition-opacity hover:opacity-80"
          >
            Demander un prix
          </a>
        </Reveal>
      </div>

      <div className="mt-16 mb-4 flex items-center justify-between md:mt-24">
        <span className="font-display text-base font-semibold">Dans l&apos;atelier</span>
        <span className="font-display text-base font-semibold text-ink/30">
          {String(artworks.length).padStart(2, "0")}
        </span>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {artworks.map((work, i) => (
          <li key={work.slug}>
            <Reveal delay={i * 100}>
              <article className="group bg-ink/[0.03] p-4 md:p-5">
                <div className="flex aspect-[4/5] items-center justify-center">
                  <div
                    className="relative h-[78%] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    style={{ aspectRatio: `${work.width} / ${work.height}`, background: work.tone }}
                  >
                    <Image
                      src={work.image}
                      alt={`${work.title}, ${work.medium.toLowerCase()}, ${work.size}`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 80vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="label">{work.title}</h3>
                    <p className="label text-ink/50">
                      {work.medium} · {work.size}
                    </p>
                  </div>
                  <span className="label text-ink/60">{work.year}</span>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────────────────────── Ateliers ───────────────────────── */

function Workshops() {
  return (
    <section id="ateliers" className="mt-32 scroll-mt-0 bg-ink px-4 pt-32 pb-6 text-paper md:mt-48 md:px-6 md:pt-48">
      <Reveal>
        <h2 className="display-xl text-center">
          Les
          <br />
          ateliers
        </h2>
        <p className="mx-auto mt-6 max-w-md text-center font-display text-lg leading-snug font-medium tracking-[-0.02em] text-paper/60">
          Deux ateliers, ouverts à tous, sans niveau requis. On vient comme on est.
        </p>
      </Reveal>

      <div className="mt-20 grid gap-4 md:mt-28 md:grid-cols-2 md:gap-6">
        {workshops.map((w, i) => (
          <Reveal key={w.index} delay={i * 120}>
            <article className="flex h-full flex-col bg-paper/[0.06]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={w.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover grayscale transition-all duration-700 hover:grayscale-0"
                />
                <div className="absolute top-4 left-4 flex gap-1">
                  <span className="bg-paper px-2 py-1 label text-[10px] text-ink">{w.tag}</span>
                  <span className="bg-paper px-2 py-1 label text-[10px] text-ink">Adultes</span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-8">
                <span className="label text-paper/50">{w.index}</span>
                <h3 className="mt-3 display-md">{w.title}</h3>
                <p className="mt-5 max-w-prose font-display text-base leading-relaxed text-paper/70">{w.text}</p>
                <dl className="mt-8 grid grid-cols-3 gap-px border-t border-paper/10 pt-6">
                  {w.details.map((d) => (
                    <div key={d.label}>
                      <dt className="label text-paper/50">{d.label}</dt>
                      <dd className="mt-1 font-display text-lg font-semibold tracking-[-0.02em]">{d.value}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={contactHref}
                  target={artist.email ? undefined : "_blank"}
                  rel="noreferrer"
                  className="mt-8 self-start bg-paper px-4 py-3 label text-ink transition-opacity hover:opacity-80"
                >
                  Réserver une place
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-24 grid gap-4 md:mt-32 md:grid-cols-12 md:gap-6">
        <Reveal className="md:col-span-5">
          <h3 className="display-xl">
            Infos
            <br />
            pratiques
          </h3>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 md:col-span-7 md:gap-6">
          {[
            { label: "Lieu", value: `${artist.city} & Île-de-France` },
            { label: "Format", value: "Séance unique ou cycle" },
            { label: "Tarif", value: "Sur demande" },
            { label: "Pour un lieu", value: "Ateliers privés possibles" },
          ].map((info, i) => (
            <Reveal key={info.label} delay={i * 80}>
              <div className="flex min-h-40 flex-col justify-between bg-paper/[0.06] p-5">
                <span className="label text-paper/60">{info.label} :</span>
                <span className="font-display text-xl leading-tight font-semibold tracking-[-0.03em] md:text-2xl">
                  {info.value}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── À propos ───────────────────────── */

function About() {
  return (
    <section id="apropos" className="scroll-mt-24 bg-paper px-4 pt-32 md:px-6 md:pt-48">
      <Reveal>
        <h2 className="display-xl md:ml-auto md:max-w-[14ch] md:text-right">
          À propos : peindre ce qui se ressent
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12 md:gap-6">
        <div className="relative md:col-span-6">
          <Reveal className="relative ml-[18%] aspect-[4/5] w-[62%]">
            <Image
              src="/ilayda/portrait-bougie.jpg"
              alt="İlayda à table, à la lumière d'une bougie"
              fill
              sizes="(min-width: 768px) 30vw, 60vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={150} className="relative -mt-[22%] aspect-square w-[34%]">
            <Image
              src="/ilayda/oeuvre-jaune-vert-mur.jpg"
              alt="Toile jaune et verte accrochée dans une galerie"
              fill
              sizes="(min-width: 768px) 16vw, 34vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <div className="flex flex-col justify-center gap-12 md:col-span-5 md:col-start-8">
          <Reveal>
            <span className="label text-ink/50">_01</span>
            <p className="mt-3 font-display text-lg leading-relaxed tracking-[-0.01em]">
              Je m&apos;appelle {artist.name}, je peins à {artist.city}. Je travaille la peinture
              liquide : je prépare mes couleurs, je les verse, je penche la toile et je regarde ce
              qui se passe. <strong className="font-semibold">Je ne contrôle jamais tout</strong>, et
              c&apos;est justement ce qui m&apos;intéresse.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <span className="label text-ink/50">_02</span>
            <p className="mt-3 font-display text-lg leading-relaxed tracking-[-0.01em]">
              Je me suis formée à l&apos;art-thérapie parce que j&apos;ai vu ce que la peinture
              faisait pour moi. Dans mes ateliers, je veux offrir le même espace :{" "}
              <strong className="font-semibold">un moment sans jugement</strong>, où on a le droit de
              rater, de recommencer et de se surprendre.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Appels à l'action ───────────────────────── */

function CallToAction() {
  return (
    <section id="contact" className="mt-32 grid scroll-mt-0 bg-ink text-paper md:mt-48 md:grid-cols-2">
      {[
        { title: ["Venir", "peindre"], cta: "Réserver un atelier" },
        { title: ["Une œuvre", "vous parle ?"], cta: "Me contacter" },
      ].map((block, i) => (
        <div
          key={block.cta}
          className={`flex min-h-[60svh] flex-col items-center justify-center gap-8 bg-paper/[0.06] px-6 py-24 text-center ${i === 0 ? "md:border-r md:border-paper/10" : "border-t border-paper/10 md:border-t-0"}`}
        >
          <Reveal>
            <h2 className="display-xl">
              {block.title[0]}
              <br />
              {block.title[1]}
            </h2>
          </Reveal>
          <a
            href={contactHref}
            target={artist.email ? undefined : "_blank"}
            rel="noreferrer"
            className="bg-paper px-4 py-3 label text-ink transition-opacity hover:opacity-80"
          >
            {block.cta}
          </a>
        </div>
      ))}
    </section>
  );
}

/* ───────────────────────── Footer ───────────────────────── */

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="relative h-[70svh] min-h-[420px]">
        <Image
          src="/ilayda/oeuvre-bleu-orange.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-60 grayscale"
        />
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <blockquote className="w-full max-w-2xl bg-paper p-8 text-center text-ink md:p-12">
            <p className="display-md text-[clamp(22px,2.4vw,32px)]">
              « Je ne sais jamais vraiment ce que la toile va devenir. C&apos;est pour ça que je
              continue. »
            </p>
            <cite className="mt-6 block not-italic label text-ink/60">{artist.fullName} · Artiste peintre</cite>
          </blockquote>
        </div>
      </div>

      <div className="px-4 pt-10 pb-4 md:px-6">
        <nav className="flex flex-wrap gap-x-8 gap-y-2">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="label text-paper/60 transition-colors hover:text-paper">
              {l.label}
            </a>
          ))}
          <a
            href={artist.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="label text-paper/60 transition-colors hover:text-paper"
          >
            Instagram
          </a>
        </nav>
        <p className="mt-24 font-display text-[25vw] leading-[0.8] font-semibold tracking-[-0.06em] uppercase md:text-[22vw]">
          {artist.name}
        </p>
        <div className="mt-6 flex justify-between">
          <span className="label text-paper/50">© 2026 {artist.fullName}</span>
          <span className="label text-paper/50">{artist.city}</span>
        </div>
      </div>
    </footer>
  );
}
