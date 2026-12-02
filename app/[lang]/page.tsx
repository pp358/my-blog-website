import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Search } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { ArticleImage } from "@/components/ArticleImage";
import { CategoryBand } from "@/components/CategoryBand";
import { Container } from "@/components/Container";
import { FeaturedArticle } from "@/components/FeaturedArticle";
import { JsonLd } from "@/components/JsonLd";
import { Newsletter } from "@/components/Newsletter";
import { getAllArticles, getFeaturedArticle, toSummary } from "@/lib/articles";
import { getCategories } from "@/lib/categories";
import { getDict, isLocale, pageMetadata, withLocale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDict(lang);
  return {
    ...pageMetadata(lang, "/", dict.meta.defaultTitle, dict.meta.description),
    title: { absolute: dict.meta.defaultTitle },
    openGraph: {
      ...pageMetadata(lang, "/", dict.meta.defaultTitle, dict.meta.description).openGraph,
      images: [{ url: "/images/home/reading-room.svg", alt: dict.heroImageAlt }],
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw;
  const dict = getDict(lang);
  const articles = getAllArticles(lang).map(toSummary);
  const featured = getFeaturedArticle(lang);
  const featuredSummary = featured ? toSummary(featured) : undefined;
  const latest = articles.filter((article) => article.href !== featuredSummary?.href).slice(0, 4);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: dict.meta.siteName,
          inLanguage: lang,
          url: absoluteUrl(withLocale(lang, "/")),
          description: dict.meta.description,
          potentialAction: {
            "@type": "SearchAction",
            target: `${absoluteUrl(withLocale(lang, "/search/"))}?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }}
      />
      <section className="border-b border-line">
        <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div className="rise">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">
              {dict.heroKicker}
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[1.08] tracking-tight text-ink sm:text-6xl">
              {dict.heroTitle}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{dict.heroDek}</p>
            <form action={withLocale(lang, "/search/")} method="get" role="search" className="relative mt-8 max-w-xl">
              <label htmlFor="hero-search" className="sr-only">
                {dict.searchLabel}
              </label>
              <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-faint" aria-hidden />
              <input
                id="hero-search"
                name="q"
                type="search"
                placeholder={dict.heroSearchPlaceholder}
                className="h-14 w-full rounded-full border border-line bg-card pr-28 pl-12 text-base placeholder:text-faint"
              />
              <button type="submit" className="absolute top-1.5 right-1.5 h-11 rounded-full bg-ink px-4 text-sm font-semibold text-paper">
                {dict.search}
              </button>
            </form>
            <div className="mt-6 flex flex-wrap gap-2">
              {getCategories(lang).map((category) => (
                <Link
                  key={category.slug}
                  href={category.href}
                  className={`rounded-full px-3 py-1.5 text-sm font-semibold ${category.soft} ${category.text}`}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          <figure className="overflow-hidden rounded-[2rem] border border-line bg-card">
            <ArticleImage
              src="/images/home/reading-room.svg"
              alt={dict.heroImageAlt}
              priority
              className="aspect-[5/4] w-full object-cover"
            />
          </figure>
        </Container>
      </section>

      {featuredSummary ? (
        <section aria-label={dict.featured} className="bg-paper">
          <Container className="py-16 sm:py-20">
            <FeaturedArticle article={featuredSummary} lang={lang} />
          </Container>
        </section>
      ) : (
        <Container className="py-20">
          <p className="text-lg text-muted">{dict.emptyArticles}</p>
        </Container>
      )}

      {getCategories(lang).map((category) => (
        <CategoryBand key={category.slug} lang={lang} slug={category.slug} articles={articles} />
      ))}

      {latest.length > 0 ? (
        <section aria-labelledby="latest-heading" className="border-t border-line">
          <Container className="py-16 sm:py-20">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">{dict.latestKicker}</p>
              <h2 id="latest-heading" className="mt-2 font-display text-4xl tracking-tight">
                {dict.latestHeading}
              </h2>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {latest.map((article) => (
                <ArticleCard key={article.href} article={article} lang={lang} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <Newsletter lang={lang} />
    </>
  );
}
