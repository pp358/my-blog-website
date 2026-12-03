import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Noto_Sans_Devanagari, Noto_Serif_Devanagari, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getDict, isLocale, locales, withLocale } from "@/lib/i18n";
import { absoluteUrl, siteConfig } from "@/lib/site";
import "../globals.css";

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans-family",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display-family",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif-family",
  display: "swap",
});

const hindiSans = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-hi-sans",
  display: "swap",
});

const hindiSerif = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-hi-serif",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "en";
  const dict = getDict(locale);
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: dict.meta.defaultTitle,
      template: `%s · ${dict.meta.siteName}`,
    },
    description: dict.meta.description,
    applicationName: dict.meta.siteName,
    openGraph: {
      type: "website",
      locale: dict.meta.ogLocale,
      siteName: dict.meta.siteName,
      title: dict.meta.defaultTitle,
      description: dict.meta.description,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.siteName,
      description: dict.meta.description,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : "en";
  const dict = getDict(lang);

  return (
    <html
      lang={lang}
      className={`${sans.variable} ${display.variable} ${serif.variable} ${hindiSans.variable} ${hindiSerif.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {dict.skip}
        </a>
        <SiteHeader />
        <main id="content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter lang={lang} />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: siteConfig.publisherName,
            url: siteConfig.url,
            description: dict.meta.description,
            ...(siteConfig.contactEmail ? { email: siteConfig.contactEmail } : {}),
            publishingPrinciples: absoluteUrl(withLocale(lang, "/editorial-policy/")),
          }}
        />
      </body>
    </html>
  );
}
