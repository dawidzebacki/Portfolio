import { homeSchema } from "@/lib/content/schemas";

// DRAFT copy (EN) for the home page. Texts are polished at the end (Dawid's call).
// No employer or client names on purpose (CLAUDE.md).
export const home = homeSchema.parse({
  headline: {
    before: "Full-stack engineer, frontend at the core, building ",
    loop: "AI agents",
    note: "a human checked this",
  },
  lede: {
    before:
      "I own products from the first client conversation to production. Deepest in frontend, comfortable across the stack, and building AI agents with ",
    marked: "a human still in the loop",
    after: ".",
  },
  fit: [
    {
      id: "frontend",
      title: "Frontend",
      text: "React, Next.js and TypeScript. Data-heavy interfaces, design systems, server-driven UI, Core Web Vitals and accessibility. This is where my expertise is deepest.",
      proof: { label: "This site", href: "/projects/this-site" },
    },
    {
      id: "full-stack",
      title: "Full-stack",
      // TODO(dawid): check the list matches what you want to be known for
      text: "Frontend plus whatever the product needs behind it: TypeScript backends-for-frontend over microservices, Node and NestJS, auth and multi-tenancy, payments, feature flags, CI/CD on AWS.",
      proof: { label: "PR Analyzer", href: "/projects/pr-analyzer" },
    },
    {
      id: "forward-deployed",
      title: "Forward deployed",
      text: "Discovery workshops, scoping, small demos along the way and integrations with the systems clients already run. Often the only frontend engineer on a project, so architecture, delivery and the client conversation were all mine.",
      proof: { label: "TreeAgent", href: "/projects/treeagent" },
    },
    {
      id: "product-ai",
      title: "Product & AI",
      // TODO(dawid): confirm you are happy to publish the 15-60 minutes figure (from your CV)
      text: "From idea to shipped feature, with AI in the loop: an agent on the Claude Agent SDK that pre-fills a client onboarding wizard from the client's website and files (setup went from hours to 15-60 minutes), interfaces for configuring AI customer-service agents, and LLM evals on real data.",
      proof: { label: "PR Analyzer", href: "/projects/pr-analyzer" },
    },
  ],
  // TODO(dawid): confirm this describes how you really work (tools come from your CV)
  agentsParagraph:
    "Agents are part of my daily workflow too: Claude Code, MCP servers, custom skills, Markdown specs and parallel agents in git worktrees. They are fast and confident, which is exactly why they need review. I give them small tasks, read every diff and turn their mistakes into tests.",
  // TODO(dawid): add anything else you are learning (vector stores, eval tooling, ...)
  learning: ["Python", "LangChain", "RAG"],
});
