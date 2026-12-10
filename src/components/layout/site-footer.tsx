import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-white">
      <div className="mx-auto flex min-h-17 max-w-360 items-center justify-between gap-6 px-5 py-5 sm:px-7.5">
        <Image
          src="/images/logo-black.svg"
          alt="Abricot"
          width={101}
          height={12.8645}
        />
        <p className="text-sm sm:text-base">Abricot 2025</p>
      </div>
    </footer>
  );
}
