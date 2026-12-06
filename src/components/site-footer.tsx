import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-border border-t">
      <div className="max-w-page text-label text-subtle mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-6 font-mono">
        <p>
          ©{" "}
          <a
            href="#"
            className="hover:text-foreground inline-block py-2 underline-offset-4 hover:underline"
          >
            {site.name}
          </a>
        </p>
        <ul className="flex gap-5">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                className="hover:text-foreground inline-block py-2 underline-offset-4 hover:underline"
                rel="me noopener"
              >
                {s.label.toLowerCase()}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
