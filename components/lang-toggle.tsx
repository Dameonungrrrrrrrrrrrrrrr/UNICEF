"use client";

import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export function LangToggle() {
  const { lang, setLang } = useI18n();

  return (
    <Button
      variant="ghost"
      size="sm"
      className="rounded-full px-3 font-mono text-xs font-semibold tracking-wide"
      onClick={() => setLang(lang === "en" ? "ru" : "en")}
    >
      {lang === "en" ? "RU" : "EN"}
      <span className="sr-only">Switch language</span>
    </Button>
  );
}
