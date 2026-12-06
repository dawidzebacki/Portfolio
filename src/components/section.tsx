export function Section({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="max-w-content mx-auto scroll-mt-6 px-4 pb-16"
    >
      <h2
        id={`${id}-title`}
        className="text-label text-subtle mb-5 font-mono font-normal"
      >
        <span className="text-accent-text" aria-hidden="true">
          {"//"}
        </span>{" "}
        {label}
      </h2>
      {children}
    </section>
  );
}
