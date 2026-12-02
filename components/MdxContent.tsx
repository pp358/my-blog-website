import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { Callout } from "@/components/Callout";
import { withLocale, type Locale } from "@/lib/i18n";

function MdxLink({
  href = "",
  lang,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { lang: Locale }) {
  if (href.startsWith("/")) {
    return (
      <Link href={withLocale(lang, href)} {...rest}>
        {children}
      </Link>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...rest}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function MdxContent({ source, lang }: { source: string; lang: Locale }) {
  return (
    <MDXRemote
      source={source}
      components={{
        Callout,
        a: (props) => <MdxLink {...props} lang={lang} />,
      }}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [rehypeSlug],
        },
      }}
    />
  );
}

export function ArticleBody({
  source,
  proseClass,
  lang,
}: {
  source: string;
  proseClass: string;
  lang: Locale;
}) {
  return (
    <div className={`prose prose-stone ${proseClass}`}>
      <MdxContent source={source} lang={lang} />
    </div>
  );
}
