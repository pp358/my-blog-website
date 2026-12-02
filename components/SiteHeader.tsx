"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { getCategories } from "@/lib/categories";
import {
  getDict,
  localeFromPath,
  swapLocale,
  withLocale,
  type Locale,
} from "@/lib/i18n";

function isActive(pathname: string, href: string) {
  const current = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return current === href || current.startsWith(href);
}

function SearchForm({ id, lang }: { id: string; lang: Locale }) {
  const dict = getDict(lang);
  return (
    <form action={withLocale(lang, "/search/")} method="get" role="search" className="relative">
      <label htmlFor={id} className="sr-only">
        {dict.searchLabel}
      </label>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint"
        aria-hidden
      />
      <input
        id={id}
        name="q"
        type="search"
        placeholder={dict.searchPlaceholder}
        className="h-11 w-full rounded-full border border-line bg-card pr-4 pl-10 text-sm text-ink placeholder:text-faint"
      />
    </form>
  );
}

function LanguageSwitcher({ lang, pathname }: { lang: Locale; pathname: string }) {
  const dict = getDict(lang);
  const [search, setSearch] = useState("");
  const options: { id: Locale; label: string }[] = [
    { id: "en", label: "EN" },
    { id: "hi", label: "हि" },
  ];

  useEffect(() => {
    setSearch(window.location.search);
  }, [pathname]);

  return (
    <div className="flex rounded-full border border-line bg-card p-0.5" role="navigation" aria-label={dict.language}>
      {options.map((option) => {
        const current = option.id === lang;
        return (
          <Link
            key={option.id}
            href={swapLocale(`${pathname}${search}`, option.id)}
            hrefLang={option.id}
            lang={option.id}
            aria-current={current ? "true" : undefined}
            className={`rounded-full px-2.5 py-1 text-sm font-semibold ${
              current ? "bg-ink text-paper" : "text-ink"
            }`}
          >
            {option.label}
          </Link>
        );
      })}
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const lang = localeFromPath(pathname);
  const dict = getDict(lang);
  const categories = getCategories(lang);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-5 py-3 sm:px-8">
        <Logo />
        <nav aria-label="Primary" className="ml-4 hidden items-center gap-1 lg:flex">
          {categories.map((category) => {
            const active = isActive(pathname, category.href);
            return (
              <Link
                key={category.slug}
                href={category.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-2 text-sm font-semibold ${
                  active ? "bg-ink text-paper" : "text-ink hover:bg-paper-deep"
                }`}
              >
                {category.shortName}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto hidden w-48 md:block lg:w-56">
          <SearchForm id="header-search" lang={lang} />
        </div>
        <LanguageSwitcher lang={lang} pathname={pathname} />
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-card lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          <span className="sr-only">{open ? dict.closeMenu : dict.openMenu}</span>
        </button>
      </div>
      {open ? (
        <div id="mobile-navigation" className="border-t border-line bg-paper lg:hidden">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-4 sm:px-8">
            <div className="md:hidden">
              <SearchForm id="mobile-search" lang={lang} />
            </div>
            <nav aria-label="Mobile" className="flex flex-col">
              {categories.map((category) => {
                const active = isActive(pathname, category.href);
                return (
                  <Link
                    key={category.slug}
                    href={category.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-2xl px-3 py-3 text-base font-semibold ${
                      active ? `${category.soft} ${category.text}` : "text-ink"
                    }`}
                  >
                    {category.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
