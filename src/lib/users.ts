import type { User } from "@/lib/auth/types";

export function userInitials(user: User) {
  return (
    user.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => Array.from(part)[0])
      .join("")
      .toUpperCase() ||
    Array.from(user.email)[0]?.toUpperCase() ||
    "?"
  );
}
