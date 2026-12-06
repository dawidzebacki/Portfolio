import type { Metadata } from "next";
import { getProfile } from "@content/profile";
import { videos } from "@content/videos";
import { LiteYouTube } from "@/components/lite-youtube";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { languageAlternates, localePath } from "@/lib/i18n/paths";
import { resolveLocale } from "@/lib/i18n/params";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const dict = dictionaries[locale].videosPage;
  return {
    title: dict.title,
    description: dict.description,
    alternates: {
      canonical: localePath(locale, "videos"),
      languages: languageAlternates("videos"),
    },
  };
}

export default async function VideosPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = dictionaries[locale].videosPage;
  const profile = getProfile(locale);
  const sorted = [...videos].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  return (
    <div className="max-w-content mx-auto px-4 pt-14 pb-16">
      <h1 className="text-display mb-3 font-medium">{dict.title}</h1>
      <p className="text-lede text-subtle mb-10">{dict.lede}</p>
      {sorted.length === 0 ? (
        <p>
          {dict.empty}{" "}
          <a
            href={profile.socials.youtube}
            className="text-accent-text underline underline-offset-4"
          >
            YouTube
          </a>
          .
        </p>
      ) : (
        <ul className="grid gap-10">
          {sorted.map((v) => (
            <li key={v.youtubeId}>
              <LiteYouTube
                id={v.youtubeId}
                title={v.title}
                playLabel={dict.play}
              />
              <h2 className="text-title mt-3 font-medium">{v.title}</h2>
              <p className="text-label text-subtle font-mono">
                {v.publishedAt}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
