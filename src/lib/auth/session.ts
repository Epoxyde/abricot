import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError, apiRequest } from "@/lib/api";
import type { User } from "./types";

const cookieName = "abricot_session";

export function readUser(data: unknown): User {
  const user = (data as { user?: User } | null)?.user;
  if (
    !user ||
    typeof user.id !== "string" ||
    typeof user.email !== "string" ||
    (user.name != null && typeof user.name !== "string")
  )
    throw new ApiError(502);
  return { id: user.id, email: user.email, name: user.name };
}

export async function createSession(token: string) {
  // Décodage du JWT reçu du backend uniquement pour régler l'expiration du cookie.
  // La vérification d'authenticité est effectuée par /auth/profile.
  let expiration: number;
  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString(),
    );
    expiration = payload.exp;
    if (!Number.isFinite(expiration) || expiration * 1000 <= Date.now())
      throw new Error();
  } catch {
    throw new ApiError(502);
  }
  (await cookies()).set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expiration * 1000),
  });
}

export async function deleteSession() {
  (await cookies()).delete(cookieName);
}

export async function authenticatedRequest(
  path: string,
  init: RequestInit = {},
) {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) redirect("/connexion");
  try {
    const headers = new Headers(init.headers);
    headers.set("Authorization", `Bearer ${token}`);
    return await apiRequest(path, { ...init, headers });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401)
      redirect("/connexion");
    throw error;
  }
}

// Déduplication dans le rendu courant, jamais entre utilisateurs ou requêtes.
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return null;
  try {
    return readUser(
      await apiRequest("/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      }),
    );
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
});

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion");
  return user;
}

export async function redirectIfAuthenticated() {
  // En cas de panne, le formulaire reste accessible et affiche l'erreur à l'envoi.
  const user = await getCurrentUser().catch((error: unknown) => {
    if (error instanceof ApiError) return null;
    throw error;
  });
  if (user) redirect("/tableau-de-bord");
}
