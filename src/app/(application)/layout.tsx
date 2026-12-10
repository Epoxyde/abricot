import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { requireUser } from "@/lib/auth/session";

export default async function ApplicationLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireUser();
  const initials =
    user.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => Array.from(part)[0])
      .join("")
      .toUpperCase() || Array.from(user.email)[0].toUpperCase();
  return <AppShell initials={initials}>{children}</AppShell>;
}
