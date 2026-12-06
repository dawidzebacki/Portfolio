import { getBusiness } from "@content/business";
import { getProfile } from "@content/profile";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/paths";
import { toJsonLd } from "@/lib/json-ld";
import { site } from "@/lib/site";
import { ButtonLink } from "./button-link";
import { Section } from "./section";

export function BusinessPage({ locale }: { locale: Locale }) {
  const business = getBusiness(locale);
  const profile = getProfile(locale);
  const t = business.ui;
  const url = `${site.url}${localePath(locale, "business")}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: business.title,
        serviceType: t.serviceType,
        areaServed: { "@type": "Country", name: "Poland" },
        inLanguage: locale,
        provider: { "@type": "Person", name: profile.name, url: site.url },
        url,
      },
      {
        "@type": "FAQPage",
        inLanguage: locale,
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
  const ctaHref =
    business.bookingUrl ??
    `mailto:${profile.email}?subject=${encodeURIComponent(business.mailSubject)}`;

  return (
    <div>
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
            {t.cta}
          </ButtonLink>
          <a
            href={`mailto:${profile.email}`}
            className="text-label text-accent-text font-mono underline underline-offset-4"
          >
            {profile.email}
          </a>
        </div>
      </section>

      <Section id="examples" label={t.labels.examples}>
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

      <Section id="steps" label={t.labels.steps}>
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

      <Section id="pricing" label={t.labels.pricing}>
        {business.pricing.map((p) => (
          <p key={p} className="mb-4 last:mb-0">
            {p}
          </p>
        ))}
      </Section>

      <Section id="human" label={t.labels.human}>
        <p>
          <span className="marker">{humanLead}</span>
          {humanRest}
        </p>
      </Section>

      <Section id="data" label={t.labels.data}>
        {business.data.map((p) => (
          <p key={p} className="mb-4 last:mb-0">
            {p}
          </p>
        ))}
      </Section>

      <Section id="about" label={t.labels.about}>
        {business.about.map((p) => (
          <p key={p} className="mb-4 last:mb-0">
            {p}
          </p>
        ))}
      </Section>

      <Section id="faq" label={t.labels.faq}>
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

      <Section id="contact-business" label={t.labels.contact}>
        <p className="mb-5">{t.contactText}</p>
        <ButtonLink href={ctaHref} variant="primary">
          {t.cta}
        </ButtonLink>
      </Section>
    </div>
  );
}
