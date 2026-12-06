import { getBusiness } from "@content/business";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { ogImage, ogSize } from "@/lib/og";

const locale = "en" as const;

export const alt = getBusiness(locale).title;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return [{ locale }];
}

export default async function Image() {
  return await ogImage({
    eyebrow: dictionaries[locale].og.eyebrowBusiness,
    title: getBusiness(locale).title,
    subtitle: dictionaries[locale].og.businessSubtitle,
  });
}
