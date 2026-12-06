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

      <Section id="fit" label={dict.sections.fit} wide gap="lg">
        <ul>
          {home.fit.map((item) => (
            <li
              key={item.id}
              className="border-border border-t py-6 md:grid md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-8"
            >
              <h3 className="text-title font-medium tracking-tight">
                {item.title}
              </h3>
              <div className="max-w-content mt-1 md:mt-0">
                <p className="text-subtle">{item.text}</p>
                <p className="text-label mt-3 font-mono">
                  <Link
                    href={localePath(locale, item.proof.route, item.proof.slug)}
                    className="link text-foreground inline-block py-1.5"
                  >
                    → {item.proof.label}
                  </Link>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="projects" label={dict.sections.projects} wide gap="lg">
        <ul>
          {featured.map(({ meta }) => (
            <ProjectCard key={meta.slug} project={meta} locale={locale} />
          ))}
        </ul>
        <p className="text-label mt-6 font-mono">
          <Link
            href={localePath(locale, "projects")}
            className="link text-foreground inline-block py-1.5"
          >
            {dict.sections.allProjects} →
          </Link>
        </p>
      </Section>

      <Section id="agents" label={dict.sections.agents} gap="sm">
        <p>{home.agentsParagraph}</p>
        <p className="text-subtle mt-4">
          {dict.home.learningLead} {home.learning.join(", ")}.
        </p>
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
        <Section id="episodes" label={dict.sections.episodes} wide>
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

      <Section id="companies" label={dict.sections.companies} band>
        <p className="mb-4">{dict.home.companiesText}</p>
        <p className="text-label font-mono">
          <Link
            href={localePath(locale, "business")}
            className="link text-foreground inline-block py-1.5"
          >
            → {dict.home.companiesLink}
          </Link>
        </p>
      </Section>

      <Section id="contact" label={dict.sections.contact} wide gap="lg">
        <p className="text-subtle max-w-content mb-4">
          {dict.home.contactText}
        </p>
        <p className="mb-6">
          <a
            href={`mailto:${profile.email}`}
            className="link text-[clamp(1.2rem,5.4vw,3.25rem)] font-medium tracking-tight [overflow-wrap:anywhere]"
          >
            {profile.email}
          </a>
        </p>
        <ul className="text-label flex flex-wrap gap-x-6 font-mono">
          {(["linkedin", "github", "youtube"] as const).map((name) => (
            <li key={name}>
              <a
                href={profile.socials[name]}
                className="link inline-block py-2"
                rel="me noopener"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
