import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Fragment_Mono, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkipLink } from "@/components/skip-link";
import { locales } from "@/lib/i18n/config";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { languageAlternates, localePath } from "@/lib/i18n/paths";
import { resolveLocale } from "@/lib/i18n/params";
import { site } from "@/lib/site";
import { themeScript } from "@/lib/theme-script";
import "../globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin", "latin-ext"], // latin-ext covers Polish letters
  style: ["normal", "italic"],
});

const fragmentMono = Fragment_Mono({
  variable: "--font-fragment-mono",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const dict = dictionaries[locale];
  return {
    metadataBase: new URL(site.url),
    // TODO(dawid): final title/description are polished at the end
    title: { default: dict.meta.siteTitle, template: "%s | Dawid Zębacki" },
    description: dict.meta.siteDescription,
    alternates: {
      canonical: localePath(locale, "home"),
      languages: languageAlternates("home"),
    },
    robots: site.indexable
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: dict.meta.ogLocale,
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => dictionaries[l].meta.ogLocale),
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = dictionaries[locale];
  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${newsreader.variable} ${fragmentMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <SkipLink label={dict.skip} />
        <SiteHeader locale={locale} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        {/* Cookie-free page-view analytics; only on Vercel deployments. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
