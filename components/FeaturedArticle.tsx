import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleImage } from "@/components/ArticleImage";
import { getCategory } from "@/lib/categories";
import { fill, getDict, type Locale } from "@/lib/i18n";
import { formatDate } from "@/lib/site";
import type { ArticleSummary } from "@/lib/types";

export function FeaturedArticle({
  article,
  lang,
  eyebrow,
}: {
  article: ArticleSummary;
  lang: Locale;
  eyebrow?: string;
}) {
  const category = getCategory(lang, article.category);
  const dict = getDict(lang);
  const label = eyebrow ?? dict.featured;

  return (
    <article className="overflow-hidden rounded-[2rem] border border-line bg-card">
      <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
        <Link href={article.href} className="block bg-paper-deep">
          <ArticleImage
            src={article.featuredImage}
            alt={article.featuredImageAlt}
            priority
            className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto lg:min-h-[26rem]"
          />
        </Link>
        <div className="flex flex-col justify-center gap-5 p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">
            {label}
          </p>
          {category ? (
            <Link
              href={category.href}
              className={`w-fit text-sm font-semibold ${category.text}`}
            >
              {category.name}
            </Link>
          ) : null}
          <h2 className="font-display text-4xl leading-[1.12] tracking-tight text-ink sm:text-5xl">
            <Link href={article.href} className="hover:underline decoration-1 underline-offset-4">
              {article.title}
            </Link>
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            {article.description}
          </p>
          <p className="text-sm text-faint">
            <span>{article.author}</span>
            <span aria-hidden> · </span>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, lang)}</time>
            <span aria-hidden> · </span>
            {article.ageMin && article.ageMax ? (
              <>
                <span>{fill(dict.ages, { min: article.ageMin, max: article.ageMax })}</span>
                <span aria-hidden> · </span>
              </>
            ) : null}
            <span>
              {article.category === "bedtime-stories"
                ? fill(dict.readAloud, { n: article.readingMinutes })
                : fill(dict.minuteRead, { n: article.readingMinutes })}
            </span>
          </p>
          <Link
            href={article.href}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper"
          >
            {dict.readArticle}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
