import { businessSchema } from "@/lib/content/schemas";

// DRAFT copy (PL) for /wdrozenia-ai. Aimed at non-IT companies, plain language.
// Texts are polished at the end (Dawid's call). No client names (CLAUDE.md).
export const business = businessSchema.parse({
  // TODO(dawid): paste your Calendly link here; until then the CTA opens an e-mail.
  bookingUrl: undefined,
  mailSubject: "Wdrożenia AI: rozmowa",
  title: "Wdrożenia AI w firmach",
  lede: "Pomagam firmom, które nie mają działu IT i wciąż część pracy robią ręcznie. Sprawdzam, co da się zautomatyzować z AI, i wdrażam to tak, żeby ludzie w firmie nadal decydowali.",
  examples: [
    {
      title: "Poczta",
      text: "AI czyta i porządkuje wiadomości, wyciąga z nich to, co ważne, i przygotowuje szkice odpowiedzi. Wysyłasz po sprawdzeniu.",
    },
    {
      title: "Oferty i pisma",
      text: "Pisanie ofert, odpowiedzi i pism na podstawie Waszych wzorów.",
    },
    {
      title: "Przypominajki",
      text: "Terminy, płatności, przeglądy i kontakty z klientami: nic nie wypada z głowy.",
    },
    {
      title: "Dokumenty",
      text: "Wyciąganie danych z faktur, zamówień i listów przewozowych i wpisywanie ich tam, gdzie trzeba.",
    },
    {
      title: "Raporty",
      text: "Zestawienia z kilku źródeł zamiast ręcznego przeklejania do arkusza.",
    },
    {
      title: "Wiedza firmy",
      text: "Asystent, który znajduje odpowiedź w Waszych instrukcjach i dokumentach.",
    },
    {
      title: "Obsługa klientów",
      text: "Odpowiedzi na powtarzalne pytania, a trudniejsze sprawy trafiają do człowieka.",
    },
  ],
  examplesNote:
    "To tylko przykłady. Każda firma ma swoje procesy, więc zaczynam od rozmowy, a nie od gotowego pakietu.",
  steps: [
    {
      title: "Rozmowa",
      tag: "bezpłatnie",
      text: "Opowiadasz, jak pracuje firma i co Was męczy. Rozmawiamy ogólnie, bez żargonu i bez zobowiązań.",
    },
    {
      title: "Audyt",
      tag: "płatny",
      // TODO(dawid): confirm on site, remote, or both
      text: "Sam sprawdzam, jak wyglądają Wasze procesy, i proponuję rozwiązania. Dostajesz opis, co da się poprawić i ile to może kosztować, zanim zdecydujesz o wdrożeniu.",
    },
    {
      title: "Wdrożenie",
      tag: "płatne",
      text: "Wprowadzam wybrane rozwiązania, szkolę zespół, jeśli trzeba, i zostawiam dokumentację.",
    },
    {
      title: "Opieka i rozwój",
      tag: "opcjonalnie, abonament",
      text: "Jeśli chcesz, zostaję pod telefonem: utrzymuję rozwiązania, poprawiam je i rozwijam, gdy firma się zmienia.",
    },
  ],
  pricing: [
    "To nie są koszty rzędu milionów. Cena zależy od tego, jak złożone są procesy, ile osób będzie z rozwiązania korzystać i ile systemów trzeba ze sobą połączyć. Im trudniej i dłużej, tym drożej.",
    "Rozmowa jest bezpłatna. Zakres i cenę audytu ustalamy po niej. Po audycie znasz szacunkowy koszt wdrożenia, zanim zdecydujesz, czy je zamawiasz.",
  ],
  // TODO(dawid): confirm this describes how you really work
  human:
    "AI przygotowuje, człowiek zatwierdza. Nie puszczam automatów, które same wysyłają maile do klientów albo zmieniają dane, dopóki nie wiecie, jak działają, i tego nie chcecie.",
  // TODO(dawid): confirm the data approach (providers, DPA, accounts owned by the client)
  data: [
    "Nie stawiam własnych serwerów. Korzystam ze sprawdzonych dostawców modeli, takich jak Claude, Gemini czy OpenAI, na zasadach, które ustalamy wspólnie.",
    "Przy każdym projekcie ustalamy, jakie dane w ogóle trafią do AI, a jakie zostają u Was. Przekazuję tylko to, co jest potrzebne do zadania.",
    "Jeśli w grę wchodzą dane osobowe, podpisujemy umowę powierzenia przetwarzania danych (RODO). Konta u dostawców mogą być założone na Waszą firmę, wtedy dane i koszty są po Waszej stronie.",
  ],
  about: [
    "Jestem programistą z ponad 7-letnim doświadczeniem. Budowałem aplikacje dla firm w Polsce i za granicą, a ostatnio głównie agentów AI.",
    "Jeden z nich czytał stronę internetową klienta i sam uzupełniał formularz konfiguracji, żeby nikt nie musiał wpisywać tego ręcznie. Do tego pracowałem przy narzędziach do konfigurowania asystentów AI w obsłudze klienta.",
    "Mieszkam w Rumi, współpracuję z firmami z całej Polski. Rozliczam się fakturą (B2B).",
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
      q: "Jak się rozliczamy?",
      a: "Współpracuję B2B i rozliczam się fakturą. Cena zależy od złożoności procesów, liczby osób i liczby systemów do połączenia. Konkretną wycenę wdrożenia dostajesz po audycie.",
    },
    {
      q: "Co z danymi mojej firmy?",
      a: "Ustalamy, jakie dane trafią do AI, a jakie zostają u Was. Przy danych osobowych podpisujemy umowę powierzenia. Szczegóły są w sekcji o danych.",
    },
  ],
});
