import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "İlayda Çiftçi · Peinture & ateliers à Paris",
  description:
    "Peintures fluides d'İlayda Çiftçi, artiste peintre à Paris. Ateliers d'art-thérapie et d'initiation à la peinture, ouverts à tous.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${jakarta.variable} antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
