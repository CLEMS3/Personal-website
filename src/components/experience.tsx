"use client";

import { useLanguage } from "@/lib/i18n";
import { Section } from "./section";

export function Experience() {
  const { t } = useLanguage();

  return (
    <Section id="experience" title={t.experience.title}>
      <ol className="space-y-12">
        {t.experience.items.map((job) => (
          <li key={job.org} className="grid gap-2 md:grid-cols-[9.5rem_1fr] md:gap-8">
            <p className="pt-1 text-sm text-muted tabular-nums">{job.dates}</p>
            <div>
              <h3 className="text-xl font-bold tracking-tight">
                {job.org} <span className="font-normal text-muted">{job.place}</span>
              </h3>
              <p className="mt-0.5 font-medium">{job.role}</p>
              <ul className="mt-3 max-w-[68ch] list-disc space-y-1.5 pl-5 leading-relaxed marker:text-rule">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-12 max-w-[68ch] leading-relaxed text-muted md:ml-[11.5rem]">{t.experience.earlier}</p>
    </Section>
  );
}
