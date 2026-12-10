import type { Metadata } from "next";
import { PageHeading } from "@/components/ui/page-heading";
import { ComingSoon } from "@/components/ui/coming-soon";
import { requireUser } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Mes projets" };

export default async function ProjectsPage() {
  await requireUser();
  return (
    <>
      <PageHeading
        title="Mes projets"
        description="Gérez vos projets et collaborez avec votre équipe."
      />
      <ComingSoon>
        Vous pourrez retrouver vos projets, en créer de nouveaux et suivre leurs
        tâches.
      </ComingSoon>
    </>
  );
}
