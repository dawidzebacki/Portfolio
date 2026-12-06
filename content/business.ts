import type { Locale } from "@/lib/i18n/config";
import { businessSchema, type Business } from "@/lib/content/schemas";

// DRAFT copy for the business page, in the loose house style. Aimed at non-IT
// companies, plain language, a light touch of self-irony; pricing, data and
// "human in the loop" stay on the serious side. No client names (CLAUDE.md).
// Final polish is Dawid's call.
const bookingUrl = "https://calendly.com/dawid-zebacki-media/30min";

const businesses: Record<Locale, Business> = {
  pl: businessSchema.parse({
    bookingUrl,
    mailSubject: "Wdrożenia AI: rozmowa",
    metaDescription:
      "Wdrożenia AI w firmach bez działu IT: maile, dokumenty, przypominajki, raporty. Bezpłatna rozmowa, audyt, wdrożenie i opieka. Dawid Zębacki, cała Polska, B2B.",
    ui: {
      cta: "Umów bezpłatną rozmowę",
      contactText:
        "Najprostszy pierwszy krok to bezpłatna rozmowa. Opowiedz, co Was męczy, a ja powiem, czy i jak mogę pomóc.",
      serviceType: "Wdrożenia AI i automatyzacja procesów w firmach",
      labels: {
        examples: "z czym mogę pomóc",
        steps: "jak wygląda współpraca",
        pricing: "ile to kosztuje",
        human: "człowiek w pętli",
        data: "bezpieczeństwo danych",
        about: "kim jestem",
        faq: "pytania",
        contact: "kontakt",
      },
    },
    title: "Wdrożenia AI w firmach",
    lede: "Pomagam firmom bez działu IT, w których część pracy wciąż robi się ręcznie, bo „tak się zawsze robiło”. Sprawdzam, co da się zautomatyzować z AI, i wdrażam to tak, żeby ludzie nadal decydowali. Bez magii i bez żargonu.",
    examples: [
      {
        title: "Poczta",
        text: "AI czyta skrzynkę, wyciąga to, co ważne, i przygotowuje szkice odpowiedzi. Ty sprawdzasz i wysyłasz. Skrzynka przestaje być zajęciem na pół etatu.",
      },
      {
        title: "Oferty i pisma",
        text: "Oferty, odpowiedzi i pisma na podstawie Waszych wzorów. Wzór zostaje Wasz, pisanie od zera znika.",
      },
      {
        title: "Przypominajki",
        text: "Terminy, płatności, przeglądy i kontakty z klientami. Nic nie wypada z głowy, nawet w piątek o 15:55.",
      },
      {
        title: "Dokumenty",
        text: "Dane z faktur, zamówień i listów przewozowych trafiają same tam, gdzie trzeba. Nikt nie przepisuje numerów w poniedziałek rano.",
      },
      {
        title: "Raporty",
        text: "Zestawienia z kilku źródeł zamiast ręcznego przeklejania do arkusza.",
      },
      {
        title: "Wiedza firmy",
        text: "Asystent, który znajduje odpowiedź w Waszych instrukcjach i dokumentach. Zamiast pytać tego jednego kolegę, który wszystko pamięta.",
      },
      {
        title: "Obsługa klientów",
        text: "Odpowiedzi na powtarzalne pytania, a trudniejsze sprawy trafiają do człowieka.",
      },
    ],
    examplesNote:
      "To tylko przykłady. Każda firma ma swoje procesy, więc zaczynam od rozmowy, nie od gotowego pakietu. Pakiet, który pasuje wszystkim, nie pasuje nikomu.",
    steps: [
      {
        title: "Rozmowa",
        tag: "bezpłatnie",
        text: "Opowiadasz, jak pracuje firma i co Was męczy. Gadamy po ludzku, bez żargonu i bez zobowiązań.",
      },
      {
        title: "Audyt",
        tag: "płatny",
        // TODO(dawid): confirm on site (Poland) / remote wording
        text: "Sam sprawdzam, jak wyglądają Wasze procesy, i proponuję rozwiązania. W Polsce mogę zrobić to u Was na miejscu. Dostajesz opis, co da się poprawić i ile to może kosztować, zanim zdecydujesz o wdrożeniu.",
      },
      {
        title: "Wdrożenie",
        tag: "płatne",
        text: "Wprowadzam wybrane rozwiązania, szkolę zespół, jeśli trzeba, i zostawiam dokumentację. Taką, którą da się przeczytać.",
      },
      {
        title: "Opieka i rozwój",
        tag: "opcjonalnie, abonament",
        text: "Jeśli chcesz, zostaję pod telefonem: utrzymuję rozwiązania, poprawiam je i rozwijam, gdy firma się zmienia.",
      },
    ],
    pricing: [
      "Spokojnie, to nie są koszty rzędu milionów. Cena zależy od tego, jak złożone są procesy, ile osób będzie z rozwiązania korzystać i ile systemów trzeba ze sobą połączyć. Im trudniej i dłużej, tym drożej.",
      "Rozmowa jest bezpłatna. Zakres i cenę audytu ustalamy po niej. Po audycie znasz szacunkowy koszt wdrożenia, zanim zdecydujesz, czy je zamawiasz.",
    ],
    // TODO(dawid): confirm this describes how you really work
    human:
      "AI przygotowuje, człowiek zatwierdza. Nie puszczam automatów, które same wysyłają maile do klientów albo zmieniają dane, dopóki nie wiecie, jak działają, i tego nie chcecie. Ostatnie słowo ma człowiek.",
    // TODO(dawid): confirm the data approach (providers, DPA, accounts owned by the client)
    data: [
      "Nie stawiam własnych serwerów. Korzystam ze sprawdzonych dostawców modeli, takich jak Claude, Gemini czy OpenAI, na zasadach, które ustalamy wspólnie.",
      "Przy każdym projekcie ustalamy, jakie dane w ogóle trafią do AI, a jakie zostają u Was. Przekazuję tylko to, co jest potrzebne do zadania.",
      "Jeśli w grę wchodzą dane osobowe, podpisujemy umowę powierzenia przetwarzania danych (RODO). Konta u dostawców mogą być założone na Waszą firmę, wtedy dane i koszty są po Waszej stronie.",
    ],
    about: [
      "Jestem programistą z ponad 7-letnim doświadczeniem. Budowałem aplikacje dla firm w Polsce i za granicą, a ostatnio głównie agentów AI.",
      "Jeden z nich czytał stronę internetową klienta i sam uzupełniał formularz konfiguracji, żeby nikt nie musiał wpisywać tego ręcznie. Do tego pracowałem przy narzędziach do konfigurowania asystentów AI w obsłudze klienta.",
      "Mieszkam w Rumi i pracuję z firmami z całej Polski. W Polsce mogę przyjechać na miejsce. Rozliczam się fakturą (B2B).",
    ],
    faq: [
      {
        q: "Czy muszę znać się na AI albo mieć dział IT?",
        a: "Nie. Rozmawiamy o Waszych problemach, nie o technologii. Technologię dobieram ja.",
      },
      {
        q: "Czy bezpłatna rozmowa do czegoś zobowiązuje?",
        a: "Nie. To rozmowa o tym, czy i w czym mogę pomóc. Płatny jest dopiero audyt.",
      },
      {
        q: "Czy przyjedziesz do nas?",
        a: "W Polsce tak, jeśli to ma sens. Z firmami spoza Polski pracuję zdalnie, chyba że współpraca jest naprawdę duża i wyjazd się opłaca.",
      },
      {
        q: "Jak się rozliczamy?",
        a: "Współpracuję B2B i rozliczam się fakturą. Cena zależy od złożoności procesów, liczby osób i liczby systemów do połączenia. Konkretną wycenę wdrożenia dostajesz po audycie.",
      },
      {
        q: "Co z danymi mojej firmy?",
        a: "Ustalamy, jakie dane trafią do AI, a jakie zostają u Was. Przy danych osobowych podpisujemy umowę powierzenia. Szczegóły są w sekcji o danych.",
      },
    ],
  }),
  en: businessSchema.parse({
    bookingUrl,
    mailSubject: "AI implementation: intro call",
    metaDescription:
      "AI implementation for companies without an IT department: e-mail, documents, reminders, reports. Free intro call, audit, rollout and support. Dawid Zębacki, on site in Poland, remote elsewhere.",
    ui: {
      cta: "Book a free intro call",
      contactText:
        "The easiest first step is a free call. Tell me what drives your team up the wall, and I will tell you if and how I can help.",
      serviceType: "AI implementation and process automation for companies",
      labels: {
        examples: "what i can help with",
        steps: "how we work together",
        pricing: "what it costs",
        human: "human in the loop",
        data: "data and security",
        about: "who i am",
        faq: "questions",
        contact: "contact",
      },
    },
    title: "AI implementation for companies",
    lede: "I help companies without an IT department, where part of the work is still done by hand because “that is how it has always been done”. I find what AI can take over and roll it out so people stay in charge. No magic, no jargon.",
    examples: [
      {
        title: "E-mail",
        text: "AI reads the inbox, pulls out what matters and drafts replies. You check and send. The inbox stops being a part-time job.",
      },
      {
        title: "Offers and letters",
        text: "Offers, replies and formal letters based on your own templates. The template stays yours, writing from scratch goes away.",
      },
      {
        title: "Reminders",
        text: "Deadlines, payments, inspections and customer follow-ups. Nothing slips, not even at 3:55 pm on a Friday.",
      },
      {
        title: "Documents",
        text: "Data from invoices, orders and waybills lands where it belongs. Nobody retypes numbers on Monday morning.",
      },
      {
        title: "Reports",
        text: "Summaries pulled from several sources instead of copy-pasting into a spreadsheet.",
      },
      {
        title: "Company knowledge",
        text: "An assistant that finds the answer in your manuals and documents. Instead of asking that one colleague who remembers everything.",
      },
      {
        title: "Customer service",
        text: "Answers to repeat questions, while the trickier cases go to a human.",
      },
    ],
    examplesNote:
      "These are only examples. Every company has its own processes, so I start with a conversation, not a ready-made package. A package that fits everyone fits no one.",
    steps: [
      {
        title: "Intro call",
        tag: "free",
        text: "You tell me how the company works and what wears you down. We talk like people, no jargon, no strings attached.",
      },
      {
        title: "Audit",
        tag: "paid",
        // TODO(dawid): confirm on site (Poland) / remote wording
        text: "I look at your processes myself and propose solutions. In Poland I can do it on site. You get a write-up of what can be improved and roughly what it would cost, before you decide on a rollout.",
      },
      {
        title: "Rollout",
        tag: "paid",
        text: "I put the chosen solutions in place, train the team if needed and leave documentation. The kind you can actually read.",
      },
      {
        title: "Support and growth",
        tag: "optional, subscription",
        text: "If you like, I stay on call: I keep things running, fix them and extend them as the company changes.",
      },
    ],
    pricing: [
      "Relax, this is not million-dollar territory. The price depends on how complex your processes are, how many people will use the solution and how many systems need to be connected. The harder and longer, the more it costs.",
      "The call is free. We agree on the scope and the price of the audit afterwards. After the audit you know the estimated cost of the rollout before you decide whether to order it.",
    ],
    // TODO(dawid): confirm this describes how you really work
    human:
      "AI prepares, a human approves. I do not ship automations that send e-mails to customers or change data on their own, unless you know how they work and want that. A human has the last word.",
    // TODO(dawid): confirm the data approach (providers, DPA, accounts owned by the client)
    data: [
      "I do not run my own servers. I use established model providers such as Claude, Gemini or OpenAI, on terms we agree on together.",
      "In every project we decide which data goes to the AI at all and which stays with you. I pass on only what the task needs.",
      "If personal data is involved, we sign a data processing agreement (GDPR). Provider accounts can be opened in your company's name, so the data and the costs stay on your side.",
    ],
    about: [
      "I am a software engineer with over 7 years of experience. I have built applications for companies in Poland and abroad, and lately mostly AI agents.",
      "One of them read a client's website and filled in the setup form on its own, so nobody had to type it all in. I also worked on tools for configuring AI assistants in customer service.",
      "I live in Rumia, Poland. I work mostly with companies in Poland, because I can come to you in person. Elsewhere I work remotely. I invoice as a company (B2B).",
    ],
    faq: [
      {
        q: "Do I need to know AI or have an IT department?",
        a: "No. We talk about your problems, not about technology. I pick the technology.",
      },
      {
        q: "Does the free call commit me to anything?",
        a: "No. It is a conversation about whether and where I can help. Only the audit is paid.",
      },
      {
        q: "Will you come to our office?",
        a: "In Poland, yes, if it makes sense. With companies outside Poland I work remotely, unless the project is big enough to justify the trip.",
      },
      {
        q: "How does billing work?",
        a: "I work B2B and invoice as a company. The price depends on how complex the processes are, how many people use the solution and how many systems are connected. You get a concrete quote for the rollout after the audit.",
      },
      {
        q: "What happens to my company's data?",
        a: "We decide which data goes to the AI and which stays with you. For personal data we sign a processing agreement. Details are in the data section.",
      },
    ],
  }),
};

export const getBusiness = (locale: Locale) => businesses[locale];
