"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArticleCard } from "@/components/ArticleCard";
import { getDict, localeFromPath } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import type { ArticleSummary } from "@/lib/types";

export function LoadMoreGrid({ articles }: { articles: ArticleSummary[] }) {
  const lang = localeFromPath(usePathname());
  const dict = getDict(lang);
  const [count, setCount] = useState(siteConfig.articlesPerPage);
  const visible = articles.slice(0, count);

  if (articles.length === 0) return null;

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((article) => (
          <ArticleCard key={article.href} article={article} lang={lang} />
        ))}
      </div>
      {count < articles.length ? (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setCount((value) => value + siteConfig.articlesPerPage)}
            className="rounded-full border border-line bg-card px-5 py-2.5 text-sm font-semibold text-ink hover:bg-paper-deep"
          >
            {dict.showMore}
          </button>
        </div>
      ) : null}
    </div>
  );
}
