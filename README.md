# Dawid Zębacki: personal site

Full-stack engineer, frontend at the core, building AI agents. This repo is the
site itself: one link for a recruiter with who I am, what I built and how to
reach me. The code is part of the pitch.

Built with [Claude Code](https://claude.com/claude-code) under one rule: **the
agent writes, the human decides.** The plan is in [`PLAN.md`](PLAN.md), the
working rules in [`CLAUDE.md`](CLAUDE.md).

<!-- TODO(dawid): link to episode 4 of "Człowiek in the Loop" once it is published -->

## Quality

Lighthouse, mobile (simulated slow 4G), production build, 3 runs each, measured
locally on 2026-12-06 (the CI job fails below 95):

| Page                                                     | Performance | Accessibility | Best practices | SEO |
| -------------------------------------------------------- | ----------- | ------------- | -------------- | --- |
| `/` (now `/en`)                                          | 100         | 100           | 100            | 100 |
| `/projects/pr-analyzer` (now `/en/projects/pr-analyzer`) | 100         | 100           | 100            | 100 |

LCP about 0.76 s, TBT under 35 ms, CLS 0. These are lab numbers from a local
server, so the production URL can differ slightly. They were taken before the
`/en` and `/pl` split; CI now checks `/en`, `/pl` and both business pages, and
I will re-measure on the production domain.

Also checked on every PR: Prettier, ESLint, `tsc --noEmit`, Playwright smoke
tests (every page, navigation, skip link, theme toggle, 404, no console errors)
and axe (WCAG 2.2 AA) on the home page, a case study and the business page, in
both languages, in light and dark.

## Stack

Next.js (App Router, static generation) · TypeScript `strict` · Tailwind CSS ·
MDX with Zod-validated frontmatter · `next/font` (Newsreader, Fragment Mono) ·
`next/og` for social images · Playwright + axe · Lighthouse CI · pnpm · Vercel.

## Run it

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint && pnpm typecheck && pnpm build
pnpm test:e2e     # needs a build first; PW_CHANNEL=msedge reuses the installed Edge
pnpm lhci         # Lighthouse CI (set CHROME_PATH if Chrome is not installed)
```

## Languages

The site lives under `/en` and `/pl`. `src/proxy.ts` sends `/` to the language
in `Accept-Language` (English if neither matches). Every page has a canonical
URL and `hreflang` alternates, and the language switcher keeps you on the same
page. The business page has a slug per language: `/en/ai-implementation` and
`/pl/wdrozenia-ai`.

## Content

Content lives in `content/` and is validated at build time (a missing field
fails the build):

- `content/projects/{en,pl}/*.mdx`: case studies, one file per language
  (YAML frontmatter + MDX body). The slug is the same in both.
- `content/home.ts`, `content/profile.ts`, `content/business.ts`: typed data
  with an `en` and a `pl` version. `content/videos.ts` is shared.
- UI strings (nav, buttons, labels) are in `src/lib/i18n/dictionaries.ts`.
- `content/drafts/`: draft copy, not shown on the site.

Schemas are in `src/lib/content/schemas.ts`. Open items are marked
`TODO(dawid)`.

## Environment and launch

- `NEXT_PUBLIC_SITE_URL`: the production URL (`https://zebacki.pl`). While it
  is unset, the site sends `noindex` and `robots.txt` disallows everything.
  Set it in Vercel (Production) once the domain works, then redeploy.
- Analytics: Vercel Analytics (no cookies, no banner). It renders only on
  Vercel deployments and has to be enabled in the project's Analytics tab.
