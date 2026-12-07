"use client";

import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import {
  continentOrder,
  formatDuration,
  formatPace,
  runningRecords,
  visitedCountries,
} from "@/lib/hobbies-data";
import type { MapView } from "@/lib/world-map";
import { Section } from "./section";
import { TravelMap } from "./travel-map";

export function HobbiesIntro() {
  const { t } = useLanguage();

  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-14 pt-12 md:px-8 md:pb-16 md:pt-20">
      <a href="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted no-underline hover:text-ink">
        <ArrowLeft aria-hidden className="h-4 w-4" />
        {t.hobbies.back}
      </a>
      <h1 className="mt-6 text-[clamp(2.5rem,6vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.02em]">
        {t.hobbies.pageTitle}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed">{t.hobbies.intro}</p>
    </section>
  );
}

export function Travel({ views }: { views: { world: MapView; europe: MapView } }) {
  const { t, language } = useLanguage();
  const tr = t.hobbies.travel;
  const continents = continentOrder.filter((c) => visitedCountries.some((v) => v.continent === c));
  const lived = visitedCountries.filter((c) => c.lived).length;

  return (
    <Section id="travel" title={tr.title}>
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-3xl font-bold tracking-tight md:text-4xl">{tr.countriesCount(visitedCountries.length)}</span>
        <span className="text-lg text-muted">
          · {tr.continentsCount(continents.length)} · {tr.livedCount(lived)}
        </span>
      </p>

      <div className="mt-8 rounded-lg border border-rule bg-paper-raised p-3 md:p-5">
        <TravelMap views={views} />
      </div>

      <dl className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {continents.map((c) => (
          <div key={c}>
            <dt className="font-semibold">{tr.continents[c]}</dt>
            <dd className="mt-1 leading-relaxed text-muted">
              {visitedCountries
                .filter((v) => v.continent === c)
                .map((v) => v[language] + (v.lived ? ` (${tr.lived})` : ""))
                .join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Running() {
  const { t } = useLanguage();
  const r = t.hobbies.running;

  return (
    <Section id="running" title={r.title}>
      <p className="max-w-[68ch] leading-relaxed">{r.intro}</p>
      <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
        {runningRecords.map((rec) => (
          <li key={rec.key} className="rounded-lg border border-rule bg-paper-raised p-4 md:p-5">
            <p className="text-sm font-medium text-accent">{r.distances[rec.key]}</p>
            <p className="mt-1 text-3xl font-bold tabular-nums tracking-tight md:text-4xl">
              {formatDuration(rec.seconds)}
            </p>
            <p className="mt-1 text-sm tabular-nums text-muted">
              {formatPace(rec)} {r.pace}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
