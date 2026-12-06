"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string };

const linkClass = "inline-block py-1.5 underline-offset-4 hover:underline";

// Marks the current page with aria-current and an ink-coloured underline.
// Hash links (#contact) never count as the current page.
export function SiteNav({ items, label }: { items: Item[]; label: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className="order-last w-full">
      <ul className="text-label text-subtle flex flex-wrap items-center gap-x-5 font-mono">
        {items.map((item) => {
          const current =
            !item.href.includes("#") &&
            (pathname === item.href || pathname.startsWith(`${item.href}/`));
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`${linkClass} ${current ? "text-foreground underline" : "hover:text-foreground"}`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Same list without the current-page state: the Suspense fallback. */
export function SiteNavStatic({
  items,
  label,
}: {
  items: Item[];
  label: string;
}) {
  return (
    <nav aria-label={label} className="order-last w-full">
      <ul className="text-label text-subtle flex flex-wrap items-center gap-x-5 font-mono">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={`${linkClass} hover:text-foreground`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
