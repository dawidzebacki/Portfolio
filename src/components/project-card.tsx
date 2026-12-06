import Link from "next/link";
import type { Project } from "@/lib/content/schemas";
import type { Locale } from "@/lib/i18n/config";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { localePath } from "@/lib/i18n/paths";

// Projects are the evidence, so they get their own, larger treatment: a big
// serif title, the summary beside it on wide screens, and the stack as a
// plain line. Status shows only when it is not "live" (it would add nothing).
export function ProjectCard({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const status = dictionaries[locale].status;
  return (
    <li className="border-border group relative border-t py-8 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] md:gap-x-10">
      <h3 className="text-display font-medium tracking-tight">
        <Link
          href={localePath(locale, "projects", project.slug)}
          className="group-hover:underline group-hover:decoration-[var(--accent)] group-hover:decoration-2 group-hover:underline-offset-8 after:absolute after:inset-0"
        >
          {project.title}
        </Link>
      </h3>
      <div className="mt-3 md:mt-2">
        <p className="text-subtle">{project.summary}</p>
        <p className="text-label text-subtle mt-3 font-mono">
          {project.stack.slice(0, 5).join(" · ")}
          {project.status !== "live" ? ` · ${status[project.status]}` : ""}
        </p>
      </div>
    </li>
  );
}
