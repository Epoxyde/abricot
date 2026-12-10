import type { Metadata } from "next";
import { PageHeading } from "@/components/ui/page-heading";
import { ComingSoon } from "@/components/ui/coming-soon";
import { requireUser } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Tableau de bord" };

export default async function DashboardPage() {
  await requireUser();
  return (
    <>
      <PageHeading
        title="Tableau de bord"
        description="Retrouvez vos projets et vos tâches au même endroit."
      />
      <ComingSoon>
        Vos tâches assignées et leur avancement seront regroupés ici.
      </ComingSoon>
    </>
  );
}
