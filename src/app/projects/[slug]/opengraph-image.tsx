import { getProject, getProjectSlugs } from "@/lib/content/projects";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Case study";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getProjectSlugs()).map((slug) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  return await ogImage({
    eyebrow: "case study",
    title: project?.meta.title ?? "Case study",
    subtitle: project?.meta.summary,
  });
}
