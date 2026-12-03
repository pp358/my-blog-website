import Link from "next/link";
import { ArticleImage } from "@/components/ArticleImage";
import { getCategory } from "@/lib/categories";
import { fill, getDict, type Locale } from "@/lib/i18n";
import { formatDate } from "@/lib/site";
import type { ArticleSummary } from "@/lib/types";

export function ArticleCard({
  article,
  lang,
}: {
  article: ArticleSummary;
  lang: Locale;
}) {
  const category = getCategory(lang, article.category);
  const dict = getDict(lang);

  return (
    <article className="card-lift h-full overflow-hidden rounded-3xl border border-line bg-card">
      <Link href={article.href} className="group flex h-full flex-col">
        <div className="overflow-hidden bg-paper-deep">
          <ArticleImage
            src={article.featuredImage}
            alt={article.featuredImageAlt}
            className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]">
            <span className={`size-1.5 rounded-full ${category?.dot ?? "bg-ink"}`} />
            <span className={category?.text ?? "text-ink"}>{category?.name}</span>
          </p>
          <h3 className="font-display text-[1.55rem] leading-tight tracking-tight text-ink">
            {article.title}
          </h3>
          <p className="line-clamp-3 text-[0.98rem] leading-relaxed text-muted">
            {article.description}
          </p>
          <p className="mt-auto pt-3 text-sm text-faint">
            {article.ageMin && article.ageMax ? (
              <>
                <span>{fill(dict.ages, { min: article.ageMin, max: article.ageMax })}</span>
                <span aria-hidden> · </span>
              </>
            ) : null}
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, lang)}</time>
            <span aria-hidden> · </span>
            <span>
              {article.category === "bedtime-stories"
                ? fill(dict.readAloud, { n: article.readingMinutes })
                : fill(dict.minuteRead, { n: article.readingMinutes })}
            </span>
          </p>
        </div>
      </Link>
    </article>
  );
}
