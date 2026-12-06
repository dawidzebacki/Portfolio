import { profile } from "@content/profile";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Dawid Zębacki: full-stack engineer building AI agents";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return await ogImage({
    eyebrow: profile.availability.toLowerCase(),
    title: profile.name,
    subtitle: profile.role,
  });
}
