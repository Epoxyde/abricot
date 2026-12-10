import type { ReactNode } from "react";

export function ComingSoon({ children }: { children: ReactNode }) {
  return (
    <section
      aria-label="Disponibilité"
      className="rounded-[10px] border border-line bg-white px-6 py-10 md:px-10"
    >
      <h2 className="font-heading text-lg font-semibold text-heading">
        Bientôt disponible
      </h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">{children}</p>
    </section>
  );
}
