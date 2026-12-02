import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { FeaturedArticle } from "@/components/FeaturedArticle";
import { LoadMoreGrid } from "@/components/LoadMoreGrid";
import { getArticlesByCategory, getFeaturedArticle, toSummary } from "@/lib/articles";
import { categorySlugs, getCategory, isCategorySlug } from "@/lib/categories";
import { fill, getDict, isLocale, locales, pageMetadata } from "@/lib/i18n";

type Params = { params: Promise<{ lang: string; category: string }> };

export function generateStaticParams() {
  return locales.flatMap((lang) => categorySlugs.map((category) => ({ lang, category })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, category } = await params;
  if (!isLocale(lang)) return {};
  const copy = getCategory(lang, category);
  if (!copy) return {};
  return pageMetadata(lang, `/${category}/`, copy.name, copy.description);
}

export default async function CategoryPage({ params }: Params) {
  const { lang, category: slug } = await params;
  if (!isLocale(lang) || !isCategorySlug(slug)) notFound();
  const category = getCategory(lang, slug);
  if (!category) notFound();
  const dict = getDict(lang);
  const articles = getArticlesByCategory(lang, slug);
  const featured = getFeaturedArticle(lang, slug);
  const rest = articles.filter((article) => article.href !== featured?.href).map(toSummary);

  return (
    <Container className="py-14 sm:py-20">
      <header className="max-w-3xl">
        <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${category.text}`}>
          {dict.categoryKicker}
        </p>
        <h1 className="mt-3 font-display text-5xl tracking-tight text-ink sm:text-6xl">{category.name}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{category.intro}</p>
      </header>
      {featured ? (
        <div className="mt-12">
          <FeaturedArticle article={toSummary(featured)} lang={lang} eyebrow={dict.startHere} />
        </div>
      ) : (
        <p className="mt-12 text-lg text-muted">{dict.emptyArticles}</p>
      )}
      {rest.length > 0 ? (
        <section aria-labelledby="more-articles" className="mt-16">
          <h2 id="more-articles" className="font-display text-3xl tracking-tight">
            {fill(dict.moreIn, { name: category.name })}
          </h2>
          <div className="mt-8">
            <LoadMoreGrid articles={rest} />
          </div>
        </section>
      ) : null}
    </Container>
  );
}
