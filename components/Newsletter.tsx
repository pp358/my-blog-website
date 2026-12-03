import { getDict, type Locale } from "@/lib/i18n";

export function Newsletter({ lang }: { lang: Locale }) {
  const dict = getDict(lang);
  return (
    <section aria-labelledby="newsletter-title" className="bg-ink text-paper">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e7c98a]">
          {dict.newsletterKicker}
        </p>
        <h2 id="newsletter-title" className="mt-3 max-w-2xl font-display text-4xl tracking-tight sm:text-5xl">
          {dict.newsletterTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#f3ece4]">
          {dict.newsletterNote}
        </p>
      </div>
    </section>
  );
}
