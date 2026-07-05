"use client";
import { Megaphone } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";

export function AnnouncementBar() {
  const { t } = useLang();
  return (
    <div className="bg-foreground text-background text-xs sm:text-sm">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-2 flex items-center justify-center gap-2 text-center">
        <Megaphone className="size-3.5 text-gold shrink-0" />
        <span className="text-background/85">{t.announce}</span>
      </div>
    </div>
  );
}
