import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { Container } from "@/components/Container";
import { getCategory, type CategorySlug } from "@/lib/categories";
import { getDict, type Locale } from "@/lib/i18n";
import type { ArticleSummary } from "@/lib/types";

export function CategoryBand({
  lang,
  slug,
  articles,
}: {
  lang: Locale;
  slug: CategorySlug;
  articles: ArticleSummary[];
}) {
  const category = getCategory(lang, slug);
  const dict = getDict(lang);
  if (!category) return null;
  const items = articles.filter((article) => article.category === slug).slice(0, 3);
  if (items.length === 0) return null;
  const tinted = category.tinted;

  return (
    <section
      aria-labelledby={`${slug}-heading`}
      className={tinted ? category.soft : "bg-paper"}
    >
      <Container className="py-16 sm:py-20">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${category.text}`}>
              {category.name}
            </p>
            <h2
              id={`${slug}-heading`}
              className="mt-2 font-display text-4xl tracking-tight text-ink"
            >
              {category.homeHeading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{category.intro}</p>
          </div>
          <Link
            href={category.href}
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink"
          >
            {dict.viewAll}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {items.map((article) => (
            <ArticleCard key={article.href} article={article} lang={lang} />
          ))}
        </div>
      </Container>
    </section>
  );
}
