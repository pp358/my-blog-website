import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { SearchResults } from "@/components/SearchResults";
import { getAllArticles, toSummary } from "@/lib/articles";
import { getDict, isLocale, pageMetadata } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDict(lang);
  return {
    ...pageMetadata(lang, "/search/", dict.searchTitle, dict.searchDek),
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDict(lang);
  const articles = getAllArticles(lang).map(toSummary);

  return (
    <Container>
      <Suspense
        fallback={
          <div className="py-16">
            <h1 className="font-display text-4xl tracking-tight">{dict.searchTitle}</h1>
            <p className="mt-3 text-muted">{dict.preparingSearch}</p>
          </div>
        }
      >
        <SearchResults articles={articles} />
      </Suspense>
    </Container>
  );
}
