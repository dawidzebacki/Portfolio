# PLAN.md: strona osobista Dawida Zębackiego (v1)

> Plan dla Claude Code. Czytaj go w całości przed pierwszym krokiem. Pracuj fazami, po każdej fazie zatrzymaj się i pokaż wynik. Zasada projektu: **agent pisze, człowiek decyduje**.

## 1. Kontekst

- Właściciel: Dawid Zębacki, Rumia (Trójmiasto). Tech lead / senior frontend (React, Next.js, TypeScript), buduje agentów AI (Claude Agent SDK, MCP, ewaluacje LLM, human-in-the-loop). Angielski C1.
- Szuka pracy: senior frontend / full stack / AI engineer, etat albo B2B, zdalnie albo Trójmiasto.
- Prowadzi kanał YouTube **Człowiek in the Loop** (AI, praca z agentami).
- Strona ma być **jednym linkiem dla rekrutera**: kim jestem, co zbudowałem, jak pracuję, CV, kontakt.
- Strona sama jest próbką frontendu, więc jakość kodu, wydajność i dostępność są częścią oferty.
- Termin v1: **14–20 grudnia 2026**. Budżet czasu: ok. jeden weekend.
- Budowa strony to też materiał na odcinek 4 („Buduję stronę osobistą z agentem w jeden wieczór”, 4–10 stycznia). Commity mają być małe i czytelne, żeby dało się je pokazać na ekranie.

## 2. Cele i kryteria sukcesu

1. Rekruter w 30 sekund wie: rola, stack, poziom, dostępność, jak się skontaktować.
2. 3 case study z konkretami (problem, moja rola, decyzje, wynik, link do kodu).
3. Lighthouse (mobile) ≥ 95 we wszystkich kategoriach na stronie głównej.
4. WCAG 2.2 AA: kontrast, fokus, nawigacja klawiaturą, poprawne nagłówki.
5. Dobre podglądy linków (Open Graph) na LinkedIn i w komunikatorach.
6. Treść edytowana w plikach MDX, bez CMS.

## 3. Poza zakresem v1

- CMS, panel admina, baza danych, logowanie.
- Blog z komentarzami.
- Formularz kontaktowy z backendem (v1: mailto + link do LinkedIn).
- Strona Wytrzyma? (to osobna strona z linkami w bio).
- Animacje ponad drobne przejścia, tryb 3D, efekty „wow”.
- Wersja polska (patrz decyzje otwarte).

## 4. Stack

| Obszar | Wybór | Uwagi |
| --- | --- | --- |
| Framework | Next.js (App Router), najnowsza stabilna wersja | Statyczne generowanie wszędzie, gdzie się da |
| Język | TypeScript, `strict: true` | Bez `any` |
| Style | Tailwind CSS | Tokeny kolorów i typografii w jednym miejscu |
| Treść | MDX (`@next/mdx` lub `content-collections`) | Frontmatter walidowany przez Zod |
| Fonty | `next/font` | Maks. 2 kroje, self-hosted |
| Obrazy | `next/image` | |
| Wideo | lekki embed YouTube (miniatura + iframe po kliknięciu) | Bez ładowania iframe na starcie |
| OG | `next/og` | Generowane obrazki per strona |
| Analityka | Vercel Analytics albo Plausible | Bez cookies, bez bannera |
| Hosting | Vercel | Preview deploy dla każdego PR |
| Jakość | ESLint, Prettier, `tsc --noEmit`, Playwright (smoke), Lighthouse CI | |
| Menedżer pakietów | pnpm | |

Sprawdź aktualne wersje paczek przed instalacją. Nie dodawaj bibliotek UI (shadcn tylko jeśli naprawdę potrzebny pojedynczy komponent; wtedy zapytaj).

## 5. Mapa strony

```
/                         Przekierowanie do /en lub /pl (Accept-Language)
/{en,pl}                  Strona główna
/{en,pl}/projects         Lista case study
/{en,pl}/projects/[slug]  Case study (MDX, osobny plik na język)
/{en,pl}/videos           Wybrane odcinki Człowieka in the Loop
/en/ai-implementation     Wdrożenia AI dla firm (EN: głównie Polska na miejscu, reszta zdalnie)
/pl/wdrozenia-ai          Wdrożenia AI dla firm spoza IT (B2B, cała Polska)
/uses                     (opcjonalnie) mój setup: Claude Code, MCP, edytor, sprzęt
404                       Własna strona błędu (dwujęzyczna)
```

Ton tekstów: luźny, krótkie zdania, autoironia, puenta na końcu (filtr stylu
Dawida). Poważniej tylko tam, gdzie trzeba: cennik, dane, człowiek w pętli.

### Strona główna (kolejność sekcji)

1. **Hero**: imię i nazwisko, rola („Full-stack engineer, frontend at the core, building AI agents”: ownership od idei do produkcji), jedno zdanie, status dostępności („Open to work: remote / Tricity”), 2 przyciski: „View projects”, „Request CV” (mailto; CV w PDF wysyła Dawid na życzenie, bez CV na stronie).
2. **Where I fit**: 4 krótkie bloki (Frontend, Full-stack, Forward deployed, Product & AI), każdy z jednym dowodem (link do case study). Dzięki temu rekruter każdej z czterech ról widzi swoją rolę nazwaną wprost.
3. **Wybrane projekty**: 3 karty z linkiem do case study.
4. **Jak pracuję z agentami**: krótki akapit o human-in-the-loop + najlepszy odcinek osadzony.
5. **Najnowsze odcinki**: 3 miniatury.
6. **Currently learning**: Python, LangChain, RAG (krótko).
7. **Newsletter**: miejsce na formularz zapisu (w v1 ukryty flagą, start w styczniu).
8. **Kontakt**: e-mail, LinkedIn, GitHub, YouTube.

## 6. Model treści

Treść w `content/`. Frontmatter walidowany Zodem; build ma się wywalić przy brakującym polu.

```ts
// content/projects/*.mdx
{
  title: string
  slug: string
  summary: string          // 1 zdanie do karty
  role: string             // np. "Author, solo"
  stack: string[]
  period: string           // np. "2026"
  status: "live" | "in-progress" | "archived"
  links: { repo?: string; demo?: string; video?: string }
  cover?: string
  order: number
  featured: boolean
}

// content/videos.ts
{ youtubeId: string; title: string; publishedAt: string; featured: boolean }[]

// content/profile.ts
{ name, role, location, availability, email, socials: { linkedin, github, youtube } }
```

Szablon każdego case study: **Problem → Moja rola → Kluczowe decyzje (2–4) → Wynik (liczby) → Czego się nauczyłem → Linki**.

### Projekty do v1

| Projekt | Status | Uwagi |
| --- | --- | --- |
| PR Analyzer | live | Ewaluacja na 40 prawdziwych PR-ach (bez odcinka; odcinki będą o narzędziu FPL). Liczby z README repo. |
| TreeAgent | live | Opis i liczby wpisuje Dawid. |
| Ta strona | live | Case study „zbudowana z agentem”: stack, Lighthouse, czas budowy. |
| Agent FPL | in-progress | Dodać po odcinku 7 (koniec stycznia). W v1 pominąć albo karta „w budowie”. |

**Nie wymyślaj** liczb, opisów projektów, nazw firm ani historii zatrudnienia. Gdzie brakuje danych, wstaw `TODO(dawid): ...` i wypisz wszystkie TODO na koniec fazy.

## 7. Wygląd

- Kierunek: czysto, typograficznie, dużo światła, jeden kolor akcentu. Ma wyglądać jak strona inżyniera, nie agencji.
- Tryb jasny i ciemny (systemowy + przełącznik), bez mrugnięcia przy ładowaniu.
- Mobile first. Szerokość treści ok. 65–75 znaków.
- Zanim zaczniesz kodować UI, zaproponuj 2 warianty kierunku (krój, kolor akcentu, układ hero) w krótkim opisie lub prostym szkicu. Dawid wybiera.
- Awatar / zdjęcie: dostarczy Dawid (`public/avatar.jpg`). Do tego czasu placeholder.

## 8. Fazy pracy

Po każdej fazie: zatrzymaj się, pokaż co zrobione, listę TODO i pytań. Nie przechodź dalej bez zgody.

### Faza 0: Szkielet (ok. 1 h)
- [ ] `create-next-app` z TypeScript, Tailwind, ESLint, App Router, `src/`.
- [ ] Prettier, skrypty: `dev`, `build`, `lint`, `typecheck`, `test:e2e`.
- [ ] `CLAUDE.md` z zasadami z sekcji 10.
- [ ] Layout: header (nawigacja), footer (social), skip link, przełącznik motywu.
- [ ] Repo na GitHubie, podpięcie Vercel, pierwszy deploy „Hello”.
- **Gotowe gdy:** `pnpm build` przechodzi, preview na Vercel działa.

### Faza 1: Treść i model danych (ok. 1 h)
- [ ] Konfiguracja MDX + schematy Zod.
- [ ] `content/profile.ts`, `content/videos.ts`, 3 pliki projektów z szablonem i TODO.
- [ ] Draft tekstów (EN) w stylu Dawida: krótkie zdania, konkret, bez korpo-słów, lekka autoironia. Oznacz jako draft do akceptacji.
- **Gotowe gdy:** Dawid zaakceptował teksty hero i bio.

### Faza 2: Kierunek wizualny (ok. 30 min)
- [ ] 2 warianty (patrz sekcja 7). Dawid wybiera.
- [ ] Tokeny w Tailwind: kolory, typografia, odstępy.

### Faza 3: Strony (ok. 3–4 h)
- [ ] Strona główna (sekcja 5).
- [ ] `/projects` i `/projects/[slug]` z `generateStaticParams`.
- [ ] `/videos` z lekkim embedem YouTube.
- [ ] `/404`.
- **Gotowe gdy:** wszystko działa na 375 px, 768 px, 1280 px i klawiaturą.

### Faza 4: SEO i udostępnianie (ok. 1 h)
- [ ] `metadata` per strona, `sitemap.ts`, `robots.ts`, kanoniczne URL-e.
- [ ] Obrazki OG przez `next/og` (strona główna + case study).
- [ ] JSON-LD `Person` (imię, rola, sameAs: LinkedIn, GitHub, YouTube).
- [ ] Favicon i ikony.
- **Gotowe gdy:** podgląd linku w LinkedIn Post Inspector wygląda dobrze.

### Faza 5: Jakość (ok. 1 h)
- [ ] Lighthouse CI w GitHub Actions (próg 95).
- [ ] Playwright smoke: każda strona się ładuje, linki w nawigacji działają, brak błędów w konsoli.
- [ ] Axe (np. `@axe-core/playwright`) na stronie głównej i case study.
- [ ] Workflow CI: lint, typecheck, build, e2e na każdy PR.
- **Gotowe gdy:** CI zielone, wynik Lighthouse w README.

### Faza 6: Start (ok. 30 min)
- [ ] Podpięcie domeny (Dawid kupuje i konfiguruje DNS; Ty podajesz rekordy).
- [ ] Analityka.
- [ ] README: opis, stack, wynik Lighthouse, „built with Claude Code”, link do odcinka.
- [ ] Lista wszystkich `TODO(dawid)` do uzupełnienia.

### Po v1 (styczeń, osobne zadania)
- Formularz newslettera (włączenie flagi + integracja z wybranym narzędziem).
- Case study agenta FPL.
- Wersja PL (`next-intl`), jeśli zapadnie decyzja.
- `/uses` pod odcinek 2 (setup Claude Code).

## 9. Kiedy pytać człowieka

Zatrzymaj się i zapytaj, zanim:
- dodasz zależność spoza sekcji 4,
- zmienisz strukturę stron albo model treści,
- wpiszesz jakikolwiek fakt o karierze, projektach lub liczbach,
- zrobisz coś na zewnątrz repo (domena, DNS, konta, płatne usługi),
- zrobisz `git push --force`, usuniesz pliki treści albo zmienisz historię.

Nie pytaj o drobiazgi (nazwy zmiennych, kolejność importów, drobne style): zdecyduj i odnotuj w podsumowaniu fazy.

## 10. Zasady do CLAUDE.md

```md
# Zasady projektu
- Jedna faza z PLAN.md naraz; po fazie stop i podsumowanie.
- Małe commity, Conventional Commits (feat:, fix:, chore:, content:).
- Przed commitem: pnpm lint && pnpm typecheck && pnpm build.
- Server Components domyślnie; "use client" tylko gdy potrzebny stan lub zdarzenia.
- Zero danych klientów i byłych pracodawców w treści i kodzie.
- Nie wymyślaj faktów o Dawidzie: TODO(dawid) zamiast zgadywania.
- Dostępność to wymaganie, nie dodatek: semantyczny HTML, alt, fokus, kontrast.
- Teksty na stronie po angielsku; komunikacja z Dawidem po polsku.
```

## 11. Decyzje otwarte (do Dawida)

1. **Domena**: która? (np. imię i nazwisko w `.dev` lub `.pl`). Potrzebna przed fazą 6.
2. **Język strony**: tylko EN w v1 (rekomendacja: role zdalne, rekruterzy międzynarodowi), PL później?
3. **Dostępność na stronie**: czy pisać otwarcie „Open to work”? Na LinkedIn status jest widoczny tylko dla rekruterów, a strona jest publiczna.
4. **Nagrywanie**: budowa v1 w grudniu, odcinek 4 w styczniu. Nagrywać sesję teraz czy w odcinku zbudować v2 / nową sekcję od zera?
5. **Zdjęcie**: kiedy będzie gotowe? (CV w PDF: decyzja 2026-12-06, nie publikujemy na stronie; telefon tylko na życzenie.)
6. **Agent FPL** w v1: pominąć czy karta „w budowie”?

## 12. Pierwszy prompt dla Claude Code

```
Przeczytaj PLAN.md. Zacznij od fazy 0. Zanim cokolwiek zainstalujesz,
wypisz plan kroków dla tej fazy i poczekaj na moje OK.
```
