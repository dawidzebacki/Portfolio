import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="max-w-content mx-auto px-4 pt-20 pb-24">
      <p className="text-label text-accent-text mb-4 font-mono">404</p>
      <h1 className="text-display mb-4 font-medium">
        This page is not in the loop.
      </h1>
      <p className="text-lede text-subtle mb-8">
        The link is wrong or the page moved. Start from the home page.
      </p>
      <ButtonLink href="/" variant="primary">
        Back to home
      </ButtonLink>
    </div>
  );
}
