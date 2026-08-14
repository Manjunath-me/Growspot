import type { ReactNode } from 'react';

/**
 * Shared shell for the privacy policy and terms pages.
 *
 * Both documents are a STARTING DRAFT written for a services website that
 * collects a contact form. They have not been reviewed by a lawyer, and the
 * notice at the bottom of each page says so to the reader as well.
 */
export function LegalDoc({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="relative bg-navy pb-20 pt-40 text-paper lg:pt-48">
        <div
          aria-hidden="true"
          className="ambient-brackets-on-navy pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12">
          <h1 className="max-w-[18ch] text-h1">{title}</h1>
          <p className="mt-6 text-micro text-paper/55">Last updated: {updated}</p>
        </div>
      </section>

      <section className="bg-paper py-section">
        <div className="mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12">
          <div className="max-w-[70ch] space-y-10">{children}</div>

          <p className="mt-16 max-w-[70ch] rounded-panel border border-navy/15 bg-navy/[0.03] p-6 text-[0.95rem] leading-relaxed text-navy/70">
            This is a general policy template and has not been reviewed by a lawyer. Replace with
            a legally reviewed version before collecting real customer data.
          </p>
        </div>
      </section>
    </>
  );
}

/** A titled clause block. */
export function Clause({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-h3">{title}</h2>
      <div className="mt-4 space-y-4 text-body text-navy/75">{children}</div>
    </div>
  );
}

export function ClauseList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
