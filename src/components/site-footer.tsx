import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-border border-t">
      <div className="text-subtle mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm">
        <p>© {site.name}</p>
        <ul className="flex gap-4">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} className="hover:underline" rel="me noopener">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
