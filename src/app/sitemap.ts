import type { MetadataRoute } from "next";
import { getProjectSlugs } from "@/lib/content/projects";
import { defaultLocale, locales } from "@/lib/i18n/config";
import { localePath, type Route } from "@/lib/i18n/paths";
import { site } from "@/lib/site";

type Page = { route: Route; slug?: string };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getProjectSlugs(defaultLocale);
  const pages: Page[] = [
    { route: "home" },
    { route: "projects" },
    { route: "videos" },
    { route: "business" },
    ...slugs.map((slug) => ({ route: "projects" as const, slug })),
  ];
  // One entry per language, each pointing at its translations (hreflang).
  return pages.flatMap(({ route, slug }) => {
    const languages = Object.fromEntries(
      locales.map((l) => [l, `${site.url}${localePath(l, route, slug)}`]),
    );
    return locales.map((l) => ({
      url: languages[l],
      alternates: { languages },
    }));
  });
}
