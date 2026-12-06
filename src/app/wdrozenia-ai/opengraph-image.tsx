import { business } from "@content/business";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Wdrożenia AI w firmach";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return await ogImage({
    eyebrow: "dla firm · cała Polska · b2b",
    title: business.title,
    subtitle: "Bezpłatna rozmowa, audyt, wdrożenie i opieka.",
  });
}
