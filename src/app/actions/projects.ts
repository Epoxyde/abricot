"use server";

import { revalidatePath } from "next/cache";
import { ApiError } from "@/lib/api";
import {
  authenticatedRequest,
  readUser,
  requireUser,
} from "@/lib/auth/session";
import { record } from "@/lib/projects/data";
import type { ProjectFormState, UserSearchState } from "@/lib/projects/types";

export async function searchContributors(
  query: string,
): Promise<UserSearchState> {
  if (typeof query !== "string" || query.trim().length < 2)
    return { users: [] };
  try {
    const user = await requireUser();
    const data = record(
      await authenticatedRequest(
        `/users/search?query=${encodeURIComponent(query.trim())}`,
      ),
    );
    if (!Array.isArray(data.users)) throw new ApiError(502);
    return {
      users: data.users
        .map((user) => readUser({ user }))
        .filter((candidate) => candidate.id !== user.id),
    };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { users: [], message: "La recherche est indisponible. Réessayez." };
  }
}

export async function createProject(
  _previous: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  const field = (key: string) =>
    typeof formData.get(key) === "string"
      ? (formData.get(key) as string).trim()
      : "";
  const name = field("name");
  const description = field("description");
  const rawContributors = formData.getAll("contributors");
  const errors: NonNullable<ProjectFormState["errors"]> = {};
  if (name.length < 2 || name.length > 100)
    errors.name = "Le titre doit contenir entre 2 et 100 caractères.";
  if (!description || description.length > 500)
    errors.description = "Saisissez une description de 1 à 500 caractères.";
  if (
    rawContributors.some(
      (email) =>
        typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
    )
  )
    errors.contributors =
      "Sélectionnez des collaborateurs dans les résultats de recherche.";
  if (Object.keys(errors).length)
    return { errors, message: "Vérifiez les champs indiqués." };
  const contributors = [
    ...new Set(
      (rawContributors as string[]).map((email) => email.toLowerCase()),
    ),
  ];

  try {
    const user = await requireUser();
    // L'API ignore silencieusement les emails inconnus : les vérifier avant de créer.
    for (const email of contributors) {
      const data = record(
        await authenticatedRequest(
          `/users/search?query=${encodeURIComponent(email)}`,
        ),
      );
      if (
        !Array.isArray(data.users) ||
        !data.users.some(
          (candidate) =>
            readUser({ user: candidate }).email.toLowerCase() === email,
        )
      ) {
        return {
          errors: {
            contributors:
              "Un collaborateur n’est plus disponible. Retirez-le et relancez la recherche.",
          },
          message: "Vérifiez les contributeurs.",
        };
      }
    }
    const data = record(
      await authenticatedRequest("/projects", {
        method: "POST",
        body: JSON.stringify({
          name,
          description,
          contributors: contributors.filter(
            (email) => email !== user.email.toLowerCase(),
          ),
        }),
      }),
    );
    const project = record(data.project);
    if (typeof project.id !== "string") throw new ApiError(502);
    revalidatePath("/projets");
    return { createdId: project.id };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return {
      message:
        error.status === 400
          ? "Les informations ont été refusées. Vérifiez les champs du projet."
          : "Impossible de confirmer la création du projet. Vérifiez la liste avant de réessayer.",
    };
  }
}
