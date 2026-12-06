import { profileSchema } from "@/lib/content/schemas";

export const profile = profileSchema.parse({
  name: "Dawid Zębacki",
  role: "Tech lead & senior frontend engineer building AI agents",
  location: "Rumia (Tricity), Poland",
  // TODO(dawid): decide whether to say "Open to work" publicly (PLAN.md, open question 3)
  availability: "Open to work: remote / Tricity",
  // TODO(dawid): the public contact e-mail (this is a placeholder)
  email: "hello@example.com",
  socials: {
    // TODO(dawid): confirm LinkedIn and YouTube URLs; GitHub is taken from your login
    linkedin: "https://www.linkedin.com/in/TODO-dawid",
    github: "https://github.com/dawidzebacki",
    youtube: "https://www.youtube.com/@TODO-dawid",
  },
});
