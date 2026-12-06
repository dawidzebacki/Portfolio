import { getProfile } from "@content/profile";
import { locales } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/params";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Dawid Zębacki";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const profile = getProfile(await resolveLocale(params));
  return await ogImage({
    eyebrow: profile.availability.toLowerCase(),
    title: profile.name,
    subtitle: profile.role,
  });
}
