import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjectSlugs } from "@/lib/content/projects";
import { locales } from "@/lib/i18n/config";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { languageAlternates, localePath } from "@/lib/i18n/paths";
import { resolveLocale } from "@/lib/i18n/params";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const perLocale = await Promise.all(
    locales.map(async (locale) =>
      (await getProjectSlugs(locale)).map((slug) => ({ locale, slug })),
    ),
  );
  return perLocale.flat();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const project = await getProject(locale, slug);
  if (!project) return {};
  return {
    title: project.meta.title,
    description: project.meta.summary,
    alternates: {
      canonical: localePath(locale, "projects", slug),
      languages: languageAlternates("projects", slug),
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const project = await getProject(locale, slug);
  if (!project) notFound();

  const dict = dictionaries[locale];
  const t = dict.projectPage;
  const { meta, Content } = project;
  const links = [
    meta.links.demo && { label: t.demo, href: meta.links.demo },
    meta.links.repo && { label: t.repo, href: meta.links.repo },
    meta.links.video && { label: t.video, href: meta.links.video },
  ].filter((l): l is { label: string; href: string } => Boolean(l));

  return (
    <article className="max-w-page mx-auto px-4 pt-10 pb-20">
      <div className="max-w-content">
        <p className="text-label mb-8 font-mono">
          <Link
            href={localePath(locale, "projects")}
            className="text-subtle hover:underline"
          >
            {t.back}
          </Link>
        </p>
        <h1 className="text-display mb-4 font-medium">{meta.title}</h1>
        <p className="text-lede text-subtle mb-8">{meta.summary}</p>

        <dl className="text-label border-border grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-y py-4 font-mono">
          <dt className="text-subtle">{t.role}</dt>
          <dd>{meta.role}</dd>
          <dt className="text-subtle">{t.period}</dt>
          <dd>{meta.period}</dd>
          <dt className="text-subtle">{t.status}</dt>
          <dd>{dict.status[meta.status]}</dd>
          <dt className="text-subtle">{t.stack}</dt>
          <dd>{meta.stack.join(" · ")}</dd>
          {links.length > 0 ? (
            <>
              <dt className="text-subtle">{t.links}</dt>
              <dd className="flex flex-wrap gap-x-4">
                {links.map((l) => (
                  <a key={l.href} href={l.href} className="link">
                    {l.label}
                  </a>
                ))}
              </dd>
            </>
          ) : null}
        </dl>

        <Content />
      </div>
    </article>
  );
}
