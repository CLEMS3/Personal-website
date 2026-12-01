"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { AVATAR, EMAIL, GITHUB, LINKEDIN } from "@/lib/links";
import { Heatmap } from "./heatmap";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 px-5 pb-20 pt-14 md:px-8 md:pt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
      <div className="max-w-xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={AVATAR}
          alt="Clément Chapard"
          width={88}
          height={88}
          className="mb-8 h-[88px] w-[88px] rounded-full border border-rule object-cover"
        />
        <h1 className="text-[clamp(2.75rem,7vw,4.75rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
          Clément Chapard
        </h1>
        <p className="mt-4 text-2xl font-medium tracking-tight text-signal md:text-[1.75rem]">{t.hero.role}</p>
        <p className="mt-6 text-lg leading-relaxed">{t.hero.summary}</p>
        <p className="mt-4 leading-relaxed text-muted">{t.hero.degrees}</p>

        <p className="mt-6 flex items-start gap-2.5 font-medium">
          <span aria-hidden className="mt-[0.45em] h-2 w-2 shrink-0 rounded-full bg-[#2f7d4f]" />
          {t.hero.availability}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-medium text-paper no-underline transition-colors hover:bg-signal-deep"
          >
            <Mail aria-hidden className="h-4 w-4" />
            {t.hero.email}
          </a>
          <a
            href={LINKEDIN}
            className="inline-flex items-center gap-2 rounded-full border border-rule px-4 py-2.5 font-medium no-underline transition-colors hover:border-ink"
          >
            <Linkedin aria-hidden className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href={GITHUB}
            className="inline-flex items-center gap-2 rounded-full border border-rule px-4 py-2.5 font-medium no-underline transition-colors hover:border-ink"
          >
            <Github aria-hidden className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>

      <Heatmap />
    </section>
  );
}
