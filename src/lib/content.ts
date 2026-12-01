// Tout le contenu du site au même endroit, pour qu'il soit facile à réécrire.
// Les textes marqués BROUILLON sont à relire et reformuler avec İlayda.

export const artist = {
  name: "İlayda",
  fullName: "İlayda Çiftçi",
  city: "Paris",
  instagram: "ilayda.lines",
  instagramUrl: "https://www.instagram.com/ilayda.lines/",
  // BROUILLON : ajouter un email si elle veut en afficher un.
  email: "",
};

export type Artwork = {
  slug: string;
  title: string;
  year: string;
  medium: string;
  size: string;
  status: "Disponible" | "Vendu" | "Sur demande";
  image: string;
  width: number;
  height: number;
  tone: string;
};

// BROUILLON : titres, années et formats provisoires, à confirmer.
export const artworks: Artwork[] = [
  {
    slug: "bleu-profond",
    title: "Bleu profond",
    year: "2025",
    medium: "Acrylique sur toile",
    size: "70 × 90 cm",
    status: "Sur demande",
    image: "/ilayda/oeuvre-bleu-orange.jpg",
    width: 1105,
    height: 1800,
    tone: "#0b1a6b",
  },
  {
    slug: "soleil-vert",
    title: "Soleil vert",
    year: "2025",
    medium: "Acrylique sur toile",
    size: "50 × 70 cm",
    status: "Sur demande",
    image: "/ilayda/oeuvre-jaune-vert.jpg",
    width: 696,
    height: 975,
    tone: "#f2c230",
  },
  {
    slug: "envol",
    title: "Envol",
    year: "2024",
    medium: "Acrylique sur toile",
    size: "50 × 70 cm",
    status: "Sur demande",
    image: "/ilayda/oeuvre-bleu-blanc.jpg",
    width: 1290,
    height: 1800,
    tone: "#1c1a8c",
  },
];

export type Workshop = {
  index: string;
  tag: string;
  title: string;
  text: string;
  details: { label: string; value: string }[];
  image: string;
};

// BROUILLON : formats repris de ses propositions actuelles, à valider.
export const workshops: Workshop[] = [
  {
    index: "_01",
    tag: "Art-thérapie",
    title: "Peindre ce qu'on ressent",
    text:
      "On ne vient pas pour faire un beau tableau. On vient poser quelque chose sur la toile, une humeur, un souvenir, une fatigue. Je guide, je propose des gestes et des couleurs, et chacun avance à son rythme.",
    details: [
      { label: "Durée", value: "2 h" },
      { label: "Groupe", value: "6 à 10 personnes" },
      { label: "Niveau", value: "Aucun" },
    ],
    image: "/ilayda/oeuvre-bleu-blanc.jpg",
  },
  {
    index: "_02",
    tag: "Apprendre à peindre",
    title: "Couler, verser, laisser faire",
    text:
      "La technique que j'utilise dans mes toiles : préparer les couleurs, les verser, jouer avec les densités et accepter que la peinture ait son mot à dire. Chacun repart avec sa toile.",
    details: [
      { label: "Durée", value: "2 h 30" },
      { label: "Groupe", value: "6 à 12 personnes" },
      { label: "Matériel", value: "Fourni" },
    ],
    image: "/ilayda/oeuvre-jaune-vert.jpg",
  },
];

export const navLinks = [
  { href: "#oeuvres", label: "Œuvres" },
  { href: "#ateliers", label: "Ateliers" },
  { href: "#apropos", label: "À propos" },
  { href: "#contact", label: "Contact" },
];
