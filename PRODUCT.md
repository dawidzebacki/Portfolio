# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers (English, `/en`). They skim many candidates, give each about 30 seconds, and want to know who Dawid is, what he builds and how to reach him. Some roles are frontend, some full-stack, some forward-deployed or product/AI, so the site must not exclude any of them.

Secondary: owners and managers of companies outside IT (Polish, `/pl`, mostly traditional industries such as office work or freight forwarding) who search Google for "wdrożenia AI". They are not technical and want plain language, no jargon.

## Product Purpose

Personal site of Dawid Zębacki, a full-stack engineer (frontend at the core) who builds AI agents with a human in the loop. It gets him job conversations (open to work: remote or Tricity) and paid AI-implementation engagements for Polish companies. Success is a recruiter reaching a case study or the contact e-mail, or a company booking the free intro call.

## Positioning

He owns work from the first client call to production, is strongest in frontend but ships full-stack, goes deep on AI (agents, optimization, RAG) and has a lot of direct client contact (workshops, stakeholders, being the only frontend on a project). The site is itself a sample of the work and was built with an AI agent while he decided.

## Operating Context

Static Next.js site, Polish and English under `/pl` and `/en`, deployed on Vercel, noindex until the domain `zebacki.pl` is connected. Content lives in typed files and MDX validated at build time. Recruiters read case studies (problem, role, decisions, result, what he learned). A YouTube channel, "Człowiek in the Loop", is linked, with episodes still to be recorded.

## Capabilities and Constraints

- Pages: home, projects and case studies, videos, and a business page per language (`/en/ai-implementation`, `/pl/wdrozenia-ai`).
- Work on site in Poland, remote elsewhere unless the engagement is very large. Invoicing B2B.
- No client or former-employer names or data anywhere (CLAUDE.md). No invented facts about Dawid: unknown facts stay as `TODO(dawid)`.
- Pricing is not published; the business page gives orientation only.
- Open decisions: photo and where to show it, final copy approval, production domain, episodes.

## Brand Commitments

Voice: loose and human, short sentences, self-irony instead of boasting, a punchline at the end, no corporate words and no long dashes. Serious where it matters: pricing, data handling and the human-in-the-loop principle. Keeps the existing look, a vermilion accent, a large serif headline with a mono UI face and a hand-drawn loop around "AI agents", only as incumbent evidence, not as a binding requirement.

## Evidence on Hand

Case studies: PR Analyzer (own project with an evaluation on 40 real PRs and an honest caveat), TreeAgent (early engineer, product is live in beta, no customers named), this site (Lighthouse and test numbers). Links to GitHub, LinkedIn, YouTube and a Calendly intro call. Not available yet: a photo, video episodes, testimonials, named clients. Do not fabricate them.

## Product Principles

1. Honest over impressive: show limits next to results.
2. A human stays in the loop, in the product and in the voice.
3. Thirty-second clarity for a recruiter, plain language for a business owner.
4. Accessibility is a requirement (WCAG 2.2 AA), not a finish.
5. Looks made by a person with a point of view, not by a template.

## Accessibility & Inclusion

WCAG 2.2 AA is checked with axe on every change, in light and dark theme. Two languages with correct `lang` and `hreflang`. Respect reduced motion.
