import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Colours mirror the C1 "Redline" light tokens (globals.css).
const paper = "#f4f5f3";
const ink = "#121315";
const subtle = "#575b57";
const accent = "#e8391d";

async function font(pkg: string, file: string) {
  "use cache";
  cacheLife("max");
  return readFile(
    path.join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file),
  );
}

// Same faces as the site. Satori falls back per glyph, so latin-ext covers "ę".
async function loadFonts() {
  const [serif, serifExt, mono, monoExt] = await Promise.all([
    font("newsreader", "newsreader-latin-500-normal.woff"),
    font("newsreader", "newsreader-latin-ext-500-normal.woff"),
    font("fragment-mono", "fragment-mono-latin-400-normal.woff"),
    font("fragment-mono", "fragment-mono-latin-ext-400-normal.woff"),
  ]);
  return [
    {
      name: "Newsreader",
      data: serif,
      weight: 500 as const,
      style: "normal" as const,
    },
    {
      name: "Newsreader",
      data: serifExt,
      weight: 500 as const,
      style: "normal" as const,
    },
    {
      name: "Fragment Mono",
      data: mono,
      weight: 400 as const,
      style: "normal" as const,
    },
    {
      name: "Fragment Mono",
      data: monoExt,
      weight: 400 as const,
      style: "normal" as const,
    },
  ];
}

/** Social preview card: ink on paper, one vermilion rule, site fonts. */
export async function ogImage({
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
        fontFamily: "Newsreader",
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
        <div
          style={{ fontSize: 28, color: subtle, fontFamily: "Fragment Mono" }}
        >
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              fontSize: 96,
              lineHeight: 1.04,
              letterSpacing: -2.4,
              fontWeight: 500,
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
        <div
          style={{ fontSize: 26, color: accent, fontFamily: "Fragment Mono" }}
        >
          dawid zębacki
        </div>
      </div>
    </div>,
    { ...ogSize, fonts: await loadFonts() },
  );
}
