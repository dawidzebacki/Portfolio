import { locales, type Locale } from "./config";

export type Route = "home" | "projects" | "videos" | "business";

// The business page has a different slug per language (better for search).
const businessSlug: Record<Locale, string> = {
  en: "/ai-implementation",
  pl: "/wdrozenia-ai",
};

/** Path without the locale prefix, e.g. "/projects/pr-analyzer". */
export function routePath(locale: Locale, route: Route, slug?: string) {
  if (route === "home") return "";
  if (route === "business") return businessSlug[locale];
  if (route === "projects") return slug ? `/projects/${slug}` : "/projects";
  return "/videos";
}

/** Full path with the locale prefix, e.g. "/pl/projects". */
export function localePath(locale: Locale, route: Route, slug?: string) {
  return `/${locale}${routePath(locale, route, slug)}`;
}

/** `hreflang` map for a route: used for canonical and alternate links. */
export function languageAlternates(route: Route, slug?: string) {
  const entries = locales.map((l) => [l, localePath(l, route, slug)] as const);
  return {
    ...Object.fromEntries(entries),
    "x-default": localePath("en", route, slug),
  };
}

/** Same page in another language (used by the language switcher). */
export function switchLocalePath(pathname: string, to: Locale) {
  const match = pathname.match(/^\/(en|pl)(\/.*)?$/);
  const from = (match?.[1] ?? "en") as Locale;
  const rest = match?.[2] ?? "";
  if (rest === businessSlug[from]) return `/${to}${businessSlug[to]}`;
  return `/${to}${rest}`;
}
