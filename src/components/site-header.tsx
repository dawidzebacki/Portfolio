import Link from "next/link";
import { Suspense } from "react";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { locales, type Locale } from "@/lib/i18n/config";
import { localePath, switchLocalePath } from "@/lib/i18n/paths";
import { site } from "@/lib/site";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader({ locale }: { locale: Locale }) {
  const dict = dictionaries[locale];
  const other = locales.find((l) => l !== locale) as Locale;
  const nav = [
    { href: localePath(locale, "projects"), label: dict.nav.projects },
    { href: localePath(locale, "videos"), label: dict.nav.videos },
    { href: localePath(locale, "business"), label: dict.nav.business },
    { href: `${localePath(locale, "home")}#contact`, label: dict.nav.contact },
  ];
  const switchProps = {
    to: other,
    label: dictionaries[locale].language.switchTo,
    short: dictionaries[locale].language.short,
  };

  return (
    <header className="border-border border-b">
      <div className="max-w-content mx-auto flex flex-wrap items-center gap-x-5 gap-y-3 px-4 py-4">
        <Link
          href={localePath(locale, "home")}
          className="text-title mr-auto font-semibold tracking-tight"
        >
          {site.name}
        </Link>
        {/* On narrow screens the nav drops to its own row under the controls. */}
        <nav
          aria-label={dict.nav.label}
          className="order-last w-full sm:order-none sm:w-auto"
        >
          <ul className="text-label text-subtle flex flex-wrap items-center gap-x-5 gap-y-1 font-mono">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-foreground underline-offset-4 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Suspense
            fallback={
              <Link
                href={switchLocalePath(`/${locale}`, other)}
                lang={other}
                hrefLang={other}
                aria-label={switchProps.label}
                className="border-control text-label hover:bg-muted rounded-sm border px-3 py-1.5 font-mono"
              >
                {switchProps.short}
              </Link>
            }
          >
            <LanguageSwitcher {...switchProps} />
          </Suspense>
          <ThemeToggle labels={dict.theme} />
        </div>
      </div>
    </header>
  );
}
