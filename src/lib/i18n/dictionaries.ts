import type { Locale } from "./config";

// UI strings. Style: short sentences, no corporate words, a bit of self-irony.
// Long-form content (home, business, case studies) lives in /content.
const en = {
  meta: {
    siteTitle: "Dawid Zębacki: AI engineer and frontend expert",
    siteDescription:
      "Personal site of Dawid Zębacki: AI engineer, frontend expert, hands-on full-stack. Projects from scratch to production, videos and contact.",
    ogLocale: "en_GB",
  },
  skip: "Skip to content",
  nav: {
    label: "Main",
    projects: "projects",
    videos: "videos",
    business: "AI for business",
    contact: "contact",
  },
  language: { switchTo: "PL: przełącz na polski", short: "PL" },
  theme: {
    label: "Theme",
    switchTo: "Switch to",
    system: "system",
    light: "light",
    dark: "dark",
  },
  status: {
    live: "✓ live",
    "in-progress": "… in progress",
    archived: "archived",
  },
  buttons: { viewProjects: "View projects", requestCv: "Request CV by e-mail" },
  cvSubject: "CV request",
  sections: {
    fit: "where i fit",
    projects: "selected projects",
    allProjects: "all projects",
    agents: "how i work with agents",
    episodes: "latest episodes",
    companies: "for companies",
    contact: "contact",
  },
  home: {
    learningLead: "Currently learning:",
    heroHintText:
      "Run a company outside IT, or want someone to tighten up your processes?",
    heroHintLink: "AI for non-IT companies",
    companiesText:
      "I also help companies outside IT put AI to work in everyday processes and tighten them up, from the first chat to rollout. Mostly in Poland, where I can come on site. Elsewhere, remotely.",
    companiesLink: "AI implementation for non-IT companies",
    contactText:
      "E-mail is the quickest way. I reply to recruiters and to people with interesting problems. Boring problems too, eventually.",
  },
  projectsPage: {
    title: "Projects",
    description:
      "Case studies: problem, my role, key decisions and results. Including the parts that did not go to plan.",
    lede: "Problem, my role, key decisions, results. Including the parts that did not go to plan.",
  },
  projectPage: {
    back: "← projects",
    role: "role",
    period: "period",
    status: "status",
    stack: "stack",
    links: "links",
    demo: "live demo",
    repo: "source code",
    video: "video",
  },
  videosPage: {
    title: "Videos",
    description:
      "Episodes of Człowiek in the Loop: AI and working with agents.",
    lede: "Człowiek in the Loop: AI and working with agents. The episodes are in Polish, the mistakes are universal.",
    empty:
      "No episodes yet. I still have to record them, which is the hard part. The channel is on",
    play: "Play video",
  },
  og: {
    eyebrowBusiness: "for companies · poland · b2b",
    eyebrowCaseStudy: "case study",
    businessSubtitle: "Free chat, getting in, rollout and support.",
  },
};

export type Dictionary = typeof en;

const pl: Dictionary = {
  meta: {
    siteTitle: "Dawid Zębacki: inżynier AI i ekspert od frontendu",
    siteDescription:
      "Strona Dawida Zębackiego: inżynier AI, ekspert od frontendu, full-stack w praktyce. Projekty od zera do produkcji, filmy i kontakt.",
    ogLocale: "pl_PL",
  },
  skip: "Przejdź do treści",
  nav: {
    label: "Główna",
    projects: "projekty",
    videos: "filmy",
    business: "wdrożenia AI",
    contact: "kontakt",
  },
  language: { switchTo: "EN: switch to English", short: "EN" },
  theme: {
    label: "Motyw",
    switchTo: "Przełącz na",
    system: "auto",
    light: "jasny",
    dark: "ciemny",
  },
  status: {
    live: "✓ działa",
    "in-progress": "… w budowie",
    archived: "archiwum",
  },
  buttons: {
    viewProjects: "Zobacz projekty",
    requestCv: "Poproś o CV e-mailem",
  },
  cvSubject: "Prośba o CV",
  sections: {
    fit: "gdzie pasuję",
    projects: "wybrane projekty",
    allProjects: "wszystkie projekty",
    agents: "jak pracuję z agentami",
    episodes: "najnowsze odcinki",
    companies: "dla firm",
    contact: "kontakt",
  },
  home: {
    learningLead: "Czego się uczę:",
    heroHintText:
      "Prowadzisz firmę spoza IT albo szukasz kogoś, kto uporządkuje Ci procesy?",
    heroHintLink: "Wdrożenia AI w firmach spoza IT",
    companiesText:
      "Pomagam też firmom spoza IT wdrożyć AI w codziennych procesach i je uporządkować, od pierwszej rozmowy do wdrożenia. Głównie w Polsce, bo mogę przyjechać na miejsce. Za granicą zdalnie.",
    companiesLink: "Wdrożenia AI w firmach spoza IT",
    contactText:
      "Najszybciej mailem. Odpisuję rekruterom i ludziom z ciekawymi problemami. Z nudnymi też, tylko wolniej.",
  },
  projectsPage: {
    title: "Projekty",
    description:
      "Case study: problem, moja rola, kluczowe decyzje i wyniki. Razem z tym, co nie poszło zgodnie z planem.",
    lede: "Problem, moja rola, kluczowe decyzje, wyniki. Razem z tym, co nie poszło zgodnie z planem.",
  },
  projectPage: {
    back: "← projekty",
    role: "rola",
    period: "okres",
    status: "status",
    stack: "stack",
    links: "linki",
    demo: "demo na żywo",
    repo: "kod źródłowy",
    video: "film",
  },
  videosPage: {
    title: "Filmy",
    description: "Odcinki Człowieka in the Loop: AI i praca z agentami.",
    lede: "Człowiek in the Loop: AI i praca z agentami. Odcinki po polsku, pomyłki międzynarodowe.",
    empty:
      "Jeszcze nic tu nie ma. Odcinki muszę dopiero nagrać, a to najtrudniejsza część. Kanał jest na",
    play: "Odtwórz film",
  },
  og: {
    eyebrowBusiness: "dla firm · polska · b2b",
    eyebrowCaseStudy: "case study",
    businessSubtitle:
      "Bezpłatna rozmowa, wejście do firmy, wdrożenie i opieka.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, pl };
