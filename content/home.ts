import type { Locale } from "@/lib/i18n/config";
import { homeSchema, type Home } from "@/lib/content/schemas";

// DRAFT copy for the home page, in the loose house style (short sentences,
// self-irony, punchline last). Final polish is Dawid's call.
// No employer or client names on purpose (CLAUDE.md).
const homes: Record<Locale, Home> = {
  en: homeSchema.parse({
    headline: {
      before: "Frontend expert, hands‑on full‑stack, ",
      loop: "AI engineer",
      note: "a human checked this",
    },
    lede: {
      before:
        "I build products and projects from scratch, from the idea to production code, with AI as backup. I am going deep into AI, I handle the whole stack and I talk to clients myself. ",
      marked: "A human stays in the loop",
      after: ". Yes, that human is me.",
    },
    fit: [
      {
        id: "frontend",
        title: "Frontend",
        text: "React, Next.js, TypeScript and React Native. Data-heavy interfaces, design systems, server-driven UI, Core Web Vitals and accessibility. Home turf. Ask me about CSS and I will say “it depends”.",
        proof: { label: "This site", route: "projects", slug: "this-site" },
      },
      {
        id: "full-stack",
        title: "Full-stack",
        // TODO(dawid): check the list matches what you want to be known for
        text: "Frontend plus whatever the product needs behind it: TypeScript backends over microservices, Node and NestJS, auth and multi-tenancy, payments, CI/CD on AWS. Python already runs in a production tool of mine, and I am still learning it, because the AI world speaks it. TypeScript is where I am fluent. The unglamorous parts that make the pretty parts work.",
        proof: { label: "PR Analyzer", route: "projects", slug: "pr-analyzer" },
      },
      {
        id: "forward-deployed",
        title: "Forward deployed",
        text: "What a client needs from someone on the inside: discovery workshops, meetings with stakeholders, demos along the way, integrations with the systems they already run, and ownership of the project from the first call to rollout. I do not just take tickets. I ask why. Sometimes it is awkward. It is usually worth it.",
        proof: { label: "TreeAgent", route: "projects", slug: "treeagent" },
      },
      {
        id: "product-ai",
        title: "Product & AI",
        // TODO(dawid): confirm you are happy to publish the 15-60 minutes figure (from your CV)
        text: "What I can do with AI: agents on the Claude Agent SDK, LLM output with a strict structure and validation, evals on real data, MCP servers, and interfaces where non-technical people configure AI assistants. One of my agents pre-filled a client onboarding wizard from the client's website, and setup went from hours to 15-60 minutes. The agent does the typing. People still do the deciding.",
        proof: { label: "PR Analyzer", route: "projects", slug: "pr-analyzer" },
      },
    ],
    // TODO(dawid): confirm this describes how you really work (tools come from your CV)
    agentsParagraph:
      "Agents are part of my daily workflow too: Claude Code, MCP servers, custom skills, Markdown specs and parallel agents in git worktrees. In my own LLM products the model answers behind a strict contract: structured output, validation, retries and evals before I believe a word. Models are fast and confident, which is exactly why they need review. I read every diff and turn their mistakes into tests. Claude is right more often than I like to admit.",
    // TODO(dawid): confirm this learning list is what you actually study
    learning: [
      "Python",
      "RAG",
      "vector databases and embeddings",
      "LangChain and LangGraph",
      "LLM observability",
      "fine-tuning",
    ],
  }),
  pl: homeSchema.parse({
    headline: {
      before: "Ekspert od frontendu, full‑stack w praktyce, ",
      loop: "inżynier AI",
      note: "człowiek to sprawdził",
    },
    lede: {
      before:
        "Tworzę produkty i projekty od zera: od pomysłu po kod produkcyjny, z AI jako wsparciem. Mocno wchodzę w AI, ogarniam cały stack i sam rozmawiam z klientem. ",
      marked: "Człowiek zostaje w pętli",
      after: ". Tak, to ja.",
    },
    fit: [
      {
        id: "frontend",
        title: "Frontend",
        text: "React, Next.js, TypeScript i React Native. Interfejsy pełne danych, design systemy, server-driven UI, Core Web Vitals i dostępność. Mój teren. Zapytaj o CSS, odpowiem „to zależy”.",
        proof: { label: "Ta strona", route: "projects", slug: "this-site" },
      },
      {
        id: "full-stack",
        title: "Full-stack",
        text: "Frontend plus wszystko, czego produkt potrzebuje z tyłu: backendy w TypeScripcie nad mikroserwisami, Node i NestJS, auth i multitenancy, płatności, CI/CD na AWS. Python już działa u mnie w produkcyjnym narzędziu, a ja wciąż się go uczę, bo świat AI mówi właśnie nim. W TypeScripcie czuję się swobodnie. Mało efektowne części, dzięki którym te efektowne działają.",
        proof: { label: "PR Analyzer", route: "projects", slug: "pr-analyzer" },
      },
      {
        id: "forward-deployed",
        title: "Forward deployed",
        text: "To, czego klient potrzebuje od kogoś „od środka”: warsztaty odkrywcze, spotkania z interesariuszami, dema po drodze, integracje z systemami, które już ma, i odpowiedzialność za projekt od pierwszej rozmowy do wdrożenia. Nie biorę samych ticketów. Pytam „po co”. Czasem jest niezręcznie. Zwykle warto.",
        proof: { label: "TreeAgent", route: "projects", slug: "treeagent" },
      },
      {
        id: "product-ai",
        title: "Product & AI",
        text: "Co umiem z AI: agentów na Claude Agent SDK, odpowiedzi LLM o ścisłej strukturze z walidacją, ewaluacje na prawdziwych danych, serwery MCP i interfejsy, w których nietechniczni ludzie konfigurują asystentów AI. Jeden z moich agentów uzupełniał kreator wdrożenia klienta na podstawie jego strony, a konfiguracja skróciła się z kilku godzin do 15-60 minut. Agent pisze. Decydują ludzie.",
        proof: { label: "PR Analyzer", route: "projects", slug: "pr-analyzer" },
      },
    ],
    agentsParagraph:
      "Agenci są też częścią mojej codziennej pracy: Claude Code, serwery MCP, własne skille, specyfikacje w Markdownie i równoległe agenty w git worktrees. W moich produktach z LLM model odpowiada w ścisłym kontrakcie: ustrukturyzowane wyjście, walidacja, ponowienia i ewaluacje, zanim uwierzę w choć jedno słowo. Modele są szybkie i pewne siebie, dlatego trzeba je sprawdzać. Czytam każdy diff, a ich błędy zamieniam w testy. Claude ma rację częściej, niż chciałbym przyznać.",
    learning: [
      "Python",
      "RAG",
      "bazy wektorowe i embeddingi",
      "LangChain i LangGraph",
      "obserwowalność LLM",
      "fine-tuning",
    ],
  }),
};

export const getHome = (locale: Locale) => homes[locale];
