import type { AuthMode, AuthState } from "./types";

export const passwordHelp =
  "Au moins 8 caractères, avec une majuscule, une minuscule, un chiffre et un caractère spécial parmi @$!%*?&. Utilisez uniquement des lettres non accentuées, des chiffres et ces caractères spéciaux.";

export function validateCredentials(mode: AuthMode, formData: FormData) {
  const rawEmail = formData.get("email");
  const rawPassword = formData.get("password");
  const email =
    typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";
  const password = typeof rawPassword === "string" ? rawPassword : "";
  const errors: NonNullable<AuthState["errors"]> = {};
  if (!email) errors.email = "Saisissez votre adresse email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Saisissez une adresse email valide.";
  if (!password) errors.password = "Saisissez votre mot de passe.";
  else if (
    mode === "register" &&
    !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
      password,
    )
  )
    errors.password = passwordHelp;
  return { email, password, errors };
}
