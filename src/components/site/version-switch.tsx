import Link from "next/link";
import { cn } from "@/lib/utils";

// Petit sélecteur pour comparer les deux propositions. À retirer une fois le choix fait.
export function VersionSwitch({ current }: { current: 1 | 2 | 3 }) {
  return (
    <nav
      aria-label="Comparer les propositions"
      className="fixed bottom-4 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#0a0a0a]/90 p-1 text-xs font-semibold text-white shadow-lg ring-1 ring-white/15 backdrop-blur"
    >
      {[
        { n: 1, href: "/", label: "Proposition 1" },
        { n: 2, href: "/proposition-2", label: "Proposition 2" },
        { n: 3, href: "/proposition-3", label: "Proposition 3" },
      ].map((v) => (
        <Link
          key={v.n}
          href={v.href}
          aria-current={current === v.n ? "page" : undefined}
          className={cn("rounded-full px-3 py-2 whitespace-nowrap transition-colors sm:px-4", current === v.n ? "bg-white text-[#0a0a0a]" : "text-white/70 hover:text-white")}
        >
          <span className="hidden sm:inline">{v.label}</span>
          <span className="sm:hidden">V{v.n}</span>
        </Link>
      ))}
    </nav>
  );
}
