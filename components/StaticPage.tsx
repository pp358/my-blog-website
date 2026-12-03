import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactDetails, PolicyBlocks, PolicyLayout } from "@/components/PolicyLayout";
import { getDict, isLocale, pageMetadata } from "@/lib/i18n";

type PageKey = keyof ReturnType<typeof getDict>["pages"];

const paths: Record<PageKey, string> = {
  about: "/about/",
  contact: "/contact/",
  privacy: "/privacy/",
  terms: "/terms/",
  disclaimer: "/disclaimer/",
  editorial: "/editorial-policy/",
};

export async function policyMetadata(page: PageKey, params: Promise<{ lang: string }>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const copy = getDict(lang).pages[page];
  return pageMetadata(lang, paths[page], copy.title, copy.description);
}

export async function StaticPage({
  page,
  params,
}: {
  page: PageKey;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = getDict(lang).pages[page];
  return (
    <PolicyLayout lang={lang} kicker={copy.kicker} title={copy.title} description={copy.description}>
      <PolicyBlocks blocks={copy.blocks} />
      {page === "contact" || page === "about" ? <ContactDetails lang={lang} /> : null}
    </PolicyLayout>
  );
}
