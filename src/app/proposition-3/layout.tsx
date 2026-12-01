import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import { VersionSwitch } from "@/components/site/version-switch";
import { V3Chrome } from "@/components/v3/chrome";

// Proposition 3 : un atelier à visiter, inspiré de woolab.art.
const caveat = Caveat({ subsets: ["latin", "latin-ext"], variable: "--font-caveat", weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  title: "L'atelier d'İlayda · proposition 3",
  description: "Un atelier à visiter : les toiles d'İlayda Çiftçi et ses ateliers de peinture à Paris.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${caveat.variable} v3-paper min-h-svh text-[#1d1d1b]`}>
      <V3Chrome>{children}</V3Chrome>
      <VersionSwitch current={3} />
    </div>
  );
}
