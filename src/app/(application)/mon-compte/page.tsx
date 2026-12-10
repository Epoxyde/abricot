import type { Metadata } from "next";
import { PageHeading } from "@/components/ui/page-heading";
import { ComingSoon } from "@/components/ui/coming-soon";
import { requireUser } from "@/lib/auth/session";
import { logout } from "@/app/actions/auth";

export const metadata: Metadata = { title: "Mon compte" };

export default async function AccountPage() {
  const user = await requireUser();
  return (
    <>
      <PageHeading
        title="Mon compte"
        description="Gérez vos informations personnelles."
      />
      <p className="mt-6 wrap-break-word">
        Connecté avec <strong>{user.email}</strong>
        {user.name ? ` (${user.name})` : ""}.
      </p>
      <ComingSoon>
        Vous pourrez modifier votre nom, votre adresse email et votre mot de
        passe.
      </ComingSoon>
      <form action={logout} className="mt-6">
        <button
          type="submit"
          className="min-h-11 cursor-pointer rounded-[10px] bg-heading px-6 py-3 text-white hover:bg-ink"
        >
          Se déconnecter
        </button>
      </form>
    </>
  );
}
