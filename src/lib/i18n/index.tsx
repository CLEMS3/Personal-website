"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { en, type Translations } from "./en";
import { fr } from "./fr";

export type Language = "en" | "fr";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: en,
});

function readSavedLanguage(): Language | null {
  try {
    const saved = window.localStorage.getItem("language");
    return saved === "en" || saved === "fr" ? saved : null;
  } catch {
    return null;
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const initial = readSavedLanguage() ?? (navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en");
    setLanguageState(initial);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem("language", lang);
    } catch {
      // Storage can be unavailable (private mode); the choice then lasts for this visit only.
    }
  }, []);

  const t = language === "fr" ? fr : en;

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
