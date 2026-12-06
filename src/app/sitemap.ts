import type { MetadataRoute } from "next";
import { getProjectSlugs } from "@/lib/content/projects";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getProjectSlugs();
  const paths = [
    "",
    "/projects",
    "/videos",
    "/wdrozenia-ai",
    ...slugs.map((s) => `/projects/${s}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
