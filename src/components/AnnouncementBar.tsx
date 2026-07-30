"use client";
import { useEffect, useState, useCallback } from "react";
import { Megaphone, Phone, Mail, MapPin } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";

const INTERVAL = 4500; // ms per announcement slide

export function AnnouncementBar() {
  const { lang, t } = useLang();
  const announcements = t.announce as string[];
  const total = announcements.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % total);
  }, [total]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, INTERVAL);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <div
      className="bg-foreground text-background text-xs border-b border-background/10 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-2 flex items-center justify-between gap-4">
        {/* Left: Contact Info (Phone & Email) */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0 text-background/85">
          <a
            href="tel:+9779744620332"
            className="inline-flex items-center gap-1.5 hover:text-gold transition-smooth font-medium"
            title="Call Us"
          >
            <Phone className="size-3.5 text-gold" />
            <span>+977 9744620332</span>
          </a>
          <span className="hidden md:inline text-background/25">|</span>
          <a
            href="mailto:kiwihospitality5@gmail.com"
            className="hidden md:inline-flex items-center gap-1.5 hover:text-gold transition-smooth"
            title="Email Us"
          >
            <Mail className="size-3.5 text-gold" />
            <span>kiwihospitality5@gmail.com</span>
          </a>
        </div>

        {/* Center: Announcement Carousel */}
        <div className="flex-1 flex justify-center text-center relative h-[22px] overflow-hidden min-w-[200px]">
          {announcements.map((slide, i) => (
            <div
              key={i}
              className={`absolute inset-0 flex items-center justify-center gap-1.5 px-2 transition-all duration-500 ease-in-out ${i === index
                  ? "opacity-100 translate-y-0"
                  : i < index || (index === 0 && i === total - 1 && i !== 0)
                    ? "opacity-0 -translate-y-full"
                    : "opacity-0 translate-y-full"
                }`}
              aria-hidden={i !== index}
            >
              <Megaphone className="size-3.5 text-gold shrink-0 hidden sm:inline-block" />
              <span className="text-background/90 font-medium truncate max-w-[260px] sm:max-w-md lg:max-w-lg">
                {slide}
              </span>
            </div>
          ))}
        </div>

        {/* Right: Location Badge */}
        <div className="hidden lg:flex items-center gap-1.5 shrink-0 text-background/70 text-xs">
          <MapPin className="size-3.5 text-gold shrink-0" />
          <span>{lang === "ne" ? "न्यु बनेस्वर, काठमाडौँ, नेपाल" : "New Baneshwor, Kathmandu, Nepal"}</span>
        </div>
      </div>
    </div>
  );
}
