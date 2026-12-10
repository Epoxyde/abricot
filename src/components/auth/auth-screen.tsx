import Image from "next/image";
import Link from "next/link";
import { AuthForm } from "./auth-form";
import type { AuthMode } from "@/lib/auth/types";

export function AuthScreen({ mode }: { mode: AuthMode }) {
  const isRegister = mode === "register";
  return (
    <div className="relative min-h-dvh">
      <Image
        src={isRegister ? "/images/inscription.png" : "/images/connexion.png"}
        alt=""
        fill
        sizes="100vw"
        priority
        className="hidden object-cover md:block"
      />
      <div className="relative flex min-h-dvh w-full flex-col items-center justify-center gap-16 bg-auth-canvas px-6 py-10 md:w-[562px] md:gap-[202px] md:px-[140px] md:py-[55px]">
        <header className="relative h-[32.1699px] w-[252.568px] shrink-0">
          <Link
            href="/"
            aria-label="Abricot — Accueil"
            className="absolute inset-x-0 top-1/2 flex min-h-11 -translate-y-1/2 items-center rounded-sm"
          >
            <Image
              src="/images/logo-auth.svg"
              alt="Abricot"
              width={252.568}
              height={32.1699}
              priority
            />
          </Link>
        </header>
        <main
          id="contenu"
          tabIndex={-1}
          className="flex w-full max-w-[282px] flex-col items-center gap-[30px]"
        >
          <h1 className="font-heading text-[40px] leading-[normal] font-bold text-brand">
            {isRegister ? "Inscription" : "Connexion"}
          </h1>
          <AuthForm mode={mode} />
        </main>
        <div className="flex w-full shrink-0 flex-wrap items-center justify-center gap-x-[10px] gap-y-7 text-sm leading-[normal] md:flex-nowrap md:whitespace-nowrap">
          <p>{isRegister ? "Déjà inscrit ?" : "Pas encore de compte ?"}</p>
          <Link
            href={isRegister ? "/connexion" : "/inscription"}
            className="relative inline-flex items-center text-brand underline underline-offset-2 transition-colors duration-300 after:absolute after:-inset-y-3.5 after:inset-x-0 hover:text-ink focus-visible:text-ink"
          >
            {isRegister ? "Se connecter" : "Créer un compte"}
          </Link>
        </div>
      </div>
    </div>
  );
}
