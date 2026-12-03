function optionalEnv(name: string) {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

function contactEmail() {
  const value = optionalEnv("NEXT_PUBLIC_CONTACT_EMAIL");
  if (!value) return undefined;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    console.warn(
      "NEXT_PUBLIC_CONTACT_EMAIL is not a usable email address, so the site will not publish it.",
    );
    return undefined;
  }
  return value;
}

export const siteConfig = {
  name: "Bright Hearth",
  tagline: "Money guides, bedtime stories, and everyday learning.",
  description:
    "Bright Hearth publishes original finance guides, children's bedtime stories, motivational stories, and practical articles on life and learning.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(
    /\/$/,
    "",
  ),
  locale: "en_IN",
  author: "Bright Hearth Editorial Team",
  publisherName: optionalEnv("NEXT_PUBLIC_PUBLISHER_NAME") || "Bright Hearth Editorial Team",
  contactEmail: contactEmail(),
  articlesPerPage: 6,
};

if (
  process.env.NODE_ENV === "production" &&
  !process.env.NEXT_PUBLIC_SITE_URL
) {
  console.warn(
    "NEXT_PUBLIC_SITE_URL is not set. Canonical URLs, the sitemap, and Open Graph links will use https://example.com until you set it and rebuild.",
  );
}

export function absoluteUrl(pathname: string) {
  if (/^https?:\/\//.test(pathname)) return pathname;
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${siteConfig.url}${path}`;
}

const MONTHS = {
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  hi: [
    "जनवरी",
    "फ़रवरी",
    "मार्च",
    "अप्रैल",
    "मई",
    "जून",
    "जुलाई",
    "अगस्त",
    "सितंबर",
    "अक्टूबर",
    "नवंबर",
    "दिसंबर",
  ],
} as const;

export function formatDate(isoDate: string, lang: "en" | "hi" = "en") {
  const [year, month, day] = isoDate.slice(0, 10).split("-");
  const monthName = MONTHS[lang][Number(month) - 1] ?? month;
  return `${Number(day)} ${monthName} ${year}`;
}
