import type { Locale } from "@/lib/i18n/config";
import { homeSchema, type Home } from "@/lib/content/schemas";

// DRAFT copy for the home page, in the loose house style (short sentences,
// self-irony, punchline last). Final polish is Dawid's call.
// No employer or client names on purpose (CLAUDE.md).
const homes: Record<Locale, Home> = {
  en: homeSchema.parse({
    headline: {
      before: "Full-stack engineer, frontend at the core, building ",
      loop: "AI agents",
      note: "a human checked this",
    },
    lede: {
      before:
        "I take products from the first client call to production. Strongest in frontend, fine across the rest of the stack, and I build AI agents with ",
      marked: "a human still in the loop",
      after: ". Yes, that human is me.",
    },
    fit: [
      {
        id: "frontend",
        title: "Frontend",
        text: "React, Next.js and TypeScript. Data-heavy interfaces, design systems, server-driven UI, Core Web Vitals and accessibility. Home turf. Ask me about CSS and I will say “it depends”.",
        proof: { label: "This site", route: "projects", slug: "this-site" },
      },
      {
        id: "full-stack",
        title: "Full-stack",
        // TODO(dawid): check the list matches what you want to be known for
        text: "Frontend plus whatever the product needs behind it: TypeScript backends over microservices, Node and NestJS, auth and multi-tenancy, payments, feature flags, CI/CD on AWS. The unglamorous parts that make the pretty parts work.",
        proof: { label: "PR Analyzer", route: "projects", slug: "pr-analyzer" },
      },
      {
        id: "forward-deployed",
        title: "Forward deployed",
        text: "Discovery workshops, scoping, small demos along the way and integrations with the systems clients already run. Often the only frontend engineer on a project, so architecture, delivery and the client conversation were all mine. Yes, including the awkward questions.",
        proof: { label: "TreeAgent", route: "projects", slug: "treeagent" },
      },
      {
        id: "product-ai",
        title: "Product & AI",
        // TODO(dawid): confirm you are happy to publish the 15-60 minutes figure (from your CV)
        text: "From idea to shipped feature, with AI in the loop: an agent on the Claude Agent SDK that pre-fills a client onboarding wizard from the client's website and files (setup went from hours to 15-60 minutes), interfaces for configuring AI customer-service agents, and LLM evals on real data. The agent does the typing. People still do the deciding.",
        proof: { label: "PR Analyzer", route: "projects", slug: "pr-analyzer" },
      },
    ],
    // TODO(dawid): confirm this describes how you really work (tools come from your CV)
    agentsParagraph:
      "Agents are part of my daily workflow too: Claude Code, MCP servers, custom skills, Markdown specs and parallel agents in git worktrees. They are fast and confident, which is exactly why they need review. I give them small tasks, read every diff and turn their mistakes into tests. Claude is right more often than I like to admit.",
    // TODO(dawid): add anything else you are learning (vector stores, eval tooling, ...)
    learning: ["Python", "LangChain", "RAG"],
  }),
  pl: homeSchema.parse({
    headline: {
      before: "Full-stack developer, frontend w sercu, buduję ",
      loop: "agentów AI",
      note: "człowiek to sprawdził",
    },
    lede: {
      before:
        "Prowadzę produkty od pierwszej rozmowy z klientem do produkcji. Najmocniejszy jestem we froncie, resztę stacku też ogarniam, a agentów AI buduję z ",
      marked: "człowiekiem w pętli",
      after: ". Tak, tym człowiekiem jestem ja.",
    },
    fit: [
      {
        id: "frontend",
        title: "Frontend",
        text: "React, Next.js i TypeScript. Interfejsy pełne danych, design systemy, server-driven UI, Core Web Vitals i dostępność. Mój teren. Zapytaj o CSS, odpowiem „to zależy”.",
        proof: { label: "Ta strona", route: "projects", slug: "this-site" },
      },
      {
        id: "full-stack",
        title: "Full-stack",
        text: "Frontend plus wszystko, czego produkt potrzebuje z tyłu: backendy w TypeScripcie nad mikroserwisami, Node i NestJS, auth i multitenancy, płatności, feature flagi, CI/CD na AWS. Mało efektowne części, dzięki którym te efektowne działają.",
        proof: { label: "PR Analyzer", route: "projects", slug: "pr-analyzer" },
      },
      {
        id: "forward-deployed",
        title: "Forward deployed",
        text: "Warsztaty z klientem, ustalanie zakresu, małe dema po drodze i integracje z systemami, które klient już ma. Często jedyny frontendowiec w projekcie, więc architektura, dowożenie i rozmowy z klientem były moje. Razem z niewygodnymi pytaniami.",
        proof: { label: "TreeAgent", route: "projects", slug: "treeagent" },
      },
      {
        id: "product-ai",
        title: "Product & AI",
        text: "Od pomysłu do działającej funkcji, z AI w pętli: agent na Claude Agent SDK, który uzupełnia kreator wdrożenia klienta na podstawie jego strony i plików (konfiguracja z kilku godzin do 15-60 minut), interfejsy do konfigurowania asystentów AI w obsłudze klienta i ewaluacje LLM na prawdziwych danych. Agent pisze. Decydują ludzie.",
        proof: { label: "PR Analyzer", route: "projects", slug: "pr-analyzer" },
      },
    ],
    agentsParagraph:
      "Agenci są też częścią mojej codziennej pracy: Claude Code, serwery MCP, własne skille, specyfikacje w Markdownie i równoległe agenty w git worktrees. Są szybcy i pewni siebie, dlatego trzeba ich sprawdzać. Dostają małe zadania, czytam każdy diff, a ich błędy zamieniam w testy. Claude ma rację częściej, niż chciałbym przyznać.",
    learning: ["Python", "LangChain", "RAG"],
  }),
};

export const getHome = (locale: Locale) => homes[locale];
