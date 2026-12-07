"use client";

import { useLanguage } from "@/lib/i18n";

export function SiteHeader() {
  const { t, language, setLanguage } = useLanguage();
  const links = [
    { href: "/#projects", label: t.nav.work },
    { href: "/#experience", label: t.nav.experience },
    { href: "/#education", label: t.nav.education },
    { href: "/hobbies/", label: t.nav.hobbies },
    { href: "/#contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-rule/80 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <a href="/" className="font-semibold tracking-tight no-underline">
          Clément Chapard
        </a>
        <nav aria-label="Main" className="flex items-center gap-1 text-sm">
          <ul className="hidden items-center gap-1 sm:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded px-2.5 py-1.5 text-muted no-underline transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setLanguage(language === "en" ? "fr" : "en")}
            aria-label={t.nav.switchLabel}
            lang={language === "en" ? "fr" : "en"}
            className="ml-2 rounded-md border border-rule px-3 py-1 text-muted transition-colors hover:border-ink hover:text-ink"
          >
            {t.nav.switchTo}
          </button>
        </nav>
      </div>
    </header>
  );
}
