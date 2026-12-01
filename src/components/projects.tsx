"use client";

import { Github, Play } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { Section } from "./section";
import { Heatmap } from "./heatmap";

type Project = {
  name: string;
  kind: string;
  description: string;
  result?: string;
  stack: string[];
  repo?: string;
  video?: string;
};

export function Projects() {
  const { t } = useLanguage();
  const items = t.work.items as Project[];

  return (
    <Section id="projects" title={t.work.title}>
      <ul className="divide-y divide-rule">
        {items.map((p, i) => (
          <li key={p.name} className={i === 0 ? "pb-10" : "py-10 last:pb-0"}>
            <p className="text-sm font-medium text-accent">{p.kind}</p>
            <h3 className="mt-1 text-xl font-bold tracking-tight md:text-2xl">{p.name}</h3>
            <p className="mt-3 max-w-[68ch] leading-relaxed">{p.description}</p>
            {p.result && (
              <p className="mt-3 max-w-[68ch] border-l-2 border-accent pl-4 font-medium leading-relaxed">{p.result}</p>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
              <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-md bg-chip px-2.5 py-0.5 text-sm text-muted">
                    {s}
                  </li>
                ))}
              </ul>
              {p.repo && (
                <a href={p.repo} className="inline-flex items-center gap-1.5 text-sm font-medium underline">
                  <Github aria-hidden className="h-4 w-4" />
                  {t.work.code}
                </a>
              )}
              {p.video && (
                <a href={p.video} className="inline-flex items-center gap-1.5 text-sm font-medium underline">
                  <Play aria-hidden className="h-4 w-4" />
                  {t.work.video}
                </a>
              )}
            </div>
            {p.name === "JailbreakLLM" && (
              <div className="mt-8">
                <Heatmap />
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
