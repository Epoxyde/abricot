export type User = { id: string; email: string; name?: string | null };
export type AuthMode = "login" | "register";
export type AuthState = {
  errors?: { email?: string; password?: string };
  message?: string;
};
