function resolveSiteUrl() {
  const custom = process.env.NEXT_PUBLIC_SITE_URL;
  if (custom) return custom.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

// Search engines may index the site only once the custom domain is configured
// (NEXT_PUBLIC_SITE_URL, phase 6). Until then it is noindex.
const indexable = Boolean(process.env.NEXT_PUBLIC_SITE_URL);

export const site = {
  indexable,
  name: "Dawid Zębacki",
  // Production URL: NEXT_PUBLIC_SITE_URL (custom domain, phase 6) wins, then the
  // Vercel production domain, then localhost for local builds.
  url: resolveSiteUrl(),
  nav: [
    { href: "/projects", label: "Projects" },
    { href: "/videos", label: "Videos" },
    { href: "/wdrozenia-ai", label: "Wdrożenia AI", lang: "pl" },
    { href: "/#contact", label: "Contact" },
  ] as readonly { href: string; label: string; lang?: string }[],
  socials: [
    { label: "GitHub", href: "https://github.com/dawidzebacki" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dawidzebacki/" },
    { label: "YouTube", href: "https://www.youtube.com/@czlowiekintheloop" },
  ],
} as const;
