"use client";

export default function ProjectsError({ retry }: { retry: () => void }) {
  return (
    <div className="mx-auto max-w-[1166px]">
      <h1 className="font-heading text-2xl font-semibold">
        Impossible de charger les projets
      </h1>
      <p className="mt-4 text-muted">
        Le service est momentanément indisponible. Vos projets n’ont pas été
        modifiés.
      </p>
      <button
        onClick={retry}
        className="mt-6 min-h-11 cursor-pointer rounded-[10px] bg-heading px-6 py-3 text-white"
      >
        Réessayer
      </button>
    </div>
  );
}
