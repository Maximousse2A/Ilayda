// İlayda dessinée : béret cuivre, longs cheveux bruns, pull crème, tablier bleu taché de peinture.
// Trois poses : debout de face, de dos (en train de peindre), assise.

const INK = "#1d1d1b";
const SKIN = "#f6d9c6";
const HAIR = "#3a2820";
const BERET = "#d9622b";
const SWEATER = "#f4ead6";
const APRON = "#2e57c7";
const PANTS = "#8a6a4f";
const SW = 4;

export type Pose = "front" | "back" | "sit";

function Beret({ back = false }: { back?: boolean }) {
  return (
    <g>
      <path d={back ? "M52 58 q48 -46 96 0 q-48 14 -96 0z" : "M50 62 q40 -52 102 -6 q-50 18 -102 6z"} fill={BERET} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d={back ? "M100 18 l4 -10" : "M104 16 l5 -10"} stroke={INK} strokeWidth={SW} strokeLinecap="round" />
    </g>
  );
}

function FaceFront({ blink }: { blink?: boolean }) {
  return (
    <g>
      {/* Cheveux derrière */}
      <path d="M48 70 q-14 70 6 120 q20 10 30 -8 v-90z M152 70 q14 70 -6 120 q-20 10 -30 -8 v-90z" fill={HAIR} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {/* Visage */}
      <ellipse cx="100" cy="98" rx="46" ry="44" fill={SKIN} stroke={INK} strokeWidth={SW} />
      {/* Frange */}
      <path d="M54 92 q10 -40 46 -36 q38 -4 46 36 q-16 -8 -26 -22 q-6 14 -26 18 q-16 2 -24 -10 q-6 10 -16 14z" fill={HAIR} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {/* Yeux */}
      {blink ? (
        <g stroke={INK} strokeWidth="3.5" strokeLinecap="round">
          <path d="M78 104 q6 4 12 0" fill="none" />
          <path d="M110 104 q6 4 12 0" fill="none" />
        </g>
      ) : (
        <g fill={INK}>
          <ellipse cx="84" cy="103" rx="4.5" ry="5.5" />
          <ellipse cx="116" cy="103" rx="4.5" ry="5.5" />
          <circle cx="85.5" cy="101" r="1.4" fill="#fff" />
          <circle cx="117.5" cy="101" r="1.4" fill="#fff" />
        </g>
      )}
      <ellipse cx="74" cy="116" rx="7" ry="4" fill="#f2a08c" opacity="0.7" />
      <ellipse cx="126" cy="116" rx="7" ry="4" fill="#f2a08c" opacity="0.7" />
      <path d="M94 120 q6 6 12 0" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <Beret />
    </g>
  );
}

function Front({ wave }: { wave?: boolean }) {
  return (
    <g>
      {/* Jambes */}
      <rect x="74" y="232" width="22" height="48" rx="8" fill={PANTS} stroke={INK} strokeWidth={SW} />
      <rect x="104" y="232" width="22" height="48" rx="8" fill={PANTS} stroke={INK} strokeWidth={SW} />
      <ellipse cx="82" cy="284" rx="17" ry="9" fill="#5a3c2c" stroke={INK} strokeWidth={SW} />
      <ellipse cx="118" cy="284" rx="17" ry="9" fill="#5a3c2c" stroke={INK} strokeWidth={SW} />
      {/* Corps */}
      <path d="M60 172 q40 -24 80 0 l8 66 h-96z" fill={SWEATER} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {/* Tablier */}
      <path d="M72 180 h56 l6 58 h-68z" fill={APRON} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <circle cx="86" cy="204" r="4" fill="#f2b33d" />
      <circle cx="112" cy="220" r="5" fill={BERET} />
      <circle cx="104" cy="196" r="3" fill="#5c9a5b" />
      <rect x="88" y="214" width="20" height="14" rx="2" fill="none" stroke="#fdfaf3" strokeWidth="2.5" />
      {/* Bras */}
      <path d="M62 178 q-18 26 -10 58" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
      <path d="M62 178 q-18 26 -10 58" fill="none" stroke={SWEATER} strokeWidth="11" strokeLinecap="round" />
      <circle cx="52" cy="238" r="8" fill={SKIN} stroke={INK} strokeWidth={SW} />
      {wave ? (
        <g className="v3-wave" style={{ transformOrigin: "138px 178px" }}>
          <path d="M138 178 q24 -10 30 -46" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
          <path d="M138 178 q24 -10 30 -46" fill="none" stroke={SWEATER} strokeWidth="11" strokeLinecap="round" />
          <circle cx="169" cy="128" r="8" fill={SKIN} stroke={INK} strokeWidth={SW} />
        </g>
      ) : (
        <g>
          <path d="M138 178 q18 26 10 58" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
          <path d="M138 178 q18 26 10 58" fill="none" stroke={SWEATER} strokeWidth="11" strokeLinecap="round" />
          <circle cx="148" cy="238" r="8" fill={SKIN} stroke={INK} strokeWidth={SW} />
          {/* Pinceau */}
          <path d="M150 240 l14 -36" stroke="#8b6a45" strokeWidth="5" strokeLinecap="round" />
          <path d="M164 204 l4 -10" stroke={BERET} strokeWidth="7" strokeLinecap="round" />
        </g>
      )}
      <FaceFront />
    </g>
  );
}

function Back() {
  return (
    <g>
      <rect x="74" y="232" width="22" height="48" rx="8" fill={PANTS} stroke={INK} strokeWidth={SW} />
      <rect x="104" y="232" width="22" height="48" rx="8" fill={PANTS} stroke={INK} strokeWidth={SW} />
      <path d="M60 172 q40 -24 80 0 l8 66 h-96z" fill={SWEATER} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {/* Nœud du tablier */}
      <path d="M58 214 h84" stroke={APRON} strokeWidth="7" />
      <path d="M100 214 l-16 18 M100 214 l16 18" stroke={APRON} strokeWidth="6" strokeLinecap="round" />
      <circle cx="100" cy="214" r="6" fill={APRON} stroke={INK} strokeWidth="3" />
      {/* Bras levé vers la toile */}
      <path d="M138 176 q30 -6 44 -34" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
      <path d="M138 176 q30 -6 44 -34" fill="none" stroke={SWEATER} strokeWidth="11" strokeLinecap="round" />
      <circle cx="184" cy="138" r="8" fill={SKIN} stroke={INK} strokeWidth={SW} />
      <path d="M186 136 l20 -20" stroke="#8b6a45" strokeWidth="5" strokeLinecap="round" />
      <path d="M62 178 q-14 26 -6 54" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
      <path d="M62 178 q-14 26 -6 54" fill="none" stroke={SWEATER} strokeWidth="11" strokeLinecap="round" />
      {/* Palette */}
      <ellipse cx="50" cy="236" rx="22" ry="14" fill="#e9c891" stroke={INK} strokeWidth={SW} />
      <circle cx="42" cy="232" r="4" fill={BERET} />
      <circle cx="54" cy="230" r="4" fill={APRON} />
      <circle cx="60" cy="240" r="4" fill="#f2b33d" />
      {/* Tête de dos : que des cheveux */}
      <path d="M50 96 q0 -54 50 -54 q50 0 50 54 q6 60 -4 92 q-46 16 -92 0 q-10 -32 -4 -92z" fill={HAIR} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M78 80 q6 50 -2 100 M104 74 q4 56 0 112 M126 80 q-4 50 2 100" fill="none" stroke="#5a4033" strokeWidth="2.5" />
      <Beret back />
    </g>
  );
}

function Sit() {
  return (
    <g>
      {/* Jambes repliées vers l'avant */}
      <path d="M70 238 h52 q22 0 22 20 v26" fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M70 238 h52 q22 0 22 20 v26" fill="none" stroke={PANTS} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M78 252 h40 q18 0 18 16 v22" fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M78 252 h40 q18 0 18 16 v22" fill="none" stroke={PANTS} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="146" cy="292" rx="18" ry="9" fill="#5a3c2c" stroke={INK} strokeWidth={SW} />
      <path d="M60 172 q40 -24 80 0 l6 70 h-92z" fill={SWEATER} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M72 180 h56 l4 62 h-64z" fill={APRON} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <circle cx="90" cy="210" r="4" fill="#f2b33d" />
      <circle cx="110" cy="224" r="5" fill={BERET} />
      {/* Bras autour des genoux */}
      <path d="M62 180 q-6 50 50 64" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
      <path d="M62 180 q-6 50 50 64" fill="none" stroke={SWEATER} strokeWidth="11" strokeLinecap="round" />
      <path d="M138 180 q16 40 -10 62" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
      <path d="M138 180 q16 40 -10 62" fill="none" stroke={SWEATER} strokeWidth="11" strokeLinecap="round" />
      <FaceFront blink />
    </g>
  );
}

export function Character({ pose = "front", wave = false, className }: { pose?: Pose; wave?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 210 300" className={className} aria-hidden>
      {pose === "front" && <Front wave={wave} />}
      {pose === "back" && <Back />}
      {pose === "sit" && <Sit />}
    </svg>
  );
}

/* Même personnage, en groupe SVG, pour l'insérer dans une scène dessinée */
export function CharacterG({ pose = "front", wave = false, x, y, scale = 1 }: { pose?: Pose; wave?: boolean; x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="100" cy="292" rx="70" ry="10" fill={INK} opacity="0.15" />
      {pose === "front" && <Front wave={wave} />}
      {pose === "back" && <Back />}
      {pose === "sit" && <Sit />}
    </g>
  );
}
