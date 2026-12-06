import { getProjects } from "@/lib/content/projects";
import { getBusiness } from "@content/business";
import { getHome } from "@content/home";
import { getProfile } from "@content/profile";
import { locales, type Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/paths";
import { site } from "@/lib/site";

const labels: Record<Locale, { projects: string; business: string }> = {
  en: { projects: "Projects", business: "AI implementation for companies" },
  pl: { projects: "Projekty", business: "Wdrożenia AI w firmach" },
};

// llms.txt: a plain Markdown map of the site for language-model agents,
// generated from the same content as the pages so it cannot drift.
export async function GET() {
  const profile = getProfile("en");
  const lines: string[] = [
    `# ${profile.name}`,
    "",
    `> ${profile.role}. ${getHome("en").lede.before}${getHome("en").lede.marked}${getHome("en").lede.after}`,
    "",
    `Based in ${profile.location}. Contact: ${profile.email}. Languages of the site: English and Polish.`,
    "",
  ];

  for (const locale of locales) {
    const url = (route: Parameters<typeof localePath>[1], slug?: string) =>
      `${site.url}${localePath(locale, route, slug)}`;
    const business = getBusiness(locale);
    const projects = await getProjects(locale);
    lines.push(`## ${locale === "en" ? "English" : "Polski"}`, "");
    lines.push(`- [Home](${url("home")})`);
    lines.push(
      `- [${labels[locale].business}](${url("business")}): ${business.metaDescription}`,
    );
    lines.push("", `### ${labels[locale].projects}`, "");
    for (const { meta: p } of projects) {
      lines.push(`- [${p.title}](${url("projects", p.slug)}): ${p.summary}`);
    }
    lines.push("");
  }

  lines.push(
    "## Links",
    "",
    `- [GitHub](${profile.socials.github})`,
    `- [LinkedIn](${profile.socials.linkedin})`,
    `- [YouTube](${profile.socials.youtube})`,
    "",
  );

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
