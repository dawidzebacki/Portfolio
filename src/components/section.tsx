const space = { sm: "pb-12", md: "pb-20", lg: "pb-28" } as const;

/**
 * A page section. `wide` lets the content use the full page width (lists of
 * projects); by default it stays in the reading column. `band` puts it on a
 * full-bleed tinted strip, used once per page to change the rhythm.
 */
export function Section({
  id,
  label,
  children,
  wide = false,
  band = false,
  gap = "md",
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  wide?: boolean;
  band?: boolean;
  gap?: keyof typeof space;
}) {
  // On wide screens the label hangs in a left margin like a note in the
  // margin of a printed draft, underlined with one pen stroke. On narrow
  // screens it sits above the content.
  const inner = (
    <div className="lg:grid lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-x-8">
      <h2
        id={`${id}-title`}
        className="text-label text-subtle mb-6 font-mono font-normal lg:sticky lg:top-6 lg:mb-0 lg:self-start"
      >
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
      </h2>
      <div className={wide ? undefined : "max-w-content"}>{children}</div>
    </div>
  );

  if (band) {
    return (
      <section
        id={id}
        aria-labelledby={`${id}-title`}
        className={`bg-muted mb-20 scroll-mt-6 py-14`}
      >
        <div className="max-w-page mx-auto px-4">{inner}</div>
      </section>
    );
  }
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`max-w-page mx-auto scroll-mt-6 px-4 ${space[gap]}`}
    >
      {inner}
    </section>
  );
}
