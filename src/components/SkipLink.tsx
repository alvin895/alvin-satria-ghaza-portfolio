"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

export default function SkipLink() {
  const { t } = useLanguage();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 focus:rounded-full focus:bg-[#E5484D] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-charcoal focus:shadow-lg focus-visible:outline-[#E5484D]"
    >
      {t.common.skip}
    </a>
  );
}
