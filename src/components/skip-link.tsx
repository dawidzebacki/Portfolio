export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      className="text-label bg-foreground text-background sr-only font-mono focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:px-4 focus:py-2"
    >
      {label}
    </a>
  );
}
