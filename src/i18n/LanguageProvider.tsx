"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { completeTranslations, languageNames, type Language } from "./translations";

type TranslationBundle = (typeof completeTranslations)[Language];

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: TranslationBundle;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function isLanguage(value: string): value is Language {
  return Object.prototype.hasOwnProperty.call(languageNames, value);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.dataset.theme = "dark";
    const updateTitle = () => {
      const title = completeTranslations[language].common.pageTitle;
      if (document.title !== title) document.title = title;
    };
    const observer = new MutationObserver(updateTitle);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    updateTitle();
    return () => observer.disconnect();
  }, [language]);

  const setLanguage = (nextLanguage: Language) => setLanguageState(nextLanguage);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: completeTranslations[language] }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
