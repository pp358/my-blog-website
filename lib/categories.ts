import { getDict, withLocale, type Locale } from "@/lib/i18n";

export const categorySlugs = [
  "finance",
  "bedtime-stories",
  "motivational-stories",
  "life-and-learning",
] as const;

export type CategorySlug = (typeof categorySlugs)[number];

const visuals = {
  finance: {
    text: "text-finance",
    soft: "bg-finance-soft",
    dot: "bg-finance",
    prose: "prose-finance",
    tinted: false,
  },
  "bedtime-stories": {
    text: "text-bedtime",
    soft: "bg-bedtime-soft",
    dot: "bg-bedtime",
    prose: "prose-bedtime",
    tinted: true,
  },
  "motivational-stories": {
    text: "text-motivation",
    soft: "bg-motivation-soft",
    dot: "bg-motivation",
    prose: "prose-motivation",
    tinted: false,
  },
  "life-and-learning": {
    text: "text-learning",
    soft: "bg-learning-soft",
    dot: "bg-learning",
    prose: "prose-learning",
    tinted: true,
  },
} as const;

export type Category = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  href: string;
  description: string;
  intro: string;
  homeHeading: string;
  text: string;
  soft: string;
  dot: string;
  prose: string;
  tinted: boolean;
};

export function isCategorySlug(value: string): value is CategorySlug {
  return (categorySlugs as readonly string[]).includes(value);
}

export function getCategory(lang: Locale, slug: string) {
  if (!isCategorySlug(slug)) return undefined;
  const copy = getDict(lang).categories[slug];
  const visual = visuals[slug];
  return {
    slug,
    ...copy,
    ...visual,
    href: withLocale(lang, `/${slug}/`),
  } satisfies Category;
}

export function getCategories(lang: Locale) {
  return categorySlugs.map((slug) => getCategory(lang, slug)!);
}
