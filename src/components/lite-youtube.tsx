"use client";

import Image from "next/image";
import { useState } from "react";

// Thumbnail first; the iframe (and YouTube's JS) loads only after a click.
export function LiteYouTube({
  id,
  title,
  playLabel,
}: {
  id: string;
  title: string;
  playLabel: string;
}) {
  const [active, setActive] = useState(false);

  return (
    <div className="bg-muted relative aspect-video w-full overflow-hidden rounded-sm">
      {active ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          aria-label={`${playLabel}: ${title}`}
          className="group absolute inset-0 h-full w-full"
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            fill
            sizes="(min-width: 42rem) 42rem, 100vw"
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="bg-accent-text text-on-accent absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xl group-hover:opacity-90"
          >
            ▶
          </span>
        </button>
      )}
    </div>
  );
}
