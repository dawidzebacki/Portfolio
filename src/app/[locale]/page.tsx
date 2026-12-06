import type { Metadata } from "next";
import Link from "next/link";
import { getHome } from "@content/home";
import { getProfile } from "@content/profile";
import { videos } from "@content/videos";
import { Hero } from "@/components/hero";
import { LiteYouTube } from "@/components/lite-youtube";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { getProjects } from "@/lib/content/projects";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { languageAlternates, localePath } from "@/lib/i18n/paths";
import { resolveLocale } from "@/lib/i18n/params";
import { personJsonLd, toJsonLd } from "@/lib/json-ld";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return {
    alternates: {
      canonical: localePath(locale, "home"),
      languages: languageAlternates("home"),
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = dictionaries[locale];
  const home = getHome(locale);
  const profile = getProfile(locale);
  const featured = (await getProjects(locale)).filter((p) => p.meta.featured);
  const bestVideo = videos.find((v) => v.featured);
  const latest = [...videos]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(personJsonLd(locale)) }}
      />
      <Hero locale={locale} />

      <Section id="fit" label={dict.sections.fit}>
        <ul>
          {home.fit.map((item) => (
            <li
              key={item.id}
              className="border-border border-t py-5 first:border-t-0 first:pt-0"
            >
              <h3 className="text-title font-medium tracking-tight">
                {item.title}
              </h3>
              <p className="text-subtle mt-1">{item.text}</p>
              <p className="text-label mt-2 font-mono">
                <Link
                  href={localePath(locale, item.proof.route, item.proof.slug)}
                  className="text-accent-text underline-offset-4 hover:underline"
                >
                  → {item.proof.label}
                </Link>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="projects" label={dict.sections.projects}>
        <ul>
          {featured.map(({ meta }, i) => (
            <ProjectCard
              key={meta.slug}
              project={meta}
              index={i}
              locale={locale}
            />
          ))}
        </ul>
        <p className="text-label mt-6 font-mono">
          <Link
            href={localePath(locale, "projects")}
            className="text-accent-text underline-offset-4 hover:underline"
          >
            {dict.sections.allProjects} →
          </Link>
        </p>
      </Section>

      <Section id="agents" label={dict.sections.agents}>
        <p>{home.agentsParagraph}</p>
        {bestVideo ? (
          <div className="mt-6">
            <LiteYouTube
              id={bestVideo.youtubeId}
              title={bestVideo.title}
              playLabel={dict.videosPage.play}
            />
          </div>
        ) : null}
      </Section>

      {latest.length > 0 ? (
        <Section id="episodes" label={dict.sections.episodes}>
          <ul className="grid gap-6 sm:grid-cols-3">
            {latest.map((v) => (
              <li key={v.youtubeId}>
                <LiteYouTube
                  id={v.youtubeId}
                  title={v.title}
                  playLabel={dict.videosPage.play}
                />
                <p className="mt-2 text-base leading-snug">{v.title}</p>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section id="learning" label={dict.sections.learning}>
        <ul className="text-label flex flex-wrap gap-2 font-mono">
          {home.learning.map((item) => (
            <li
              key={item}
              className="border-control rounded-sm border px-3 py-1.5"
            >
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="companies" label={dict.sections.companies}>
        <p className="mb-4">{dict.home.companiesText}</p>
        <p className="text-label font-mono">
          <Link
            href={localePath(locale, "business")}
            className="text-accent-text underline-offset-4 hover:underline"
          >
            → {dict.home.companiesLink}
          </Link>
        </p>
      </Section>

      <Section id="contact" label={dict.sections.contact}>
        <p className="mb-4">{dict.home.contactText}</p>
        <ul className="text-label flex flex-wrap gap-x-6 gap-y-2 font-mono">
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="text-accent-text inline-block py-2 underline underline-offset-4"
            >
              {profile.email}
            </a>
          </li>
          <li>
            <a
              href={profile.socials.linkedin}
              className="inline-block py-2 underline underline-offset-4"
              rel="me noopener"
            >
              linkedin
            </a>
          </li>
          <li>
            <a
              href={profile.socials.github}
              className="inline-block py-2 underline underline-offset-4"
              rel="me noopener"
            >
              github
            </a>
          </li>
          <li>
            <a
              href={profile.socials.youtube}
              className="inline-block py-2 underline underline-offset-4"
              rel="me noopener"
            >
              youtube
            </a>
          </li>
        </ul>
      </Section>
    </>
  );
}
