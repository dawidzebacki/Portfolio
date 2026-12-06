export const site = {
  name: "Dawid Zębacki",
  // TODO(dawid): final production URL once the domain is chosen (phase 6)
  url: "https://example.com",
  nav: [
    { href: "/projects", label: "Projects" },
    { href: "/videos", label: "Videos" },
    { href: "/#contact", label: "Contact" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/dawidzebacki" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dawidzebacki/" },
    { label: "YouTube", href: "https://www.youtube.com/@czlowiekintheloop" },
  ],
} as const;
