"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { searchContributors } from "@/app/actions/projects";
import type { User } from "@/lib/auth/types";
import type { UserSearchState } from "@/lib/projects/types";

export function ContributorPicker({
  selected,
  onChange,
  disabled,
  error,
}: {
  selected: User[];
  onChange: (users: User[]) => void;
  disabled: boolean;
  error?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<UserSearchState & { query: string }>({
    users: [],
    query: "",
  });
  const input = useRef<HTMLInputElement>(null);
  const searching = open && query.trim().length >= 2 && result.query !== query;

  useEffect(() => {
    if (!open || query.trim().length < 2) return;
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const response = await searchContributors(query);
        if (active) setResult({ ...response, query });
      } catch {
        if (active)
          setResult({
            users: [],
            query,
            message: "La recherche est indisponible. Réessayez.",
          });
      }
    }, 300);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [open, query]);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  return (
    <div className="flex flex-col gap-[7px]">
      <label id="contributors-label" className="text-sm leading-[normal]">
        Contributeurs
      </label>
      {selected.map((user) => (
        <input
          key={user.id}
          type="hidden"
          name="contributors"
          value={user.email}
        />
      ))}
      <button
        type="button"
        disabled={disabled}
        aria-labelledby="contributors-label contributors-value"
        aria-expanded={open}
        aria-controls="contributors-options"
        aria-describedby={error ? "contributors-error" : undefined}
        onClick={() => setOpen(!open)}
        className="flex min-h-[53px] w-full cursor-pointer items-center justify-between gap-3 rounded border border-line bg-white px-[17px] py-3 text-left disabled:cursor-wait"
      >
        <span id="contributors-value" className="text-xs text-project-muted">
          {selected.length
            ? `${selected.length} collaborateur${selected.length > 1 ? "s" : ""} sélectionné${selected.length > 1 ? "s" : ""}`
            : "Choisir un ou plusieurs collaborateurs"}
        </span>
        <Image
          src="/images/chevron.svg"
          alt=""
          width={16.7071}
          height={9.06066}
          className={open ? "shrink-0" : "shrink-0 rotate-180"}
        />
      </button>
      <div
        id="contributors-options"
        hidden={!open}
        className="rounded border border-line p-3"
      >
        <label htmlFor="contributor-search" className="text-xs text-muted">
          Rechercher par nom ou email (2 caractères minimum)
        </label>
        <input
          ref={input}
          id="contributor-search"
          type="search"
          value={query}
          disabled={disabled}
          onChange={(event) => setQuery(event.target.value)}
          className="mt-2 h-11 w-full rounded border border-line px-3 text-sm"
          autoComplete="off"
        />
        <div role="status" className="mt-2 text-sm text-muted">
          {searching
            ? "Recherche…"
            : query.trim().length < 2
              ? ""
              : result.message ||
                (result.users.length ? "" : "Aucun collaborateur trouvé.")}
        </div>
        {!searching && query.trim().length >= 2 && (
          <ul className="max-h-40 overflow-auto">
            {result.users.map((user) => (
              <li key={user.id}>
                <label className="flex min-h-11 cursor-pointer items-center gap-3 py-2 text-sm">
                  <input
                    type="checkbox"
                    disabled={disabled}
                    checked={selected.some((item) => item.id === user.id)}
                    onChange={(event) =>
                      onChange(
                        event.target.checked
                          ? [...selected, user]
                          : selected.filter((item) => item.id !== user.id),
                      )
                    }
                    className="size-4 shrink-0 accent-brand"
                  />
                  <span className="min-w-0 wrap-break-word">
                    {user.name && <span className="block">{user.name}</span>}
                    <span className="text-xs text-muted">{user.email}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </div>
      {selected.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {selected.map((user) => (
            <li
              key={user.id}
              className="flex max-w-full items-center gap-2 rounded bg-brand-soft pl-3 text-xs"
            >
              <span className="min-w-0 wrap-break-word">
                {user.name || user.email}
              </span>
              <button
                type="button"
                disabled={disabled}
                onClick={() =>
                  onChange(selected.filter((item) => item.id !== user.id))
                }
                aria-label={`Retirer ${user.name || user.email}`}
                className="flex size-11 shrink-0 cursor-pointer items-center justify-center"
              >
                <Image
                  src="/images/close.svg"
                  alt=""
                  width={14.334}
                  height={14.334}
                />
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && (
        <p id="contributors-error" className="text-sm text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
