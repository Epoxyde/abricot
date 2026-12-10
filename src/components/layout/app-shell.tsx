import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main
        id="contenu"
        tabIndex={-1}
        className="mx-auto w-full max-w-360 flex-1 px-5 pt-10 pb-16 md:px-8 md:pt-21 xl:px-25"
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
