import type { Metadata } from "next";
import { AuthScreen } from "@/components/auth/auth-screen";
import { redirectIfAuthenticated } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Connexion" };

export default async function LoginPage() {
  await redirectIfAuthenticated();
  return <AuthScreen mode="login" />;
}
