"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { getCategory } from "@/lib/categories";
import { fill, getDict, localeFromPath } from "@/lib/i18n";
import type { ArticleSummary } from "@/lib/types";

function matches(article: ArticleSummary, query: string, lang: ReturnType<typeof localeFromPath>) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;
  const category = getCategory(lang, article.category);
  const haystack = [
    article.title,
    article.description,
    article.author,
    category?.name ?? "",
    article.tags.join(" "),
  ]
    .join(" ")
    .toLowerCase();
  return terms.every((term) => haystack.includes(term));
}

export function SearchResults({ articles }: { articles: ArticleSummary[] }) {
  const params = useSearchParams();
  const pathname = usePathname();
  const lang = localeFromPath(pathname);
  const dict = getDict(lang);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setQuery(params.get("q") ?? "");
  }, [params]);

  const results = articles.filter((article) => matches(article, query, lang));
  const trimmed = query.trim();

  return (
    <div className="py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">
        {dict.searchKicker}
      </p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl tracking-tight text-ink sm:text-5xl">
        {trimmed ? fill(dict.searchResults, { query: trimmed }) : dict.searchTitle}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        {dict.searchDek}
      </p>
      <form action={`${pathname.endsWith("/") ? pathname : `${pathname}/`}`} method="get" role="search" className="relative mt-8 max-w-xl">
        <label htmlFor="page-search" className="sr-only">
          {dict.searchLabel}
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-faint"
          aria-hidden
        />
        <input
          id="page-search"
          name="q"
          type="search"
          defaultValue={trimmed}
          key={trimmed}
          placeholder={dict.searchPagePlaceholder}
          className="h-14 w-full rounded-full border border-line bg-card pr-5 pl-12 text-base text-ink placeholder:text-faint"
        />
      </form>
      <p className="mt-6 text-sm text-faint" aria-live="polite">
        {fill(dict.articleCount, { n: results.length })}
      </p>
      {results.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((article) => (
            <ArticleCard key={article.href} article={article} lang={lang} />
          ))}
        </div>
      ) : (
        <p className="mt-8 max-w-xl text-lg text-muted">
          {dict.noResults}
        </p>
      )}
    </div>
  );
}
