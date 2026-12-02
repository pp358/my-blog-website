"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/Container";
import { getDict, localeFromPath, withLocale } from "@/lib/i18n";

export default function NotFound() {
  const lang = localeFromPath(usePathname() || "/en/");
  const dict = getDict(lang);

  return (
    <Container className="py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">{dict.notFoundKicker}</p>
      <h1 className="mt-3 font-display text-5xl tracking-tight">{dict.notFoundTitle}</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">{dict.notFoundBody}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={withLocale(lang, "/")} className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper">
          {dict.goHome}
        </Link>
        <Link href={withLocale(lang, "/search/")} className="rounded-full border border-line bg-card px-5 py-2.5 text-sm font-semibold">
          {dict.searchArticles}
        </Link>
      </div>
    </Container>
  );
}
