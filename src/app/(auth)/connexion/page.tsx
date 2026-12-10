import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/ui/page-heading";
import { ComingSoon } from "@/components/ui/coming-soon";

export const metadata: Metadata = { title: "Connexion" };

export default function LoginPage() {
  return (
    <>
      <PageHeading
        title="Connexion"
        description="Retrouvez votre espace Abricot."
      />
      <ComingSoon>
        La connexion à votre compte sera bientôt disponible.
      </ComingSoon>
      <p className="mt-6">
        Pas encore de compte ?{" "}
        <Link
          href="/inscription"
          className="inline-flex min-h-11 items-center rounded-sm underline underline-offset-4"
        >
          Créer un compte
        </Link>
      </p>
    </>
  );
}
