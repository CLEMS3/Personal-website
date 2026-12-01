"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { AVATAR, EMAIL, GITHUB, LINKEDIN } from "@/lib/links";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-10 px-5 pb-20 pt-14 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16 md:px-8 md:pb-24 md:pt-24"
    >
      <div className="max-w-2xl">
        <h1 className="text-[clamp(2.75rem,7vw,4.5rem)] font-bold leading-[1] tracking-[-0.02em]">Clément Chapard</h1>
        <p className="mt-4 text-2xl font-medium text-accent md:text-[1.75rem]">{t.hero.role}</p>
        <p className="mt-6 text-lg leading-relaxed">{t.hero.summary}</p>
        <p className="mt-4 leading-relaxed text-muted">{t.hero.degrees}</p>

        <p className="mt-6 flex items-start gap-2.5 font-medium">
          <span aria-hidden className="mt-[0.45em] h-2 w-2 shrink-0 rounded-full bg-[#1f8a5b]" />
          {t.hero.availability}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-medium text-white no-underline transition-colors hover:bg-ink"
          >
            <Mail aria-hidden className="h-4 w-4" />
            {t.hero.email}
          </a>
          <a
            href={LINKEDIN}
            className="inline-flex items-center gap-2 rounded-md border border-rule bg-paper-raised px-4 py-2.5 font-medium no-underline transition-colors hover:border-ink"
          >
            <Linkedin aria-hidden className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href={GITHUB}
            className="inline-flex items-center gap-2 rounded-md border border-rule bg-paper-raised px-4 py-2.5 font-medium no-underline transition-colors hover:border-ink"
          >
            <Github aria-hidden className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={AVATAR}
        alt="Clément Chapard"
        width={260}
        height={260}
        className="order-first h-28 w-28 rounded-full border border-rule object-cover md:order-none md:h-[260px] md:w-[260px]"
      />
    </section>
  );
}
