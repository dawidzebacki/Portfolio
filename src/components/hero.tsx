import { getHome } from "@content/home";
import { getProfile } from "@content/profile";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { localePath } from "@/lib/i18n/paths";
import { ButtonLink } from "./button-link";

// One continuous line that overshoots its start, like a reviewer circling a word.
const LOOP =
  "M14,36 C4,14 96,2 150,8 C206,14 214,46 140,56 C70,64 10,52 12,30 C14,14 70,4 120,6";
const ARROW = "M6,26 C6,12 14,6 28,4 M28,4 L21,2 M28,4 L24,10";

export function Hero({ locale }: { locale: Locale }) {
  const home = getHome(locale);
  const profile = getProfile(locale);
  const dict = dictionaries[locale];
  const cvHref = `mailto:${profile.email}?subject=${encodeURIComponent(dict.cvSubject)}`;
  return (
    <section
      aria-labelledby="hero-title"
      className="max-w-page mx-auto px-4 pt-14 pb-24 sm:pt-24"
    >
      <p className="text-label text-subtle mb-8 inline-flex items-center gap-2.5 font-mono">
        <svg
          viewBox="0 0 18 14"
          aria-hidden="true"
          className="h-3.5 w-[18px] flex-none overflow-visible"
        >
          <path
            d="M2,8 C4,9 6,11 7,12.5 C9,7 12,3 16,1"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {profile.availability}
      </p>
      <h1
        id="hero-title"
        className="text-hero mb-4 max-w-[13em] font-medium text-balance sm:mb-20"
      >
        {home.headline.before}
        <span className="relative inline-block whitespace-nowrap italic">
          {home.headline.loop}
          <svg
            viewBox="0 0 220 64"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute -top-[34%] -left-[15%] h-[164%] w-[134%] overflow-visible"
          >
            <path
              d={LOOP}
              pathLength={1}
              className="loop-draw"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span
            aria-hidden="true"
            className="note-in text-label text-accent-text absolute top-[122%] left-[6%] hidden items-start gap-1.5 font-mono font-normal tracking-normal whitespace-nowrap not-italic sm:flex"
          >
            <svg
              viewBox="0 0 34 30"
              className="-mt-1 h-[30px] w-[34px] flex-none overflow-visible"
            >
              <path
                d={ARROW}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {home.headline.note}
          </span>
        </span>
      </h1>
      <p
        aria-hidden="true"
        className="text-label text-accent-text mb-10 font-mono sm:hidden"
      >
        ↑ {home.headline.note}
      </p>
      <p className="text-lede text-subtle mb-8 max-w-[40ch]">
        {home.lede.before}
        <span className="marker text-foreground">{home.lede.marked}</span>
        {home.lede.after}
      </p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={localePath(locale, "projects")} variant="primary">
          {dict.buttons.viewProjects}
        </ButtonLink>
        <a
          href={cvHref}
          className="link text-label inline-flex min-h-11 items-center px-2 font-mono"
        >
          {dict.buttons.requestCv} →
        </a>
      </div>
      <p className="text-label text-subtle mt-8 font-mono">
        {dict.home.heroHintText}{" "}
        <Link
          href={localePath(locale, "business")}
          className="link text-foreground inline-block py-1.5"
        >
          {dict.home.heroHintLink} →
        </Link>
      </p>
    </section>
  );
}
