import { getProfile } from "@content/profile";
import type { Locale } from "./i18n/config";
import { site } from "./site";

export function personJsonLd(locale: Locale) {
  const profile = getProfile(locale);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: `${site.url}/${locale}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rumia",
      addressCountry: "PL",
    },
    sameAs: [
      profile.socials.linkedin,
      profile.socials.github,
      profile.socials.youtube,
    ],
  };
}

/** JSON for a <script type="application/ld+json">; "<" is escaped so content can't close the tag. */
export function toJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "<");
}
