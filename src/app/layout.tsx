import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Abricot — Gestion de projets", template: "%s | Abricot" },
  description:
    "Organisez vos projets et collaborez autour de vos tâches avec Abricot.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <a
          href="#contenu"
          className="fixed top-3 left-3 z-50 -translate-y-24 rounded-md bg-ink px-5 py-3 text-white focus:translate-y-0"
        >
          Aller au contenu
        </a>
        {children}
      </body>
    </html>
  );
}
