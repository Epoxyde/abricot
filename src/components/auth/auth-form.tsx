"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import { login, register } from "@/app/actions/auth";
import type { AuthMode, AuthState } from "@/lib/auth/types";
import { passwordHelp } from "@/lib/auth/validation";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const isRegister = mode === "register";
  const [state, action, pending] = useActionState<AuthState, FormData>(
    isRegister ? register : login,
    {},
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showRecovery, setShowRecovery] = useState(false);
  const feedback = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state.message) feedback.current?.focus();
  }, [state]);

  return (
    <div className="w-full">
      <form
        action={action}
        noValidate
        aria-busy={pending}
        className="flex flex-col items-center gap-[29px]"
      >
        {state.message && (
          <div
            ref={feedback}
            tabIndex={-1}
            role="alert"
            className="w-full rounded border border-red-700 bg-red-50 p-3 text-sm text-red-800"
          >
            {state.message}
          </div>
        )}
        <div className="flex w-full flex-col gap-[7px]">
          <label htmlFor="email" className="text-sm leading-[normal]">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            readOnly={pending}
            aria-invalid={Boolean(state.errors?.email)}
            aria-describedby={state.errors?.email ? "email-error" : undefined}
            className="h-[53px] w-full rounded border border-line bg-white px-[17px] text-base aria-invalid:border-red-700"
          />
          {state.errors?.email && (
            <p id="email-error" className="text-sm text-red-800">
              {state.errors.email}
            </p>
          )}
        </div>
        <div className="flex w-full flex-col gap-[7px]">
          <label htmlFor="password" className="text-sm leading-[normal]">
            Mot de passe
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete={isRegister ? "new-password" : "current-password"}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            readOnly={pending}
            aria-invalid={Boolean(state.errors?.password)}
            aria-describedby={
              [
                isRegister ? "password-help" : "",
                state.errors?.password ? "password-error" : "",
              ]
                .filter(Boolean)
                .join(" ") || undefined
            }
            className="h-[53px] w-full rounded border border-line bg-white px-[17px] text-base aria-invalid:border-red-700"
          />
          {isRegister && (
            <details className="text-xs text-muted">
              <summary className="cursor-pointer py-1 underline underline-offset-2">
                Critères du mot de passe
              </summary>
              <p id="password-help" className="pt-1 leading-relaxed">
                {passwordHelp}
              </p>
            </details>
          )}
          {state.errors?.password && (
            <p id="password-error" className="text-sm text-red-800">
              {state.errors.password}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={pending}
          className="min-h-[50px] max-w-full cursor-pointer rounded-[10px] bg-heading px-12 py-[13px] text-base text-white transition-colors duration-300 hover:bg-ink focus-visible:bg-ink disabled:cursor-wait disabled:opacity-60 sm:px-[74px]"
        >
          {pending
            ? isRegister
              ? "Inscription…"
              : "Connexion…"
            : isRegister
              ? "S’inscrire"
              : "Se connecter"}
        </button>
      </form>
      {!isRegister && (
        <div className="mt-[21px] flex flex-col items-center">
          <button
            type="button"
            aria-expanded={showRecovery}
            aria-controls="password-recovery"
            onClick={() => setShowRecovery(!showRecovery)}
            className="relative cursor-pointer text-sm leading-[normal] text-brand underline underline-offset-2 transition-colors duration-300 after:absolute after:-inset-y-3.5 after:inset-x-0 hover:text-ink focus-visible:text-ink"
          >
            Mot de passe oublié ?
          </button>
          <p
            id="password-recovery"
            hidden={!showRecovery}
            className="mt-2 text-center text-sm text-muted"
          >
            La réinitialisation du mot de passe n’est pas encore disponible.
          </p>
        </div>
      )}
    </div>
  );
}
