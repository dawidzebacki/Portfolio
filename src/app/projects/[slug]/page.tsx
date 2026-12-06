import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjectSlugs } from "@/lib/content/projects";

export async function generateStaticParams() {
  return (await getProjectSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: project.meta.title,
    description: project.meta.summary,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const { meta, Content } = project;
  const links = [
    meta.links.demo && { label: "live demo", href: meta.links.demo },
    meta.links.repo && { label: "source code", href: meta.links.repo },
    meta.links.video && { label: "video", href: meta.links.video },
  ].filter((l): l is { label: string; href: string } => Boolean(l));

  return (
    <article className="max-w-content mx-auto px-4 pt-10 pb-16">
      <p className="text-label mb-8 font-mono">
        <Link href="/projects" className="text-subtle hover:underline">
          ← projects
        </Link>
      </p>
      <h1 className="text-display mb-4 font-medium">{meta.title}</h1>
      <p className="text-lede text-subtle mb-8">{meta.summary}</p>

      <dl className="text-label border-border grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-y py-4 font-mono">
        <dt className="text-subtle">role</dt>
        <dd>{meta.role}</dd>
        <dt className="text-subtle">period</dt>
        <dd>{meta.period}</dd>
        <dt className="text-subtle">status</dt>
        <dd>{meta.status}</dd>
        <dt className="text-subtle">stack</dt>
        <dd>{meta.stack.join(" · ")}</dd>
        {links.length > 0 ? (
          <>
            <dt className="text-subtle">links</dt>
            <dd className="flex flex-wrap gap-x-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-accent-text underline underline-offset-4"
                >
                  {l.label}
                </a>
              ))}
            </dd>
          </>
        ) : null}
      </dl>

      <Content />
    </article>
  );
}
