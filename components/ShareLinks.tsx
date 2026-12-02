"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { Check, Link2, Mail } from "lucide-react";
import { getDict, localeFromPath } from "@/lib/i18n";

export function ShareLinks({ url, title }: { url: string; title: string }) {
  const dict = getDict(localeFromPath(usePathname()));
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const links = [
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
  ];

  return (
    <div className="no-print flex flex-wrap items-center gap-2" aria-label={dict.share}>
      <p className="mr-1 text-sm font-semibold text-faint">{dict.share}</p>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line bg-card px-3 py-1.5 text-sm font-semibold text-ink hover:bg-paper-deep"
        >
          {link.label}
        </a>
      ))}
      <a
        href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-sm font-semibold text-ink hover:bg-paper-deep"
      >
        <Mail className="size-3.5" aria-hidden />
        {dict.email}
      </a>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-sm font-semibold text-ink hover:bg-paper-deep"
      >
        {copied ? <Check className="size-3.5" aria-hidden /> : <Link2 className="size-3.5" aria-hidden />}
        {copied ? dict.copied : dict.copyLink}
      </button>
    </div>
  );
}
