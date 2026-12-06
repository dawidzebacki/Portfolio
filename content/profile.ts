import type { Locale } from "@/lib/i18n/config";
import { profileSchema, type Profile } from "@/lib/content/schemas";

const shared = {
  name: "Dawid Zębacki",
  email: "dawid.zebacki.media@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/in/dawidzebacki/",
    github: "https://github.com/dawidzebacki",
    youtube: "https://www.youtube.com/@czlowiekintheloop",
  },
};

const profiles: Record<Locale, Profile> = {
  en: profileSchema.parse({
    ...shared,
    role: "Full-stack engineer, frontend at the core, building AI agents",
    location: "Rumia (Tricity), Poland",
    availability: "Open to work: remote / Tricity",
  }),
  pl: profileSchema.parse({
    ...shared,
    role: "Full-stack developer, frontend w sercu, buduję agentów AI",
    location: "Rumia (Trójmiasto), Polska",
    availability: "Otwarty na oferty: zdalnie / Trójmiasto",
  }),
};

export const getProfile = (locale: Locale) => profiles[locale];
