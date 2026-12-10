import type { Metadata } from "next";
import { AuthScreen } from "@/components/auth/auth-screen";
import { redirectIfAuthenticated } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Inscription" };

export default async function RegisterPage() {
  await redirectIfAuthenticated();
  return <AuthScreen mode="register" />;
}
