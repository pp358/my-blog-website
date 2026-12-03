import { fill, getDict, type Locale, type PolicyBlock } from "@/lib/i18n";
import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { siteConfig } from "@/lib/site";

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

export function ContactDetails({ lang }: { lang: Locale }) {
  const dict = getDict(lang);
  const email = siteConfig.contactEmail;
  return (
    <div className="not-prose mt-8 rounded-2xl border border-line bg-card px-5 py-4">
      <p className="text-sm font-semibold text-ink">
        {fill(dict.publishedBy, { name: siteConfig.publisherName })}
      </p>
      {email ? (
        <p className="mt-2 text-base">
          <a className="font-semibold text-learning underline decoration-1 underline-offset-4" href={`mailto:${email}`}>
            {email}
          </a>
        </p>
      ) : (
        <p className="mt-2 text-sm leading-relaxed text-muted">{dict.contactUnset}</p>
      )}
    </div>
  );
}
