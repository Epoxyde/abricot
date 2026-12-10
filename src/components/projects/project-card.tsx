import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects/types";
import { userInitials } from "@/lib/users";

export function ProjectCard({ project }: { project: Project }) {
  const completed = project.completedTasks;
  const progress =
    completed === null
      ? null
      : project.totalTasks
        ? Math.round((completed / project.totalTasks) * 100)
        : 0;
  const members = project.members.slice(0, 3);
  return (
    <article className="relative flex h-full min-h-[351px] flex-col gap-14 rounded-[10px] border border-line bg-white px-6 py-[30px] transition-shadow hover:shadow-md sm:px-[34px]">
      <div>
        <h2 className="font-heading text-lg leading-[normal] font-semibold text-heading">
          <Link
            href={`/projets/${encodeURIComponent(project.id)}`}
            className="wrap-break-word after:absolute after:inset-0 after:rounded-[10px]"
          >
            {project.name}
          </Link>
        </h2>
        <p
          className="mt-2 line-clamp-2 min-h-[34px] text-sm leading-[normal] wrap-break-word text-project-muted"
          title={project.description || undefined}
        >
          {project.description || "Aucune description."}
        </p>
      </div>
      <div className="mt-auto">
        <div className="mb-4 flex justify-between gap-2 text-xs leading-[normal]">
          <span className="text-project-muted">Progression</span>
          <span>{progress === null ? "Indisponible" : `${progress}%`}</span>
        </div>
        {progress !== null ? (
          <div
            role="progressbar"
            aria-label={`Progression de ${project.name}`}
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-[7px] overflow-hidden rounded-full bg-line"
          >
            <div
              className="h-full rounded-full bg-brand"
              style={{ width: `${progress}%` }}
            />
          </div>
        ) : (
          <div className="h-[7px] rounded-full bg-line" />
        )}
        <p className="mt-2 text-[10px] leading-[normal] text-project-muted">
          {completed === null
            ? "Progression temporairement indisponible"
            : `${completed}/${project.totalTasks} tâches terminées`}
        </p>
      </div>
      <div>
        <p className="mb-[15px] flex items-center gap-2 text-[10px] leading-[normal] text-project-muted">
          <Image src="/images/team.svg" alt="" width={11.579} height={11} />
          Équipe ({project.members.length + 1})
        </p>
        <div className="flex flex-wrap items-center gap-1">
          <span
            title={project.owner.name || project.owner.email}
            className="flex size-[27px] shrink-0 items-center justify-center rounded-full bg-brand-soft text-[10px] tracking-[0.2px]"
            aria-label={`Propriétaire : ${project.owner.name || project.owner.email}`}
          >
            {userInitials(project.owner)}
          </span>
          <span className="rounded-full bg-brand-soft px-4 py-1 text-sm leading-[normal] text-brand">
            Propriétaire
          </span>
          <div className="flex -space-x-2">
            {members.map((user) => (
              <span
                key={user.id}
                title={user.name || user.email}
                aria-label={`Contributeur : ${user.name || user.email}`}
                className="flex size-[27px] shrink-0 items-center justify-center rounded-full border border-white bg-line text-[10px] tracking-[0.2px]"
              >
                {userInitials(user)}
              </span>
            ))}
          </div>
          {project.members.length > members.length && (
            <span className="text-xs text-muted">
              +{project.members.length - members.length}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
