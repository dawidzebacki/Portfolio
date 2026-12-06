import { readdir } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import type { ComponentType } from "react";
import type { Locale } from "@/lib/i18n/config";
import { projectSchema, type Project } from "./schemas";

const projectsDir = path.join(process.cwd(), "content", "projects");

export type LoadedProject = {
  meta: Project;
  Content: ComponentType;
};

export async function getProjectSlugs(locale: Locale): Promise<string[]> {
  "use cache";
  cacheLife("max");
  const files = await readdir(path.join(projectsDir, locale));
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

/** Returns null when there is no such file; throws when the frontmatter is invalid. */
export async function getProject(
  locale: Locale,
  slug: string,
): Promise<LoadedProject | null> {
  if (!(await getProjectSlugs(locale)).includes(slug)) return null;

  const mod = await import(`../../../content/projects/${locale}/${slug}.mdx`);
  const meta = projectSchema.parse(mod.frontmatter);
  if (meta.slug !== slug) {
    throw new Error(
      `content/projects/${locale}/${slug}.mdx: frontmatter slug "${meta.slug}" must match the file name`,
    );
  }
  return { meta, Content: mod.default };
}

/** All projects of a language, sorted by `order`. */
export async function getProjects(locale: Locale): Promise<LoadedProject[]> {
  const slugs = await getProjectSlugs(locale);
  const projects = await Promise.all(slugs.map((s) => getProject(locale, s)));
  return projects
    .filter((p): p is LoadedProject => p !== null)
    .sort((a, b) => a.meta.order - b.meta.order);
}
