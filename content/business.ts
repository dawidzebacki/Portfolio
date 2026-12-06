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
      "Wdrożenia AI w firmach spoza IT: maile, dokumenty, oferty, raporty, porządek w procesach. Bezpłatna rozmowa, wejście do firmy, wdrożenie i opieka. Dawid Zębacki, cała Polska, B2B.",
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
    lede: "Prowadzisz zakład, firmę usługową, magazyn albo biuro? Jeśli ludzie tracą godziny na maile, arkusze i przepisywanie, pewnie da się to ogarnąć. Sprawdzam, co przejmie AI, i wdrażam to tak, żeby nadal decydował człowiek. Bez magii i bez żargonu.",
    examples: [
      {
        title: "Poczta",
        text: "AI czyta skrzynkę, wyciąga to, co ważne, i przygotowuje szkice odpowiedzi. Ty sprawdzasz i wysyłasz. Skrzynka przestaje być zajęciem na pół etatu.",
      },
      {
        title: "Oferty i wyceny",
        text: "Oferta, wycena albo odpowiedź na zapytanie na podstawie Waszych wzorów i cenników. Wzór zostaje Wasz, pisanie od zera znika.",
      },
      {
        title: "Dokumenty",
        text: "Faktury, zamówienia i listy przewozowe trafiają same do arkusza albo programu. Nikt nie przepisuje numerów w poniedziałek rano.",
      },
      {
        title: "Kontrola dokumentów",
        text: "Zamówienie zgadza się z fakturą? AI porównuje i podnosi rękę, gdy coś nie pasuje. Człowiek patrzy tylko na to, co podejrzane.",
      },
      {
        title: "Przypominajki",
        text: "Terminy, płatności, przeglądy i kontakty z klientami. Nic nie wypada z głowy, nawet w piątek o 15:55.",
      },
      {
        title: "Spotkania i telefony",
        text: "Notatki, ustalenia i zadania spisane zaraz po rozmowie. Zamiast „kto miał to zrobić?” w czwartek.",
      },
      {
        title: "Raporty",
        text: "Zestawienia z kilku źródeł zamiast ręcznego przeklejania do arkusza.",
      },
      {
        title: "Łączenie programów",
        text: "Excel, program magazynowy, poczta i CRM, które nie rozmawiają ze sobą. Robię im wspólny język, żeby człowiek nie był tłumaczem.",
      },
      {
        title: "Wiedza firmy",
        text: "Asystent, który znajduje odpowiedź w Waszych instrukcjach i dokumentach. Zamiast pytać tego jednego kolegę, który wszystko pamięta.",
      },
      {
        title: "Obsługa klientów",
        text: "Odpowiedzi na powtarzalne pytania, a trudniejsze sprawy trafiają do człowieka.",
      },
      {
        title: "Opisy i teksty",
        text: "Opisy produktów, ogłoszenia i odpowiedzi na opinie w Waszym tonie. Bez „w dzisiejszym dynamicznym świecie”.",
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
        title: "Wejście do firmy",
        tag: "start współpracy",
        // TODO(dawid): confirm wording of what the fee covers (audit + rollout of what we agree)
        text: "Spędzam z Wami trochę czasu: poznaję systemy, sprawdzam, kto co robi i jak, i wstępnie „klikam”, żeby zobaczyć, gdzie się zacina. W Polsce mogę to robić u Was na miejscu. Potem siadamy jeszcze raz: mówię, co widzę, co bym naprawił i jak. Opłata obejmuje to wejście i wdrożenie tego, co ustalimy, więc nie dostajesz osobnego rachunku za raport.",
      },
      {
        title: "Wdrożenie",
        tag: "to, co ustalimy",
        text: "Wprowadzam wybrane rozwiązania, szkolę zespół, jeśli trzeba, i zostawiam dokumentację. Taką, którą da się przeczytać.",
      },
      {
        title: "Opieka i rozwój",
        tag: "opcjonalnie",
        text: "Są dwie drogi. Z doskoku: odzywasz się, gdy firma czegoś potrzebuje, i przechodzimy cały cykl od nowa. Albo abonament: ustalamy, ile godzin w miesiącu jestem do Waszej dyspozycji, i wtedy utrzymuję, poprawiam i rozwijam rozwiązania na bieżąco.",
      },
    ],
    pricing: [
      "Spokojnie, to nie są koszty rzędu milionów. Cena zależy od tego, jak złożone są procesy, ile osób będzie z rozwiązania korzystać i ile systemów trzeba ze sobą połączyć. Im trudniej i dłużej, tym drożej.",
      "Rozmowa jest bezpłatna. Zakres i cenę współpracy ustalamy po niej, więc wiesz, ile zapłacisz, zanim cokolwiek zacznę.",
    ],
    // TODO(dawid): confirm this describes how you really work
    human:
      "AI przygotowuje, człowiek zatwierdza. Nie puszczam automatów, które same wysyłają maile do klientów albo zmieniają dane, dopóki nie wiecie, jak działają, i tego nie chcecie. Ostatnie słowo ma człowiek.",
    // TODO(dawid): confirm the data approach (providers, DPA, accounts owned by the client)
    data: [
      "Zwykle korzystam ze sprawdzonych dostawców modeli, takich jak Claude, Gemini czy OpenAI, na zasadach, które ustalamy wspólnie.",
      "Przy każdym projekcie ustalamy, jakie dane w ogóle trafią do AI, a jakie zostają u Was. Przekazuję tylko to, co jest potrzebne do zadania.",
      "Jeśli w grę wchodzą dane osobowe, podpisujemy umowę powierzenia przetwarzania danych (RODO). Konta u dostawców mogą być założone na Waszą firmę, wtedy dane i koszty są po Waszej stronie.",
      "Gdy dane są naprawdę wrażliwe, da się postawić własny serwer albo własny model AI. To bardziej złożone i droższe, więc raczej nie dla małych firm z drobnymi sprawami. Ale drzwi są otwarte.",
    ],
    about: [
      "Jestem programistą z ponad 7-letnim doświadczeniem. Budowałem aplikacje dla firm w Polsce i za granicą, a ostatnio głównie agentów AI. Z klientami rozmawiam od lat, więc wiem, że „ma działać po ludzku” to pełna specyfikacja.",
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
        a: "Nie. To rozmowa o tym, czy i w czym mogę pomóc. Płatna jest dopiero współpraca, którą wspólnie ustalimy.",
      },
      {
        q: "Czy przyjedziesz do nas?",
        a: "W Polsce tak, jeśli to ma sens. Z firmami spoza Polski pracuję zdalnie, chyba że współpraca jest naprawdę duża i wyjazd się opłaca.",
      },
      {
        q: "Jak się rozliczamy?",
        a: "Współpracuję B2B i rozliczam się fakturą. Cena zależy od złożoności procesów, liczby osób i liczby systemów do połączenia. Konkretną wycenę dostajesz po rozmowie, przed startem.",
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
      "AI implementation for companies outside IT: e-mail, documents, offers, reports, tidier processes. Free intro call, getting into your company, rollout and support. Dawid Zębacki, on site in Poland, remote elsewhere.",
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
    lede: "Run a workshop, a service company, a warehouse or an office? If your people lose hours to e-mails, spreadsheets and retyping, that can probably be fixed. I find what AI can take over and roll it out so a human stays in charge. No magic, no jargon.",
    examples: [
      {
        title: "E-mail",
        text: "AI reads the inbox, pulls out what matters and drafts replies. You check and send. The inbox stops being a part-time job.",
      },
      {
        title: "Offers and quotes",
        text: "An offer, a quote or a reply to an enquiry built from your own templates and price lists. The template stays yours, writing from scratch goes away.",
      },
      {
        title: "Documents",
        text: "Invoices, orders and waybills land in a spreadsheet or your software on their own. Nobody retypes numbers on Monday morning.",
      },
      {
        title: "Document checks",
        text: "Does the order match the invoice? AI compares and raises a hand when something is off. A human looks only at the suspicious ones.",
      },
      {
        title: "Reminders",
        text: "Deadlines, payments, inspections and customer follow-ups. Nothing slips, not even at 3:55 pm on a Friday.",
      },
      {
        title: "Meetings and calls",
        text: "Notes, decisions and tasks written down right after the conversation. Instead of “who was supposed to do that?” on Thursday.",
      },
      {
        title: "Reports",
        text: "Summaries pulled from several sources instead of copy-pasting into a spreadsheet.",
      },
      {
        title: "Connecting your tools",
        text: "Excel, warehouse software, mail and CRM that do not talk to each other. I give them a common language so a human stops being the translator.",
      },
      {
        title: "Company knowledge",
        text: "An assistant that finds the answer in your manuals and documents. Instead of asking that one colleague who remembers everything.",
      },
      {
        title: "Customer service",
        text: "Answers to repeat questions, while the trickier cases go to a human.",
      },
      {
        title: "Descriptions and copy",
        text: "Product descriptions, listings and replies to reviews in your own tone. Without “in today's fast-paced world”.",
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
        title: "Getting into your company",
        tag: "start of the work",
        // TODO(dawid): confirm wording of what the fee covers (audit + rollout of what we agree)
        text: "I spend some time with you: learn your systems, see who does what and how, and do some first light “clicking” to find where things get stuck. In Poland I can do this on site. Then we sit down again: I tell you what I see, what I would fix and how. The fee covers this and the rollout of what we agree, so there is no separate bill for a report.",
      },
      {
        title: "Rollout",
        tag: "what we agree on",
        text: "I put the chosen solutions in place, train the team if needed and leave documentation. The kind you can actually read.",
      },
      {
        title: "Support and growth",
        tag: "optional",
        text: "Two ways. Ad hoc: you call when the company needs something and we run the whole cycle again. Or a subscription: we agree on a number of hours a month, and I keep things running, fix them and extend them as you go.",
      },
    ],
    pricing: [
      "Relax, this is not million-dollar territory. The price depends on how complex your processes are, how many people will use the solution and how many systems need to be connected. The harder and longer, the more it costs.",
      "The call is free. We agree on the scope and the price of the work afterwards, so you know what you will pay before I start anything.",
    ],
    // TODO(dawid): confirm this describes how you really work
    human:
      "AI prepares, a human approves. I do not ship automations that send e-mails to customers or change data on their own, unless you know how they work and want that. A human has the last word.",
    // TODO(dawid): confirm the data approach (providers, DPA, accounts owned by the client)
    data: [
      "I usually use established model providers such as Claude, Gemini or OpenAI, on terms we agree on together.",
      "In every project we decide which data goes to the AI at all and which stays with you. I pass on only what the task needs.",
      "If personal data is involved, we sign a data processing agreement (GDPR). Provider accounts can be opened in your company's name, so the data and the costs stay on your side.",
      "When the data is truly sensitive, we can run our own server or our own AI model. That is more complex and more expensive, so usually not for small companies with small problems. But the door is open.",
    ],
    about: [
      "I am a software engineer with over 7 years of experience. I have built applications for companies in Poland and abroad, and lately mostly AI agents. I have talked to clients for years, so I know that “it should just work like a human would expect” is a full specification.",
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
        a: "No. It is a conversation about whether and where I can help. Only the work we agree on afterwards is paid.",
      },
      {
        q: "Will you come to our office?",
        a: "In Poland, yes, if it makes sense. With companies outside Poland I work remotely, unless the project is big enough to justify the trip.",
      },
      {
        q: "How does billing work?",
        a: "I work B2B and invoice as a company. The price depends on how complex the processes are, how many people use the solution and how many systems are connected. You get a concrete quote after the call, before we start.",
      },
      {
        q: "What happens to my company's data?",
        a: "We decide which data goes to the AI and which stays with you. For personal data we sign a processing agreement. Details are in the data section.",
      },
    ],
  }),
};

export const getBusiness = (locale: Locale) => businesses[locale];
