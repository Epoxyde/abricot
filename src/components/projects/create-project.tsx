"use client";

import Image from "next/image";
import {
  useActionState,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createProject } from "@/app/actions/projects";
import type { ProjectFormState } from "@/lib/projects/types";
import type { User } from "@/lib/auth/types";
import { ContributorPicker } from "./contributor-picker";

function ProjectDialog({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [contributors, setContributors] = useState<User[]>([]);
  const [state, action, pending] = useActionState<ProjectFormState, FormData>(
    createProject,
    {},
  );

  useEffect(() => {
    const element = dialog.current;
    const overflow = document.body.style.overflow;
    element?.showModal();
    element?.querySelector<HTMLInputElement>("#project-name")?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = overflow;
    };
  }, []);
  useEffect(() => {
    if (state.createdId) onCreated();
    else if (state.message) feedback.current?.focus();
  }, [state, onCreated]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="create-project-title"
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      onCancel={(event) => {
        if (pending) event.preventDefault();
      }}
      onClick={(event) => {
        if (pending || event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        )
          dialog.current?.close();
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[598px] overflow-y-auto rounded-[10px] bg-white px-6 py-16 text-ink shadow-xl backdrop:bg-black/40 sm:px-[73px] sm:py-[79px]"
    >
      <button
        type="button"
        onClick={() => dialog.current?.close()}
        disabled={pending}
        aria-label="Fermer la création du projet"
        className="absolute top-[22px] right-[23px] flex size-11 cursor-pointer items-center justify-center rounded disabled:cursor-wait"
      >
        <Image src="/images/close.svg" alt="" width={14.334} height={14.334} />
      </button>
      <h2
        id="create-project-title"
        className="mb-10 font-heading text-2xl leading-[normal] font-semibold text-heading"
      >
        Créer un projet
      </h2>
      <form action={action} noValidate aria-busy={pending}>
        {state.message && (
          <div
            ref={feedback}
            tabIndex={-1}
            role="alert"
            className="mb-6 rounded border border-red-700 bg-red-50 p-3 text-sm text-red-800"
          >
            {state.message}
          </div>
        )}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-[7px]">
            <label htmlFor="project-name" className="text-sm leading-[normal]">
              Titre<span aria-hidden="true">*</span>
            </label>
            <input
              id="project-name"
              name="name"
              autoFocus
              required
              maxLength={100}
              value={name}
              onChange={(event) => setName(event.target.value)}
              readOnly={pending}
              aria-invalid={Boolean(state.errors?.name)}
              aria-describedby={
                state.errors?.name ? "project-name-error" : undefined
              }
              className="h-[53px] w-full rounded border border-line bg-white px-[17px] text-base aria-invalid:border-red-700"
            />
            {state.errors?.name && (
              <p id="project-name-error" className="text-sm text-red-800">
                {state.errors.name}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-[7px]">
            <label
              htmlFor="project-description"
              className="text-sm leading-[normal]"
            >
              Description<span aria-hidden="true">*</span>
            </label>
            <textarea
              id="project-description"
              name="description"
              required
              maxLength={500}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              readOnly={pending}
              aria-invalid={Boolean(state.errors?.description)}
              aria-describedby={
                state.errors?.description
                  ? "project-description-error"
                  : undefined
              }
              className="min-h-[53px] w-full resize-y rounded border border-line bg-white px-[17px] py-3 text-base aria-invalid:border-red-700"
              rows={1}
            />
            {state.errors?.description && (
              <p
                id="project-description-error"
                className="text-sm text-red-800"
              >
                {state.errors.description}
              </p>
            )}
          </div>
          <ContributorPicker
            selected={contributors}
            onChange={setContributors}
            disabled={pending}
            error={state.errors?.contributors}
          />
        </div>
        <button
          type="submit"
          disabled={pending || !name.trim() || !description.trim()}
          className="mt-14 min-h-[50px] cursor-pointer rounded-[10px] bg-heading px-6 py-[13px] text-base text-white transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:bg-line disabled:text-gray-400"
        >
          {pending ? "Création…" : "Ajouter un projet"}
        </button>
      </form>
    </dialog>
  );
}

export function CreateProject() {
  const [open, setOpen] = useState(false);
  const [created, setCreated] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setOpen(false);
    trigger.current?.focus();
  }, []);
  const onCreated = useCallback(() => {
    setCreated(true);
    close();
  }, [close]);
  return (
    <div>
      <button
        ref={trigger}
        type="button"
        onClick={() => {
          setCreated(false);
          setOpen(true);
        }}
        aria-haspopup="dialog"
        className="min-h-[50px] cursor-pointer rounded-[10px] bg-heading px-6 py-[13px] text-base text-white transition-colors hover:bg-ink"
      >
        + Créer un projet
      </button>
      <p role="status" className="sr-only">
        {created ? "Projet créé. La liste a été actualisée." : ""}
      </p>
      {open && <ProjectDialog onClose={close} onCreated={onCreated} />}
    </div>
  );
}
