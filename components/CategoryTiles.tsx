import Link from "next/link";
import { ArticleImage } from "@/components/ArticleImage";
import { Container } from "@/components/Container";
import { getCategories } from "@/lib/categories";
import { getDict, type Locale } from "@/lib/i18n";

export function CategoryTiles({ lang }: { lang: Locale }) {
  const dict = getDict(lang);
  const categories = getCategories(lang);

  return (
    <section aria-labelledby="category-tiles-heading" className="border-b border-line bg-paper">
      <Container className="py-16 sm:py-20">
        <h2 id="category-tiles-heading" className="font-display text-4xl tracking-tight text-ink sm:text-5xl">
          {dict.categoriesHeading}
        </h2>
        <div className="mt-8 grid gap-6 sm:gap-8 md:grid-cols-2">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={category.href}
              className="card-lift group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-[0_14px_40px_rgba(31,26,23,0.06)]"
            >
              <div className="overflow-hidden bg-paper-deep">
                <ArticleImage
                  src={category.image}
                  alt={category.tileAlt}
                  className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col px-6 py-6 sm:px-7 sm:py-7">
                <h3 className={`font-display text-3xl tracking-tight sm:text-4xl ${category.text}`}>
                  {category.name}
                </h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-muted sm:text-lg">
                  {category.homeHeading}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
