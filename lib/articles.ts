import "server-only";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import {
  categorySlugs,
  isCategorySlug,
  type CategorySlug,
} from "@/lib/categories";
import { isLocale, withLocale, type Locale } from "@/lib/i18n";
import type { Article, ArticleSummary, TocItem } from "@/lib/types";

const CONTENT_DIR = path.join(process.cwd(), "content");

function fail(file: string, message: string): never {
  throw new Error(`${file}: ${message}`);
}

function asText(value: unknown, file: string, field: string) {
  if (typeof value !== "string" || !value.trim()) {
    fail(file, `"${field}" must be a non-empty string.`);
  }
  return value.trim();
}

function asDate(value: unknown, file: string, field: string) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  fail(file, `"${field}" must be a date in YYYY-MM-DD form.`);
}

function optionalAge(value: unknown, file: string, field: string) {
  if (value === undefined || value === null || value === "") return undefined;
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isInteger(number) || number < 1 || number > 18) {
    fail(file, `"${field}" must be a whole number of years from 1 to 18.`);
  }
  return number;
}

function asTags(value: unknown, file: string) {
  if (!Array.isArray(value) || value.some((tag) => typeof tag !== "string")) {
    fail(file, `"tags" must be a list of strings.`);
  }
  return value.map((tag) => tag.trim()).filter(Boolean);
}

export function readingMinutes(markdown: string) {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function extractToc(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let inFence = false;

  for (const line of markdown.split("\n")) {
    if (line.trim().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;
    const text = match[2]
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[`*_]/g, "")
      .trim();
    items.push({
      level: match[1].length === 2 ? 2 : 3,
      text,
      id: slugger.slug(text),
    });
  }

  return items;
}

function readArticle(lang: Locale, category: CategorySlug, filePath: string): Article {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const filename = path.basename(filePath);
  const slug = filename.replace(/\.mdx$/, "");
  const label = `content/${lang}/${category}/${filename}`;

  if (data.category !== undefined && data.category !== category) {
    fail(
      label,
      `category "${String(data.category)}" does not match the folder "${category}".`,
    );
  }

  const featuredImage = asText(data.featuredImage, label, "featuredImage");
  if (!featuredImage.startsWith("/")) {
    fail(label, `"featuredImage" must start with / and point at a file in public/.`);
  }

  const imageOnDisk = path.join(
    process.cwd(),
    "public",
    featuredImage.replace(/^\/+/, ""),
  );
  if (!fs.existsSync(imageOnDisk)) {
    fail(
      label,
      `featured image "${featuredImage}" was not found. Add the file under public${featuredImage}.`,
    );
  }

  const body = content.trim();
  const ageMin = optionalAge(data.ageMin, label, "ageMin");
  const ageMax = optionalAge(data.ageMax, label, "ageMax");
  if ((ageMin === undefined) !== (ageMax === undefined)) {
    fail(label, `"ageMin" and "ageMax" must be set together.`);
  }
  if (ageMin !== undefined && ageMax !== undefined && ageMin > ageMax) {
    fail(label, `"ageMin" cannot be greater than "ageMax".`);
  }
  if (category === "bedtime-stories" && ageMin === undefined) {
    fail(label, `bedtime stories need "ageMin" and "ageMax".`);
  }

  const article: Article = {
    title: asText(data.title, label, "title"),
    slug,
    description: asText(data.description, label, "description"),
    category,
    publishedAt: asDate(data.publishedAt, label, "publishedAt"),
    updatedAt: asDate(data.updatedAt, label, "updatedAt"),
    featuredImage,
    featuredImageAlt: asText(data.featuredImageAlt, label, "featuredImageAlt"),
    author: asText(data.author, label, "author"),
    tags: asTags(data.tags, label),
    featured: data.featured === true,
    readingMinutes: readingMinutes(body),
    ageMin,
    ageMax,
    href: withLocale(lang, `/${category}/${slug}/`),
    content: body,
    toc: extractToc(body),
  };

  if (article.updatedAt < article.publishedAt) {
    fail(label, `"updatedAt" cannot be earlier than "publishedAt".`);
  }

  return article;
}

function loadArticles(lang: Locale) {
  const articles: Article[] = [];
  const root = path.join(CONTENT_DIR, lang);

  for (const category of categorySlugs) {
    const dir = path.join(root, category);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".mdx")) continue;
      articles.push(readArticle(lang, category, path.join(dir, file)));
    }
  }

  articles.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : a.title.localeCompare(b.title)));
  return articles;
}

const productionCache = new Map<Locale, Article[]>();

export function getAllArticles(lang: Locale) {
  if (process.env.NODE_ENV === "production" && productionCache.has(lang)) {
    return productionCache.get(lang)!;
  }
  const articles = loadArticles(lang);
  if (process.env.NODE_ENV === "production") productionCache.set(lang, articles);
  return articles;
}

export function getArticlesByCategory(lang: Locale, category: CategorySlug) {
  return getAllArticles(lang).filter((article) => article.category === category);
}

export function getArticle(lang: string, category: string, slug: string) {
  if (!isLocale(lang) || !isCategorySlug(category)) return undefined;
  return getAllArticles(lang).find(
    (article) => article.category === category && article.slug === slug,
  );
}

export function getFeaturedArticle(lang: Locale, category?: CategorySlug) {
  const pool = category ? getArticlesByCategory(lang, category) : getAllArticles(lang);
  return pool.find((article) => article.featured) ?? pool[0];
}

export function getRelatedArticles(lang: Locale, article: Article, limit = 3) {
  return getAllArticles(lang)
    .filter((other) => other.href !== article.href)
    .map((other) => {
      const sharedTags = other.tags.filter((tag) =>
        article.tags.includes(tag),
      ).length;
      const sameCategory = other.category === article.category ? 1 : 0;
      return { other, score: sharedTags * 2 + sameCategory };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.other.publishedAt < b.other.publishedAt ? 1 : -1;
    })
    .slice(0, limit)
    .map((entry) => entry.other);
}

export function toSummary(article: Article): ArticleSummary {
  return {
    title: article.title,
    slug: article.slug,
    description: article.description,
    category: article.category,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
    featuredImage: article.featuredImage,
    featuredImageAlt: article.featuredImageAlt,
    author: article.author,
    tags: article.tags,
    featured: article.featured,
    readingMinutes: article.readingMinutes,
    ageMin: article.ageMin,
    ageMax: article.ageMax,
    href: article.href,
  };
}
