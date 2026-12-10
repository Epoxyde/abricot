import "server-only";
import { ApiError } from "@/lib/api";
import { authenticatedRequest, readUser } from "@/lib/auth/session";
import type { Project } from "./types";

export function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new ApiError(502);
  return value as Record<string, unknown>;
}

function parseProject(value: unknown): Project {
  const data = record(value);
  const count = record(data._count);
  if (
    typeof data.id !== "string" ||
    typeof data.name !== "string" ||
    (data.description !== null && typeof data.description !== "string") ||
    !Array.isArray(data.members) ||
    !Number.isInteger(count.tasks) ||
    (count.tasks as number) < 0
  )
    throw new ApiError(502);
  const owner = readUser({ user: data.owner });
  const members = data.members.map((member) => readUser(record(member)));
  return {
    id: data.id,
    name: data.name,
    description: data.description,
    owner,
    members: [
      ...new Map(
        members
          .filter((member) => member.id !== owner.id)
          .map((member) => [member.id, member]),
      ).values(),
    ],
    totalTasks: count.tasks as number,
    completedTasks: 0,
  };
}

export async function getProjects(): Promise<Project[]> {
  const data = record(await authenticatedRequest("/projects"));
  if (!Array.isArray(data.projects)) throw new ApiError(502);
  const projects = data.projects.map(parseProject);
  // L'API liste les totaux, sans compteur DONE. Limiter les appels simultanés à quatre.
  for (let index = 0; index < projects.length; index += 4) {
    await Promise.all(
      projects.slice(index, index + 4).map(async (project) => {
        if (project.totalTasks === 0) return;
        try {
          const data = record(
            await authenticatedRequest(
              `/projects/${encodeURIComponent(project.id)}/tasks`,
            ),
          );
          if (!Array.isArray(data.tasks)) throw new ApiError(502);
          const tasks = data.tasks.map(record);
          if (
            tasks.some(
              (task) =>
                !["TODO", "IN_PROGRESS", "DONE", "CANCELLED"].includes(
                  String(task.status),
                ),
            )
          )
            throw new ApiError(502);
          project.totalTasks = tasks.length;
          project.completedTasks = tasks.filter(
            (task) => task.status === "DONE",
          ).length;
        } catch (error) {
          if (!(error instanceof ApiError)) throw error;
          project.completedTasks = null;
        }
      }),
    );
  }
  return projects;
}
