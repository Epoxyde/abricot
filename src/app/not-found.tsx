import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeading } from "@/components/ui/page-heading";

export default function NotFound() {
  return (
    <AppShell>
      <p className="mb-3 text-sm font-semibold text-muted">Erreur 404</p>
      <PageHeading
        title="Page introuvable"
        description="Cette page n’existe pas ou a été déplacée."
      />
      <Link
        href="/tableau-de-bord"
        className="inline-flex min-h-12 items-center justify-center rounded-[10px] bg-ink px-6 py-3 text-white hover:bg-heading"
      >
        Retour au tableau de bord
      </Link>
    </AppShell>
  );
}
