"use client";

import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { Section } from "./section";

export function Education() {
  const { t } = useLanguage();

  return (
    <Section id="education" title={t.education.title}>
      <ul className="space-y-10">
        {t.education.items.map((e) => (
          <li key={e.school} className="grid gap-2 md:grid-cols-[9.5rem_1fr] md:gap-8">
            <p className="pt-1 text-sm text-muted">{e.dates}</p>
            <div>
              <h3 className="text-xl font-bold tracking-tight">
                {e.school} <span className="font-normal text-muted">{e.place}</span>
              </h3>
              <p className="mt-0.5 font-medium">{e.degree}</p>
              <p className="mt-2 max-w-[68ch] leading-relaxed text-muted">{e.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Skills() {
  const { t } = useLanguage();

  return (
    <Section id="skills" title={t.skills.title}>
      <dl className="grid gap-x-10 gap-y-7 md:grid-cols-2">
        {t.skills.groups.map((g) => (
          <div key={g.name}>
            <dt className="font-semibold">{g.name}</dt>
            <dd className="mt-1 leading-relaxed text-muted">{g.items}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Beyond() {
  const { t } = useLanguage();

  return (
    <Section id="beyond" title={t.beyond.title}>
      <ul className="max-w-[68ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-muted">
        {t.beyond.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <a href="/hobbies/" className="mt-5 inline-flex items-center gap-1.5 font-medium text-accent underline">
        {t.beyond.hobbiesLink}
        <ArrowRight aria-hidden className="h-4 w-4" />
      </a>
      <p className="mt-8 font-semibold">{t.beyond.languagesTitle}</p>
      <p className="mt-1 max-w-[68ch] leading-relaxed text-muted">{t.beyond.languages}</p>
    </Section>
  );
}
