import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/ui/page-heading";
import { ComingSoon } from "@/components/ui/coming-soon";

export const metadata: Metadata = { title: "Inscription" };

export default function RegisterPage() {
  return (
    <>
      <PageHeading
        title="Créer un compte"
        description="Un espace pour organiser vos projets et travailler ensemble."
      />
      <ComingSoon>L’inscription sera bientôt disponible.</ComingSoon>
      <p className="mt-6">
        Déjà un compte ?{" "}
        <Link
          href="/connexion"
          className="inline-flex min-h-11 items-center rounded-sm underline underline-offset-4"
        >
          Se connecter
        </Link>
      </p>
    </>
  );
}
