"use client";
import { logout } from "@/app/actions/auth";

export default function ErrorPage() {
  return (
    <main
      id="contenu"
      tabIndex={-1}
      className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-6 px-6"
    >
      <h1 className="font-heading text-2xl font-semibold">
        Impossible de charger cette page
      </h1>
      <p>
        Le service est peut-être momentanément indisponible. Réessayez dans
        quelques instants.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="min-h-11 cursor-pointer rounded-[10px] bg-heading px-6 py-3 text-white"
      >
        Réessayer
      </button>
      <form action={logout}>
        <button className="min-h-11 cursor-pointer underline">
          Se déconnecter et revenir à la connexion
        </button>
      </form>
    </main>
  );
}
