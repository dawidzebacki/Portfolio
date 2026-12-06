import { readdir } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import type { ComponentType } from "react";
import { projectSchema, type Project } from "./schemas";

const projectsDir = path.join(process.cwd(), "content", "projects");

export type LoadedProject = {
  meta: Project;
  Content: ComponentType;
};

export async function getProjectSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("max");
  const files = await readdir(projectsDir);
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

/** Returns null when there is no such file; throws when the frontmatter is invalid. */
export async function getProject(slug: string): Promise<LoadedProject | null> {
  if (!(await getProjectSlugs()).includes(slug)) return null;

  const mod = await import(`../../../content/projects/${slug}.mdx`);
  const meta = projectSchema.parse(mod.frontmatter);
  if (meta.slug !== slug) {
    throw new Error(
      `content/projects/${slug}.mdx: frontmatter slug "${meta.slug}" must match the file name`,
    );
  }
  return { meta, Content: mod.default };
}

/** All projects sorted by `order`. */
export async function getProjects(): Promise<LoadedProject[]> {
  const slugs = await getProjectSlugs();
  const projects = await Promise.all(slugs.map((slug) => getProject(slug)));
  return projects
    .filter((p): p is LoadedProject => p !== null)
    .sort((a, b) => a.meta.order - b.meta.order);
}
