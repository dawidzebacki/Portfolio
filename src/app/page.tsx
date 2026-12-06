import Link from "next/link";
import { home } from "@content/home";
import { profile } from "@content/profile";
import { videos } from "@content/videos";
import { Hero } from "@/components/hero";
import { LiteYouTube } from "@/components/lite-youtube";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { getProjects } from "@/lib/content/projects";
import { personJsonLd, toJsonLd } from "@/lib/json-ld";

export default async function Home() {
  const featured = (await getProjects()).filter((p) => p.meta.featured);
  const bestVideo = videos.find((v) => v.featured);
  const latest = [...videos]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(personJsonLd) }}
      />
      <Hero />

      <Section id="fit" label="where i fit">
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
                  href={item.proof.href}
                  className="text-accent-text underline-offset-4 hover:underline"
                >
                  → {item.proof.label}
                </Link>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="projects" label="selected projects">
        <ul>
          {featured.map(({ meta }, i) => (
            <ProjectCard key={meta.slug} project={meta} index={i} />
          ))}
        </ul>
        <p className="text-label mt-6 font-mono">
          <Link
            href="/projects"
            className="text-accent-text underline-offset-4 hover:underline"
          >
            all projects →
          </Link>
        </p>
      </Section>

      <Section id="agents" label="how i work with agents">
        <p>{home.agentsParagraph}</p>
        {bestVideo ? (
          <div className="mt-6">
            <LiteYouTube id={bestVideo.youtubeId} title={bestVideo.title} />
          </div>
        ) : null}
      </Section>

      {latest.length > 0 ? (
        <Section id="episodes" label="latest episodes">
          <ul className="grid gap-6 sm:grid-cols-3">
            {latest.map((v) => (
              <li key={v.youtubeId}>
                <LiteYouTube id={v.youtubeId} title={v.title} />
                <p className="mt-2 text-base leading-snug">{v.title}</p>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section id="learning" label="currently learning">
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

      <Section id="companies" label="for companies">
        <p className="mb-4">
          Not hiring a developer? I also help companies without an IT department
          in Poland put AI to work in everyday processes, from the first
          conversation to rollout.
        </p>
        <p className="text-label font-mono">
          <Link
            href="/wdrozenia-ai"
            lang="pl"
            className="text-accent-text underline-offset-4 hover:underline"
          >
            → Wdrożenia AI w firmach (po polsku)
          </Link>
        </p>
      </Section>

      <Section id="contact" label="contact">
        <p className="mb-4">
          The quickest way is e-mail. I reply to recruiters and to people with
          interesting problems.
        </p>
        <ul className="text-label flex flex-wrap gap-x-6 gap-y-2 font-mono">
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="text-accent-text underline underline-offset-4"
            >
              {profile.email}
            </a>
          </li>
          <li>
            <a
              href={profile.socials.linkedin}
              className="underline underline-offset-4"
              rel="me noopener"
            >
              linkedin
            </a>
          </li>
          <li>
            <a
              href={profile.socials.github}
              className="underline underline-offset-4"
              rel="me noopener"
            >
              github
            </a>
          </li>
          <li>
            <a
              href={profile.socials.youtube}
              className="underline underline-offset-4"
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
