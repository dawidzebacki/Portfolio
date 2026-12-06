import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  hasLocale,
  locales,
  type Locale,
} from "@/lib/i18n/config";

// Picks the first supported language from Accept-Language (e.g. "pl-PL,pl;q=0.9,en;q=0.8").
function preferredLocale(header: string | null): Locale {
  if (!header) return defaultLocale;
  const languages = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of languages) {
    const base = tag.split("-")[0];
    if (hasLocale(base)) return base;
  }
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasPrefix = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasPrefix) return;

  const locale = preferredLocale(request.headers.get("accept-language"));
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Everything except Next internals, files with an extension and the
  // locale-free metadata routes (robots, sitemap, icons).
  matcher: [
    "/((?!_next/|robots\\.txt|sitemap\\.xml|icon|apple-icon|.*\\.[a-zA-Z0-9]+$).*)",
  ],
};
