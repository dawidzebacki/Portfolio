import { profileSchema } from "@/lib/content/schemas";

export const profile = profileSchema.parse({
  name: "Dawid Zębacki",
  role: "Tech lead & senior frontend engineer building AI agents",
  location: "Rumia (Tricity), Poland",
  // TODO(dawid): decide whether to say "Open to work" publicly (PLAN.md, open question 3)
  availability: "Open to work: remote / Tricity",
  email: "dawidzebacki@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/in/dawidzebacki/",
    github: "https://github.com/dawidzebacki",
    youtube: "https://www.youtube.com/@czlowiekintheloop",
  },
});
