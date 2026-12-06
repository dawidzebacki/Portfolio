import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBusiness } from "@content/business";
import { BusinessPage } from "@/components/business-page";
import { languageAlternates, localePath } from "@/lib/i18n/paths";

// This route serves only the "pl" version; /pl/... of the other
// language has its own folder because the slug differs per language.
const locale = "pl" as const;

export function generateStaticParams() {
  return [{ locale }];
}

export async function generateMetadata(): Promise<Metadata> {
  const business = getBusiness(locale);
  return {
    title: business.title,
    description: business.metaDescription,
    alternates: {
      canonical: localePath(locale, "business"),
      languages: languageAlternates("business"),
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  if ((await params).locale !== locale) notFound();
  return <BusinessPage locale={locale} />;
}
