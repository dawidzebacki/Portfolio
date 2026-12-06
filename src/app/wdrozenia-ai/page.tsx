import type { Metadata } from "next";
import { business } from "@content/business";
import { profile } from "@content/profile";
import { ButtonLink } from "@/components/button-link";
import { Section } from "@/components/section";
import { toJsonLd } from "@/lib/json-ld";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wdrożenia AI w firmach",
  description:
    "Wdrożenia AI w firmach bez działu IT: maile, dokumenty, przypominajki, raporty. Bezpłatna rozmowa, audyt, wdrożenie i opieka. Dawid Zębacki, cała Polska, B2B.",
  alternates: { canonical: "/wdrozenia-ai" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: business.title,
      serviceType: "Wdrożenia AI i automatyzacja procesów w firmach",
      areaServed: { "@type": "Country", name: "Polska" },
      inLanguage: "pl",
      provider: {
        "@type": "Person",
        name: profile.name,
        url: site.url,
      },
      url: `${site.url}/wdrozenia-ai`,
    },
    {
      "@type": "FAQPage",
      mainEntity: business.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

// The first sentence of `business.human` gets the highlighter.
const firstStop = business.human.indexOf(".") + 1;
const humanLead = business.human.slice(0, firstStop);
const humanRest = business.human.slice(firstStop);

export default function BusinessPage() {
  const ctaHref =
    business.bookingUrl ??
    `mailto:${profile.email}?subject=${encodeURIComponent(business.mailSubject)}`;

  return (
    <div lang="pl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(jsonLd) }}
      />

      <section
        aria-labelledby="biz-title"
        className="max-w-content mx-auto px-4 pt-14 pb-16 sm:pt-20"
      >
        <h1
          id="biz-title"
          className="text-display mb-6 font-medium text-balance"
        >
          {business.title}
        </h1>
        <p className="text-lede text-subtle mb-8 max-w-[44ch]">
          {business.lede}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href={ctaHref} variant="primary">
            Umów bezpłatną rozmowę
          </ButtonLink>
          <a
            href={`mailto:${profile.email}`}
            className="text-label text-accent-text font-mono underline underline-offset-4"
          >
            {profile.email}
          </a>
        </div>
      </section>

      <Section id="przyklady" label="z czym mogę pomóc">
        <ul>
          {business.examples.map((item) => (
            <li
              key={item.title}
              className="border-border grid gap-x-6 border-t py-4 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_1fr]"
            >
              <h3 className="text-title font-medium tracking-tight">
                {item.title}
              </h3>
              <p className="text-subtle">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6">{business.examplesNote}</p>
      </Section>

      <Section id="wspolpraca" label="jak wygląda współpraca">
        <ol>
          {business.steps.map((step, i) => (
            <li
              key={step.title}
              className="border-border grid grid-cols-[2rem_1fr] gap-x-3 border-t py-5 first:border-t-0 first:pt-0"
            >
              <span className="text-label text-subtle font-mono">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-title font-medium tracking-tight">
                  {step.title}{" "}
                  <span className="text-label text-accent-text font-mono font-normal">
                    {step.tag}
                  </span>
                </h3>
                <p className="text-subtle mt-1">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="koszt" label="ile to kosztuje">
        {business.pricing.map((p) => (
          <p key={p} className="mb-4 last:mb-0">
            {p}
          </p>
        ))}
      </Section>

      <Section id="czlowiek" label="człowiek w pętli">
        <p>
          <span className="marker">{humanLead}</span>
          {humanRest}
        </p>
      </Section>

      <Section id="dane" label="bezpieczeństwo danych">
        {business.data.map((p) => (
          <p key={p} className="mb-4 last:mb-0">
            {p}
          </p>
        ))}
      </Section>

      <Section id="o-mnie" label="kim jestem">
        {business.about.map((p) => (
          <p key={p} className="mb-4 last:mb-0">
            {p}
          </p>
        ))}
      </Section>

      <Section id="pytania" label="pytania">
        <dl>
          {business.faq.map((item) => (
            <div
              key={item.q}
              className="border-border border-t py-4 first:border-t-0 first:pt-0"
            >
              <dt className="text-title font-medium tracking-tight">
                {item.q}
              </dt>
              <dd className="text-subtle mt-1">{item.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="kontakt-firmy" label="kontakt">
        <p className="mb-5">
          Najprostszy pierwszy krok to bezpłatna rozmowa. Opowiedz, co Was
          męczy, a ja powiem, czy i jak mogę pomóc.
        </p>
        <ButtonLink href={ctaHref} variant="primary">
          Umów bezpłatną rozmowę
        </ButtonLink>
      </Section>
    </div>
  );
}
