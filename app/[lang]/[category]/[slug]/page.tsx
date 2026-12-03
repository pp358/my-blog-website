import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { ArticleImage } from "@/components/ArticleImage";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { ArticleBody } from "@/components/MdxContent";
import { ShareLinks } from "@/components/ShareLinks";
import { TableOfContents } from "@/components/TableOfContents";
import { getAllArticles, getArticle, getRelatedArticles, toSummary } from "@/lib/articles";
import { getCategory, isCategorySlug } from "@/lib/categories";
import { fill, getDict, isLocale, locales, pageMetadata, withLocale } from "@/lib/i18n";
import { absoluteUrl, formatDate, siteConfig } from "@/lib/site";

type Params = { params: Promise<{ lang: string; category: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getAllArticles(lang).map((article) => ({
      lang,
      category: article.category,
      slug: article.slug,
    })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, category, slug } = await params;
  if (!isLocale(lang)) return {};
  const article = getArticle(lang, category, slug);
  if (!article) return {};
  return {
    ...pageMetadata(lang, `/${category}/${slug}/`, article.title, article.description),
    authors: [{ name: article.author, url: withLocale(lang, "/about/") }],
    openGraph: {
      ...pageMetadata(lang, `/${category}/${slug}/`, article.title, article.description).openGraph,
      type: "article",
      publishedTime: `${article.publishedAt}T00:00:00.000Z`,
      modifiedTime: `${article.updatedAt}T00:00:00.000Z`,
      images: [{ url: article.featuredImage, alt: article.featuredImageAlt }],
    },
  };
}

export default async function ArticlePage({ params }: Params) {
  const { lang, category: categorySlug, slug } = await params;
  if (!isLocale(lang) || !isCategorySlug(categorySlug)) notFound();
  const article = getArticle(lang, categorySlug, slug);
  const category = getCategory(lang, categorySlug);
  if (!article || !category) notFound();
  const dict = getDict(lang);
  const related = getRelatedArticles(lang, article).map(toSummary);
  const canonical = absoluteUrl(article.href);

  return (
    <Container className="py-10 sm:py-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          inLanguage: lang,
          headline: article.title,
          description: article.description,
          image: [absoluteUrl(article.featuredImage)],
          datePublished: `${article.publishedAt}T00:00:00.000Z`,
          dateModified: `${article.updatedAt}T00:00:00.000Z`,
          author: {
            "@type": "Organization",
            name: article.author,
            url: absoluteUrl(withLocale(lang, "/about/")),
          },
          publisher: {
            "@type": "Organization",
            name: siteConfig.name,
            url: siteConfig.url,
          },
          mainEntityOfPage: canonical,
          articleSection: category.name,
          keywords: article.tags.join(", "),
          ...(article.ageMin && article.ageMax
            ? { typicalAgeRange: `${article.ageMin}-${article.ageMax}` }
            : {}),
        }}
      />
      <Breadcrumbs
        items={[
          { name: dict.home, href: withLocale(lang, "/") },
          { name: category.name, href: category.href },
          { name: article.title, href: article.href },
        ]}
      />
      <header className="mx-auto mt-8 max-w-3xl">
        <p className={`text-sm font-semibold ${category.text}`}>
          <Link href={category.href}>{category.name}</Link>
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.12] tracking-tight text-ink sm:text-6xl">
          {article.title}
        </h1>
        <p className="mt-5 text-xl leading-relaxed text-muted">{article.description}</p>
        <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-faint">
          <div>
            <dt className="sr-only">{dict.aboutAuthor}</dt>
            <dd>
              <Link href={withLocale(lang, "/about/")} className="font-semibold text-ink hover:underline">
                {article.author}
              </Link>
            </dd>
          </div>
          <div>
            <dt className="inline">{dict.published} </dt>
            <dd className="inline">
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, lang)}</time>
            </dd>
          </div>
          <div>
            <dt className="inline">{dict.updated} </dt>
            <dd className="inline">
              <time dateTime={article.updatedAt}>{formatDate(article.updatedAt, lang)}</time>
            </dd>
          </div>
          {article.ageMin && article.ageMax ? (
            <div>
              <dt className="sr-only">{dict.ageLabel}</dt>
              <dd>{fill(dict.ages, { min: article.ageMin, max: article.ageMax })}</dd>
            </div>
          ) : null}
          <div>
            <dt className="sr-only">{dict.readingTime}</dt>
            <dd>
              {article.category === "bedtime-stories"
                ? fill(dict.readAloud, { n: article.readingMinutes })
                : fill(dict.minuteRead, { n: article.readingMinutes })}
            </dd>
          </div>
        </dl>
        <div className="mt-6">
          <ShareLinks url={canonical} title={article.title} />
        </div>
      </header>
      <figure className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-[1.75rem] border border-line bg-card">
        <ArticleImage src={article.featuredImage} alt={article.featuredImageAlt} priority className="aspect-[16/10] w-full object-cover" />
      </figure>
      {category.slug === "finance" ? (
        <aside className="mx-auto mt-8 max-w-3xl rounded-2xl border border-finance/20 bg-finance-soft px-5 py-4 text-sm leading-relaxed text-ink">
          {dict.financeNotice}
        </aside>
      ) : null}
      <div className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <TableOfContents items={article.toc} lang={lang} />
        <ArticleBody source={article.content} proseClass={category.prose} lang={lang} />
      </div>
      {article.tags.length > 0 ? (
        <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap gap-2">
          {article.tags.map((tag) => (
            <li key={tag}>
              <Link href={`${withLocale(lang, "/search/")}?q=${encodeURIComponent(tag)}`} className="rounded-full bg-paper-deep px-3 py-1 text-sm font-semibold text-ink">
                {tag}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="mt-16 border-t border-line pt-12">
          <h2 id="related-heading" className="font-display text-3xl tracking-tight">{dict.related}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.href} article={item} lang={lang} />
            ))}
          </div>
        </section>
      ) : null}
    </Container>
  );
}
