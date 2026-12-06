import { z } from "zod";

export const projectSchema = z.object({
  title: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  summary: z.string().min(1), // one sentence, shown on the card
  role: z.string().min(1), // e.g. "Author, solo"
  stack: z.array(z.string().min(1)).min(1),
  period: z.string().min(1), // e.g. "2026"
  status: z.enum(["live", "in-progress", "archived"]),
  links: z.object({
    repo: z.url().optional(),
    demo: z.url().optional(),
    video: z.url().optional(),
  }),
  cover: z.string().optional(),
  order: z.number().int(),
  featured: z.boolean(),
});
export type Project = z.infer<typeof projectSchema>;

export const videoSchema = z.object({
  youtubeId: z.string().regex(/^[\w-]{11}$/),
  title: z.string().min(1),
  publishedAt: z.iso.date(),
  featured: z.boolean(),
});
export type Video = z.infer<typeof videoSchema>;

export const profileSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  location: z.string().min(1),
  availability: z.string().min(1),
  email: z.email(),
  socials: z.object({
    linkedin: z.url(),
    github: z.url(),
    youtube: z.url(),
  }),
});
export type Profile = z.infer<typeof profileSchema>;

export const homeSchema = z.object({
  headline: z.object({
    before: z.string().min(1),
    loop: z.string().min(1), // the words circled by the hand-drawn loop
    note: z.string().min(1), // margin note next to the loop
  }),
  lede: z.object({
    before: z.string(),
    marked: z.string().min(1), // highlighted phrase
    after: z.string(),
  }),
  fit: z
    .array(
      z.object({
        id: z.string().min(1),
        title: z.string().min(1),
        text: z.string().min(1),
        proof: z.object({
          label: z.string().min(1),
          route: z.literal("projects"),
          slug: z.string().min(1),
        }),
      }),
    )
    .length(4),
  agentsParagraph: z.string().min(1),
  learning: z.array(z.string().min(1)).min(1),
});
export type Home = z.infer<typeof homeSchema>;

export const businessSchema = z.object({
  // Calendly (or similar) link; while undefined the CTA opens an e-mail instead.
  bookingUrl: z.url().optional(),
  mailSubject: z.string().min(1),
  metaDescription: z.string().min(1),
  ui: z.object({
    cta: z.string().min(1), // booking button label
    contactText: z.string().min(1),
    serviceType: z.string().min(1),
    labels: z.object({
      examples: z.string(),
      steps: z.string(),
      pricing: z.string(),
      human: z.string(),
      data: z.string(),
      about: z.string(),
      faq: z.string(),
      contact: z.string(),
    }),
  }),
  title: z.string().min(1),
  lede: z.string().min(1),
  examples: z.array(z.object({ title: z.string(), text: z.string() })).min(1),
  examplesNote: z.string().min(1),
  steps: z
    .array(z.object({ title: z.string(), tag: z.string(), text: z.string() }))
    .min(1),
  pricing: z.array(z.string().min(1)).min(1),
  human: z.string().min(1),
  data: z.array(z.string().min(1)).min(1),
  about: z.array(z.string().min(1)).min(1),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).min(1),
});
export type Business = z.infer<typeof businessSchema>;
