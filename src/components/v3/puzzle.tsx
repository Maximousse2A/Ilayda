"use client";

import { useRef, useState } from "react";
import { useScene } from "@/components/v3/chrome";
import { cn } from "@/lib/utils";

const N = 3; // 3 × 3 morceaux
const W = 300;
const H = 420;
const PW = W / N;
const PH = H / N;
const IMG = "/ilayda/oeuvre-jaune-vert.jpg";

type Piece = { id: number; x: number; y: number; placed: boolean };

// Positions de départ éparpillées autour du cadre (repère : coin haut-gauche du cadre).
const scatter = [
  [-290, -10],
  [470, 300],
  [-150, 70],
  [340, -20],
  [-290, 180],
  [470, 90],
  [-150, 290],
  [340, 200],
  [-290, 340],
];

export function Puzzle({ onDone, onClose }: { onDone: () => void; onClose: () => void }) {
  const { t } = useScene();
  const [pieces, setPieces] = useState<Piece[]>(() =>
    Array.from({ length: N * N }, (_, id) => ({ id, x: scatter[id][0], y: scatter[id][1], placed: false })),
  );
  const drag = useRef<{ id: number; dx: number; dy: number } | null>(null);
  const board = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState<number | null>(null);
  const done = pieces.every((p) => p.placed);

  const toLocal = (e: React.PointerEvent) => {
    const r = board.current!.getBoundingClientRect();
    const scale = r.width / W;
    return { x: (e.clientX - r.left) / scale, y: (e.clientY - r.top) / scale };
  };

  return (
    <div className="fixed inset-0 z-[45] flex flex-col items-center justify-center overflow-hidden bg-[#c9965b]/95 px-4" role="dialog" aria-modal aria-label="Puzzle">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#1d1d1b14_1.5px,transparent_1.5px)] [background-size:14px_14px]" />
      <div className="relative origin-center scale-[0.42] sm:scale-75 md:scale-100">
        <div ref={board} className="relative" style={{ width: W, height: H }}>
          {/* Cadre avec la silhouette de la toile */}
          <div className="absolute inset-0 bg-[#fdfaf3] ring-4 ring-[#1d1d1b]" />
          <div className="absolute inset-0 opacity-15 grayscale" style={{ backgroundImage: `url(${IMG})`, backgroundSize: `${W}px ${H}px` }} />
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
            {Array.from({ length: 9 }).map((_, k) => (
              <span key={k} className="border border-dashed border-[#1d1d1b]/25" />
            ))}
          </div>

          {pieces.map((p) => {
            const col = p.id % N;
            const row = Math.floor(p.id / N);
            return (
              <div
                key={p.id}
                onPointerDown={(e) => {
                  if (p.placed) return;
                  (e.target as HTMLElement).setPointerCapture(e.pointerId);
                  const l = toLocal(e);
                  drag.current = { id: p.id, dx: l.x - p.x, dy: l.y - p.y };
                  setDragging(p.id);
                }}
                onPointerMove={(e) => {
                  const d = drag.current;
                  if (!d || d.id !== p.id) return;
                  const l = toLocal(e);
                  setPieces((ps) => ps.map((q) => (q.id === p.id ? { ...q, x: l.x - d.dx, y: l.y - d.dy } : q)));
                }}
                onPointerUp={() => {
                  if (!drag.current) return;
                  drag.current = null;
                  setDragging(null);
                  setPieces((ps) => {
                    const next = ps.map((q) => {
                      if (q.id !== p.id) return q;
                      const tx = col * PW;
                      const ty = row * PH;
                      return Math.hypot(q.x - tx, q.y - ty) < 34 ? { ...q, x: tx, y: ty, placed: true } : q;
                    });
                    if (next.every((q) => q.placed)) setTimeout(onDone, 300);
                    return next;
                  });
                }}
                className={cn(
                  "absolute touch-none select-none",
                  p.placed ? "z-0" : dragging === p.id ? "z-30 cursor-grabbing shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b]" : "z-10 cursor-grab shadow-[3px_3px_0_#1d1d1b] ring-2 ring-[#1d1d1b] active:cursor-grabbing",
                )}
                style={{
                  width: PW,
                  height: PH,
                  transform: `translate(${p.x}px, ${p.y}px) rotate(${p.placed ? 0 : ((p.id * 37) % 14) - 7}deg)`,
                  backgroundImage: `url(${IMG})`,
                  backgroundSize: `${W}px ${H}px`,
                  backgroundPosition: `-${col * PW}px -${row * PH}px`,
                  transition: dragging === p.id ? "none" : "transform 0.25s",
                }}
              />
            );
          })}
        </div>
      </div>

      <p className="v3-hand relative mt-2 rounded-md bg-[#fdfaf3] px-4 py-1 text-center text-2xl ring-2 ring-[#1d1d1b] md:mt-10">
        {done ? t("Bravo, la toile est complète !", "Well done, the painting is complete!") : t("Faites glisser les morceaux pour reconstituer la toile.", "Drag the scattered pieces back into the painting.")}
      </p>
      <button type="button" onClick={onClose} className="v3-hand relative mt-3 mb-16 cursor-pointer rounded-md bg-[#fdfaf3] px-4 text-xl ring-2 ring-[#1d1d1b] hover:bg-[#ffe39a]">
        {done ? t("Retourner dans la maison", "Back to the house") : t("Laisser pour plus tard", "Leave for now")}
      </button>
    </div>
  );
}
