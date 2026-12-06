import Link from "next/link";
import type { Project } from "@/lib/content/schemas";
import type { Locale } from "@/lib/i18n/config";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { localePath } from "@/lib/i18n/paths";

export function ProjectCard({
  project,
  index,
  locale,
}: {
  project: Project;
  index: number;
  locale: Locale;
}) {
  const statusLabel = dictionaries[locale].status;
  return (
    <li className="border-border group first:before:bg-accent relative grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-3 border-t py-5 pl-3 first:before:absolute first:before:inset-y-0 first:before:left-0 first:before:w-[3px]">
      <span className="text-label text-subtle font-mono">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="text-title font-medium tracking-tight">
          <Link
            href={localePath(locale, "projects", project.slug)}
            className="group-hover:underline after:absolute after:inset-0"
          >
            {project.title}
          </Link>
        </h3>
        <p className="text-subtle mt-1">{project.summary}</p>
        <p className="text-label text-subtle mt-2 font-mono">
          {project.stack.slice(0, 5).join(" · ")}
        </p>
      </div>
      <span className="text-label text-accent-text font-mono whitespace-nowrap">
        {statusLabel[project.status]}
      </span>
    </li>
  );
}
