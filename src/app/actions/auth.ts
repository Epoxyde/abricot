"use server";
import { redirect } from "next/navigation";
import { ApiError, apiRequest } from "@/lib/api";
import { createSession, deleteSession, readUser } from "@/lib/auth/session";
import type { AuthMode, AuthState } from "@/lib/auth/types";
import { validateCredentials } from "@/lib/auth/validation";

async function authenticate(
  mode: AuthMode,
  formData: FormData,
): Promise<AuthState> {
  const { email, password, errors } = validateCredentials(mode, formData);
  if (Object.keys(errors).length)
    return { errors, message: "Vérifiez les champs indiqués." };
  try {
    const data = await apiRequest(`/auth/${mode}`, {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    readUser(data);
    const token = (data as { token?: unknown }).token;
    if (typeof token !== "string") throw new ApiError(502);
    await createSession(token);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (error.status === 409)
      return {
        errors: {
          email:
            "Cette adresse email est déjà utilisée. Connectez-vous à votre compte.",
        },
        message: "Ce compte existe déjà.",
      };
    if (error.status === 401)
      return { message: "Email ou mot de passe incorrect." };
    if (error.status === 429)
      return { message: "Trop de tentatives. Patientez avant de réessayer." };
    if (error.status === 400)
      return {
        message:
          "Les informations ont été refusées. Vérifiez votre email et votre mot de passe.",
      };
    return {
      message:
        "Le service est momentanément indisponible. Réessayez dans quelques instants.",
    };
  }
  redirect("/tableau-de-bord");
}

export async function login(
  _previous: AuthState,
  formData: FormData,
): Promise<AuthState> {
  return authenticate("login", formData);
}
export async function register(
  _previous: AuthState,
  formData: FormData,
): Promise<AuthState> {
  return authenticate("register", formData);
}
export async function logout() {
  await deleteSession();
  redirect("/connexion");
}
