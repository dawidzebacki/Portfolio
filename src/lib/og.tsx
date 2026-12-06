import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Colours mirror the C1 "Redline" light tokens (globals.css).
const paper = "#f4f5f3";
const ink = "#121315";
const subtle = "#575b57";
const accent = "#e8391d";

/** Social preview card: ink on paper, one vermilion rule, no fetched fonts. */
export function ogImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: paper,
        color: ink,
      }}
    >
      <div style={{ width: 14, height: "100%", background: accent }} />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          flex: 1,
        }}
      >
        <div style={{ fontSize: 30, color: subtle, fontFamily: "monospace" }}>
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              fontSize: 84,
              lineHeight: 1.05,
              letterSpacing: -2,
              fontWeight: 600,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div style={{ fontSize: 36, color: subtle, lineHeight: 1.35 }}>
              {subtitle}
            </div>
          ) : null}
        </div>
        <div style={{ fontSize: 28, color: accent, fontFamily: "monospace" }}>
          dawid zębacki
        </div>
      </div>
    </div>,
    ogSize,
  );
}
