import Image from "next/image";
import type { MDXComponents } from "mdx/types";

// Minimal prose styling for case studies; no typography plugin on purpose.
const components = {
  h2: ({ children }) => (
    <h2 className="mt-10 mb-3 text-xl font-semibold tracking-tight">
      {children}
    </h2>
  ),
  p: ({ children }) => <p className="my-4 leading-7">{children}</p>,
  ul: ({ children }) => (
    <ul className="my-4 list-disc space-y-2 pl-6 leading-7">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-4 list-decimal space-y-2 pl-6 leading-7">{children}</ol>
  ),
  a: ({ href, children }) => (
    <a href={href} className="underline underline-offset-4">
      {children}
    </a>
  ),
  code: ({ children }) => (
    <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-[0.9em]">
      {children}
    </code>
  ),
  // A screenshot that may break out of the reading column up to the page width.
  Figure: ({
    src,
    width,
    height,
    alt,
    children,
  }: {
    src: string;
    width: number;
    height: number;
    alt: string;
    children?: React.ReactNode;
  }) => (
    <figure className="my-10 w-[min(64rem,calc(100vw-2rem))]">
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        sizes="(min-width: 64rem) 64rem, 100vw"
        className="border-border h-auto w-full rounded-sm border"
      />
      {children ? (
        <figcaption className="text-label text-subtle mt-3 max-w-[42rem] font-mono">
          {children}
        </figcaption>
      ) : null}
    </figure>
  ),
  // Result figures: big serif value, plain sentence beside it, hairline rows.
  Facts: ({ children }: { children: React.ReactNode }) => (
    <dl className="my-8">{children}</dl>
  ),
  Fact: ({ value, children }: { value: string; children: React.ReactNode }) => (
    <div className="border-border grid grid-cols-[7.5rem_1fr] items-baseline gap-x-4 border-t py-4 last:border-b sm:grid-cols-[10rem_1fr]">
      <dt className="text-entry font-medium tabular-nums">{value}</dt>
      <dd className="text-subtle">{children}</dd>
    </div>
  ),
  // The honest caveat: a tinted note with a margin-style label.
  Note: ({
    label,
    marked,
    children,
  }: {
    label: string;
    marked: string;
    children: React.ReactNode;
  }) => (
    <aside className="bg-muted my-8 rounded-sm px-5 py-5">
      <p className="text-label text-subtle mb-1 font-mono">
        {label}
        <svg
          viewBox="0 0 48 8"
          aria-hidden="true"
          className="mt-1.5 block h-2 w-12 overflow-visible"
        >
          <path
            d="M2,5 C9,1 16,8 25,4 S40,2 46,5"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </p>
      <p className="my-3 leading-7">
        <span className="marker">{marked}</span>
      </p>
      {children}
    </aside>
  ),
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
