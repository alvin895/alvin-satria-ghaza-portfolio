"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";

const clockLocales = {
  en: "en-GB",
  id: "id-ID",
  ar: "ar-EG",
  zh: "zh-CN",
  fr: "fr-FR",
} as const;

export default function SystemStatus() {
  const { t, language } = useLanguage();
  const [clock, setClock] = useState("--:--:--");

  useEffect(() => {
    const update = () => {
      setClock(
        new Intl.DateTimeFormat(clockLocales[language], {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [language]);

  return (
    <div className="flex items-center gap-3 border-s border-border-dark ps-3 font-mono text-[10px] leading-tight text-ivory-muted">
      <span aria-hidden="true" className="text-base">🇮🇩</span>
      <div className="flex min-w-0 flex-col text-[8px] sm:text-[10px]">
        <span>{t.system.city}</span>
        <span>{t.system.country}</span>
      </div>
      <span className="text-ivory">{clock}</span>
      <span>{t.system.timezone}</span>
    </div>
  );
}
