"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";
import { switchLocalePath } from "@/lib/i18n/paths";

// Links to the same page in the other language. The hash (e.g. #contact) is
// not part of the pathname, so a switch lands at the top of the page.
export function LanguageSwitcher({
  to,
  label,
  short,
}: {
  to: Locale;
  label: string;
  short: string;
}) {
  const pathname = usePathname();
  return (
    <Link
      href={switchLocalePath(pathname, to)}
      lang={to}
      hrefLang={to}
      aria-label={label}
      className="border-control text-label hover:bg-muted rounded-sm border px-3 py-1.5 font-mono"
    >
      {short}
    </Link>
  );
}
