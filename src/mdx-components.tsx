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
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
