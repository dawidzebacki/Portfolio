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
  const inner = (
    <>
      <h2
        id={`${id}-title`}
        className="text-label text-subtle mb-6 font-mono font-normal"
      >
        <span aria-hidden="true">{"//"}</span> {label}
      </h2>
      <div className={wide ? undefined : "max-w-content"}>{children}</div>
    </>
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
