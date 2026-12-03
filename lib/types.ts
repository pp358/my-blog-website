export type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type ArticleSummary = {
  title: string;
  slug: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  featuredImage: string;
  featuredImageAlt: string;
  author: string;
  tags: string[];
  featured: boolean;
  readingMinutes: number;
  ageMin?: number;
  ageMax?: number;
  href: string;
};

export type Article = ArticleSummary & {
  content: string;
  toc: TocItem[];
};
