import type { Metadata } from "next";
import { PageHeading } from "@/components/ui/page-heading";
import { CreateProject } from "@/components/projects/create-project";
import { ProjectCard } from "@/components/projects/project-card";
import { getProjects } from "@/lib/projects/data";
import { requireUser } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Mes projets" };

export default async function ProjectsPage() {
  await requireUser();
  const projects = await getProjects();
  return (
    <div className="mx-auto max-w-[1166px] md:-mt-2">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
        <PageHeading
          title="Mes projets"
          description="Gérez vos projets"
          className="[&_p]:leading-[normal]"
        />
        <CreateProject />
      </div>
      {projects.length ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <section className="rounded-[10px] border border-line bg-white px-6 py-12 text-center">
          <h2 className="font-heading text-lg font-semibold">
            Aucun projet pour le moment
          </h2>
          <p className="mt-3 text-muted">
            Créez votre premier projet ou rejoignez celui d’un collaborateur.
          </p>
        </section>
      )}
    </div>
  );
}
