import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-white px-5 py-6 md:px-8">
        <Link
          href="/"
          aria-label="Abricot — Accueil"
          className="inline-flex min-h-11 items-center rounded-sm"
        >
          <Image
            src="/images/logo-orange.svg"
            alt="Abricot"
            width={147}
            height={18.7236}
            priority
          />
        </Link>
      </header>
      <main
        id="contenu"
        tabIndex={-1}
        className="mx-auto w-full max-w-160 flex-1 px-5 py-12 md:py-20"
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
