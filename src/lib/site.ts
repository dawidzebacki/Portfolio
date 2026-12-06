export const site = {
  name: "Dawid Zębacki",
  // TODO(dawid): final production URL once the domain is chosen (phase 6)
  url: "https://example.com",
  nav: [
    { href: "/projects", label: "Projects" },
    { href: "/videos", label: "Videos" },
    { href: "/cv", label: "CV" },
  ],
  socials: [
    // TODO(dawid): confirm the exact profile URLs
    { label: "GitHub", href: "https://github.com/dawidzebacki" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/TODO-dawid" },
    { label: "YouTube", href: "https://www.youtube.com/@TODO-dawid" },
  ],
} as const;
