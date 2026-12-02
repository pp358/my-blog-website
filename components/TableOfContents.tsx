import { getDict, type Locale } from "@/lib/i18n";
import type { TocItem } from "@/lib/types";

export function TableOfContents({ items, lang }: { items: TocItem[]; lang: Locale }) {
  const label = getDict(lang).onThisPage;
  if (items.length === 0) return null;

  const list = (
    <ol className="space-y-2">
      {items.map((item) => (
        <li key={item.id} className={item.level === 3 ? "pl-4" : undefined}>
          <a href={`#${item.id}`} className="text-sm leading-snug text-muted hover:text-ink hover:underline">
            {item.text}
          </a>
        </li>
      ))}
    </ol>
  );

  const mobileList = (
    <ol className="space-y-2">
      {items.map((item) => (
        <li key={item.id} className={item.level === 3 ? "pl-4" : undefined}>
          <a href={`#${item.id}`} className="text-sm leading-snug text-muted hover:text-ink hover:underline">
            {item.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className="no-print rounded-2xl border border-line bg-card p-4 lg:hidden">
        <summary className="cursor-pointer text-sm font-semibold text-ink">
          {label}
        </summary>
        <nav aria-label="Table of contents" className="mt-4">
          {mobileList}
        </nav>
      </details>
      <nav aria-label="Table of contents" className="no-print sticky top-28 hidden lg:block">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-faint">
          {label}
        </p>
        <div className="mt-4">{list}</div>
      </nav>
    </>
  );
}
