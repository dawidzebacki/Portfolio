import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { getProjects } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies: problem, my role, key decisions and results.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <div className="max-w-content mx-auto px-4 pt-14 pb-16">
      <h1 className="text-display mb-3 font-medium">Projects</h1>
      <p className="text-lede text-subtle mb-10">
        Problem, my role, key decisions, results.
      </p>
      <ul>
        {projects.map(({ meta }, i) => (
          <ProjectCard key={meta.slug} project={meta} index={i} />
        ))}
      </ul>
    </div>
  );
}
