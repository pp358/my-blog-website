import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 rounded-full"
    >
      <span className="grid size-9 place-items-center rounded-full bg-ink" aria-hidden>
        <svg viewBox="0 0 32 32" className="size-5" fill="none">
          <path
            d="M16 6c1.8 2.8 2.2 4.6.4 7.2 2.7-.6 5.6.8 5.6 4.2A6 6 0 1 1 10 17.4c0-3.4 2.9-4.8 5.6-4.2C13.8 10.6 14.2 8.8 16 6Z"
            fill="#F0C27A"
          />
        </svg>
      </span>
      {compact ? (
        <span className="sr-only">Bright Hearth home</span>
      ) : (
        <span className="font-display text-[1.35rem] leading-none tracking-tight text-ink">
          Bright Hearth
        </span>
      )}
    </Link>
  );
}
