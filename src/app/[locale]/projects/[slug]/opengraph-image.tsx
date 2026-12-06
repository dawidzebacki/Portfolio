import { getProject, getProjectSlugs } from "@/lib/content/projects";
import { locales } from "@/lib/i18n/config";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { resolveLocale } from "@/lib/i18n/params";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Case study";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  const perLocale = await Promise.all(
    locales.map(async (locale) =>
      (await getProjectSlugs(locale)).map((slug) => ({ locale, slug })),
    ),
  );
  return perLocale.flat();
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const project = await getProject(locale, slug);
  return await ogImage({
    eyebrow: dictionaries[locale].og.eyebrowCaseStudy,
    title: project?.meta.title ?? "Case study",
    subtitle: project?.meta.summary,
  });
}
