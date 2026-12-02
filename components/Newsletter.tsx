import { getDict, type Locale } from "@/lib/i18n";

export function Newsletter({ lang }: { lang: Locale }) {
  const dict = getDict(lang);
  return (
    <section aria-labelledby="newsletter-title" className="bg-ink text-paper">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e7c98a]">
            {dict.newsletterKicker}
          </p>
          <h2
            id="newsletter-title"
            className="mt-3 font-display text-4xl tracking-tight sm:text-5xl"
          >
            {dict.newsletterTitle}
          </h2>
          <p id="newsletter-note" className="mt-4 max-w-xl text-base leading-relaxed text-[#f3ece4]">
            {dict.newsletterNote}
          </p>
        </div>
        <fieldset
          disabled
          className="rounded-[1.5rem] border border-white/15 bg-white/5 p-4 sm:p-5"
        >
          <legend className="sr-only">{dict.newsletterLegend}</legend>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              {dict.newsletterEmail}
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              aria-describedby="newsletter-note"
              className="h-12 flex-1 rounded-full border border-white/20 bg-transparent px-4 text-paper placeholder:text-white/50"
            />
            <button
              type="button"
              className="h-12 rounded-full bg-[#e7c98a] px-5 text-sm font-semibold text-ink"
            >
              {dict.newsletterButton}
            </button>
          </div>
        </fieldset>
      </div>
    </section>
  );
}
