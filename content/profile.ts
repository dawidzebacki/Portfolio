import { profileSchema } from "@/lib/content/schemas";

export const profile = profileSchema.parse({
  name: "Dawid Zębacki",
  role: "Full-stack engineer, frontend at the core, building AI agents",
  location: "Rumia (Tricity), Poland",
  availability: "Open to work: remote / Tricity",
  email: "dawid.zebacki.media@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/in/dawidzebacki/",
    github: "https://github.com/dawidzebacki",
    youtube: "https://www.youtube.com/@czlowiekintheloop",
  },
});
