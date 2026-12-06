import { profile } from "@content/profile";
import { site } from "./site";

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: site.url,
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

/** JSON for a <script type="application/ld+json">; "<" is escaped so content can't close the tag. */
export function toJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\u003c");
}
