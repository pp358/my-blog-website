import { getDict, type Locale, type PolicyBlock } from "@/lib/i18n";
import type { ReactNode } from "react";
import { Container } from "@/components/Container";

export function PolicyLayout({
  lang,
  kicker,
  title,
  description,
  children,
}: {
  lang: Locale;
  kicker: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  const dict = getDict(lang);
  return (
    <Container className="py-14 sm:py-20">
      <article className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">
          {kicker}
        </p>
        <h1 className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>
        <div className="mt-6 rounded-2xl border border-motivation/25 bg-motivation-soft px-4 py-3 text-sm leading-relaxed text-ink">
          {dict.policyNote}
        </div>
        <div className="prose prose-learning mt-10">
          {children}
        </div>
      </article>
    </Container>
  );
}

export function PolicyBlocks({ blocks }: { blocks: PolicyBlock[] }) {
  return blocks.map((block, index) => {
    if (block.type === "h2") return <h2 key={index}>{block.text}</h2>;
    if (block.type === "ul") {
      return (
        <ul key={index}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    }
    return <p key={index}>{block.text}</p>;
  });
}

export function ContactForm({ lang }: { lang: Locale }) {
  const dict = getDict(lang);
  return (
    <form className="not-prose mt-6 space-y-4" aria-describedby="contact-form-note">
      <fieldset disabled className="space-y-4">
        <legend className="sr-only">{dict.links.contact}</legend>
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold">
            {dict.contactName}
          </label>
          <input id="contact-name" type="text" className="mt-1 h-11 w-full rounded-xl border border-line bg-card px-3" />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold">
            {dict.contactEmail}
          </label>
          <input id="contact-email" type="email" className="mt-1 h-11 w-full rounded-xl border border-line bg-card px-3" />
        </div>
        <div>
          <label htmlFor="contact-message" className="block text-sm font-semibold">
            {dict.contactMessage}
          </label>
          <textarea id="contact-message" rows={5} className="mt-1 w-full rounded-xl border border-line bg-card px-3 py-2" />
        </div>
        <button type="button" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper">
          {dict.contactButton}
        </button>
      </fieldset>
      <p id="contact-form-note" className="text-sm text-muted">
        {dict.contactFormNote}
      </p>
    </form>
  );
}
