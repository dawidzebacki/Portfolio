import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";

export const metadata: Metadata = { title: "Page not found" };

// not-found.tsx gets no route params, so the 404 speaks both languages.
export default function NotFound() {
  return (
    <div className="max-w-content mx-auto px-4 pt-20 pb-24">
      <p className="text-label text-accent-text mb-4 font-mono">404</p>
      <h1 className="text-display mb-4 font-medium">
        This page is not in the loop.
      </h1>
      <p className="text-lede text-subtle mb-2">
        The link is wrong or the page moved. Start from the home page.
      </p>
      <p lang="pl" className="text-lede text-subtle mb-8">
        Link jest zły albo strona się przeniosła. Zacznij od strony głównej.
      </p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/en" variant="primary">
          Back to home
        </ButtonLink>
        <span lang="pl">
          <ButtonLink href="/pl">Wróć na start</ButtonLink>
        </span>
      </div>
    </div>
  );
}
