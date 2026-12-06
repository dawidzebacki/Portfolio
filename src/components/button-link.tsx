import Link from "next/link";

const base =
  "text-label inline-flex min-h-11 items-center rounded-sm border px-4 py-2.5 font-mono transition-colors";
const variants = {
  primary: "border-accent-text bg-accent-text text-on-accent hover:opacity-90",
  secondary: "border-control text-foreground hover:bg-muted",
};

export function ButtonLink({
  href,
  variant = "secondary",
  children,
}: {
  href: string;
  variant?: keyof typeof variants;
  children: React.ReactNode;
}) {
  const className = `${base} ${variants[variant]}`;
  // Internal routes use next/link; mailto: and external URLs use a plain anchor.
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
