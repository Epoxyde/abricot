"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  {
    href: "/tableau-de-bord",
    label: "Tableau de bord",
    icon: "dashboard",
    width: 24,
    height: 24,
  },
  {
    href: "/projets",
    label: "Projets",
    icon: "projects",
    width: 29,
    height: 22.4873,
  },
];

export function SiteHeader({ initials = "MC" }: { initials?: string }) {
  const pathname = usePathname();
  const isAccount = pathname === "/mon-compte";

  return (
    <header className="bg-white shadow-header">
      <div className="mx-auto grid max-w-360 grid-cols-[1fr_auto] items-center gap-y-3 px-5 py-3 md:flex md:justify-between md:gap-4 md:px-8 md:py-2 xl:px-25">
        <Link
          href="/tableau-de-bord"
          aria-label="Abricot — Tableau de bord"
          className="flex min-h-11 w-fit shrink-0 items-center rounded-sm"
        >
          <Image
            src="/images/logo-orange.svg"
            alt="Abricot"
            width={147}
            height={18.7236}
            priority
          />
        </Link>
        <nav
          aria-label="Navigation principale"
          className="order-3 col-span-2 md:order-none"
        >
          <ul className="flex gap-2 md:gap-4">
            {navigation.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href} className="min-w-0 flex-1 md:flex-none">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group flex min-h-12 items-center justify-center gap-2 rounded-[10px] px-3 py-3 text-sm hover:bg-ink hover:text-white focus-visible:bg-ink focus-visible:text-white md:h-19.5 md:w-50 md:gap-4 md:text-base lg:w-62 ${active ? "bg-ink text-white" : "bg-white text-brand"}`}
                  >
                    <span
                      className="relative shrink-0"
                      style={{ width: item.width, height: item.height }}
                      aria-hidden="true"
                    >
                      <Image
                        src={`/images/${item.icon}-orange.svg`}
                        alt=""
                        width={item.width}
                        height={item.height}
                        className={
                          active
                            ? "hidden"
                            : "block group-hover:hidden group-focus-visible:hidden"
                        }
                      />
                      <Image
                        src={`/images/${item.icon}-white.svg`}
                        alt=""
                        width={item.width}
                        height={item.height}
                        className={
                          active
                            ? "block"
                            : "hidden group-hover:block group-focus-visible:block"
                        }
                      />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <Link
          href="/mon-compte"
          aria-label="Mon compte"
          title="Mon compte"
          aria-current={isAccount ? "page" : undefined}
          className={`flex size-12 shrink-0 items-center justify-center rounded-full text-sm tracking-[0.28px] hover:bg-brand hover:text-white focus-visible:bg-brand focus-visible:text-white md:size-16.25 ${isAccount ? "bg-brand text-white" : "bg-brand-soft text-ink"}`}
        >
          <span aria-hidden="true">{initials}</span>
        </Link>
      </div>
    </header>
  );
}
