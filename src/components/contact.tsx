"use client";

import { useState } from "react";
import { Check, Copy, Github, Linkedin } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/links";

export function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <h2 id="contact-title" className="text-2xl font-bold tracking-tight">
          {t.contact.title}
        </h2>
        <p className="mt-3 max-w-[60ch] text-[#b6c3d3]">{t.contact.text}</p>

        <a
          href={`mailto:${EMAIL}`}
          className="mt-8 block break-all text-[clamp(1.6rem,5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] no-underline decoration-accent-light decoration-2 hover:underline"
        >
          {EMAIL}
        </a>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-md border border-[#2c4560] px-4 py-2 text-sm font-medium transition-colors hover:border-white"
          >
            {copied ? <Check aria-hidden className="h-4 w-4" /> : <Copy aria-hidden className="h-4 w-4" />}
            <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
          </button>
          <a
            href={LINKEDIN}
            className="inline-flex items-center gap-2 rounded-md border border-[#2c4560] px-4 py-2 text-sm font-medium no-underline transition-colors hover:border-white"
          >
            <Linkedin aria-hidden className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href={GITHUB}
            className="inline-flex items-center gap-2 rounded-md border border-[#2c4560] px-4 py-2 text-sm font-medium no-underline transition-colors hover:border-white"
          >
            <Github aria-hidden className="h-4 w-4" />
            GitHub
          </a>
        </div>

        <p className="mt-20 text-sm text-[#7f93aa]">
          © {new Date().getFullYear()} {t.footer}
        </p>
      </div>
    </section>
  );
}
