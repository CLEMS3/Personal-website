import type { ReactNode } from "react";

/** A page section: heading in a narrow left column on large screens, content on the right. */
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-[14rem_1fr] lg:gap-16">
        <h2 id={`${id}-title`} className="text-2xl font-bold tracking-tight lg:sticky lg:top-24 lg:self-start">
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
