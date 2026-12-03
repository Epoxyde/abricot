import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abricot — Gestion de projets",
  description:
    "Organisez vos projets et collaborez autour de vos tâches avec Abricot.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
