import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/ui/page-heading";
import { ComingSoon } from "@/components/ui/coming-soon";

export const metadata: Metadata = { title: "Mon compte" };

export default function AccountPage() {
  return (
    <>
      <PageHeading
        title="Mon compte"
        description="Gérez vos informations personnelles."
      />
      <ComingSoon>
        Vous pourrez modifier votre nom, votre adresse e-mail et votre mot de
        passe.
      </ComingSoon>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        <Link
          href="/connexion"
          className="inline-flex min-h-11 items-center rounded-sm underline underline-offset-4"
        >
          Se connecter
        </Link>
        <Link
          href="/inscription"
          className="inline-flex min-h-11 items-center rounded-sm underline underline-offset-4"
        >
          Créer un compte
        </Link>
      </div>
    </>
  );
}
