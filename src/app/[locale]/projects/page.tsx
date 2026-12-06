import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { getProjects } from "@/lib/content/projects";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { languageAlternates, localePath } from "@/lib/i18n/paths";
import { resolveLocale } from "@/lib/i18n/params";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const dict = dictionaries[locale].projectsPage;
  return {
    title: dict.title,
    description: dict.description,
    alternates: {
      canonical: localePath(locale, "projects"),
      languages: languageAlternates("projects"),
    },
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = dictionaries[locale].projectsPage;
  const projects = await getProjects(locale);
  return (
    <div className="max-w-content mx-auto px-4 pt-14 pb-16">
      <h1 className="text-display mb-3 font-medium">{dict.title}</h1>
      <p className="text-lede text-subtle mb-10">{dict.lede}</p>
      <ul>
        {projects.map(({ meta }, i) => (
          <ProjectCard
            key={meta.slug}
            project={meta}
            index={i}
            locale={locale}
          />
        ))}
      </ul>
    </div>
  );
}
