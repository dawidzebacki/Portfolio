import Link from "next/link";
import { site } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="border-border border-b">
      <div className="max-w-content mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4">
        <Link href="/" className="text-title font-semibold tracking-tight">
          {site.name}
        </Link>
        <div className="flex items-center gap-5">
          <nav aria-label="Main">
            <ul className="text-label text-subtle flex items-center gap-5 font-mono">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    lang={item.lang}
                    className="hover:text-foreground underline-offset-4 hover:underline"
                  >
                    {item.label.toLowerCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
