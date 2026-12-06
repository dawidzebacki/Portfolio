import type { Metadata } from "next";
import { videos } from "@content/videos";
import { profile } from "@content/profile";
import { LiteYouTube } from "@/components/lite-youtube";

export const metadata: Metadata = {
  title: "Videos",
  description: "Episodes of Człowiek in the Loop: AI and working with agents.",
  alternates: { canonical: "/videos" },
};

export default function VideosPage() {
  const sorted = [...videos].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  return (
    <div className="max-w-content mx-auto px-4 pt-14 pb-16">
      <h1 className="text-display mb-3 font-medium">Videos</h1>
      <p className="text-lede text-subtle mb-10">
        Człowiek in the Loop: AI and working with agents (in Polish).
      </p>
      {sorted.length === 0 ? (
        <p>
          No episodes are listed here yet. The channel is on{" "}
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
              <LiteYouTube id={v.youtubeId} title={v.title} />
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
