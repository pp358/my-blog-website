import type { ReactNode } from "react";

const styles = {
  note: "border-line bg-paper",
  example: "border-finance/30 bg-finance-soft",
  caution: "border-motivation/30 bg-motivation-soft",
} as const;

const labels = {
  note: "Note",
  example: "Illustrative example",
  caution: "Please note",
} as const;

export function Callout({
  variant = "note",
  title,
  children,
}: {
  variant?: keyof typeof styles;
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className={`my-10 rounded-2xl border px-5 py-5 not-prose sm:px-6 ${styles[variant]}`}>
      <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-faint">
        {title ?? labels[variant]}
      </p>
      <div className="mt-2 space-y-3 text-base leading-relaxed text-ink [&_p]:m-0">
        {children}
      </div>
    </aside>
  );
}
