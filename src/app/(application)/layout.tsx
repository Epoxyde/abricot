import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";

// Ce groupe partage la navigation. La protection des routes sera ajoutée avec l’authentification.
export default function ApplicationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
