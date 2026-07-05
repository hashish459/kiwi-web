"use client";
import { Languages } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLang();
  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-full border border-border bg-background/60 backdrop-blur-md p-0.5 ${
        compact ? "text-[11px]" : "text-xs"
      }`}
      role="group"
      aria-label="Language"
    >
      <Languages className="size-3.5 ml-2 text-muted-foreground" />
      {(["en", "ne"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider transition-smooth ${
            lang === l
              ? "bg-primary text-primary-foreground shadow-soft"
              : "text-foreground/70 hover:text-foreground"
          }`}
        >
          {l === "en" ? "EN" : "ने"}
        </button>
      ))}
    </div>
  );
}
