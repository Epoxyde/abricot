import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/ui/page-heading";
import { ComingSoon } from "@/components/ui/coming-soon";
import { requireUser } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Détail du projet" };

export default async function ProjectPage() {
  await requireUser();
  return (
    <>
      <Link
        href="/projets"
        className="mb-6 inline-flex min-h-11 items-center rounded-sm text-sm underline underline-offset-4"
      >
        Retour aux projets
      </Link>
      <PageHeading
        title="Détail du projet"
        description="Les tâches et les contributeurs de votre projet."
      />
      <ComingSoon>
        Le détail des projets sera disponible prochainement.
      </ComingSoon>
    </>
  );
}
