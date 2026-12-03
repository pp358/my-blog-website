import Link from "next/link";
import { Logo } from "@/components/Logo";
import { getCategories } from "@/lib/categories";
import { getDict, withLocale, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

export function SiteFooter({ lang }: { lang: Locale }) {
  const dict = getDict(lang);
  const categories = getCategories(lang);
  const policyLinks = [
    { href: withLocale(lang, "/about/"), label: dict.links.about },
    { href: withLocale(lang, "/contact/"), label: dict.links.contact },
    { href: withLocale(lang, "/editorial-policy/"), label: dict.links.editorial },
    { href: withLocale(lang, "/privacy/"), label: dict.links.privacy },
    { href: withLocale(lang, "/terms/"), label: dict.links.terms },
    { href: withLocale(lang, "/disclaimer/"), label: dict.links.disclaimer },
  ];

  return (
    <footer className="mt-20 border-t border-line bg-card">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{dict.footerBlurb}</p>
          {siteConfig.contactEmail ? (
            <p className="mt-4">
              <a className="text-sm font-semibold text-ink hover:underline" href={`mailto:${siteConfig.contactEmail}`}>
                {siteConfig.contactEmail}
              </a>
            </p>
          ) : null}
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-faint">
            {dict.footerRead}
          </h2>
          <ul className="mt-4 space-y-2">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={category.href} className="text-sm font-semibold text-ink hover:underline">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-faint">
            {dict.footerSite}
          </h2>
          <ul className="mt-4 space-y-2">
            {policyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm font-semibold text-ink hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-sm text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {dict.meta.siteName}. {dict.rights}
          </p>
          <p>{dict.footerIllustrations}</p>
        </div>
      </div>
    </footer>
  );
}
