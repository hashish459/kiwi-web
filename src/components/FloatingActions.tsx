"use client";

import { useEffect, useState } from "react";
import { Phone, ArrowUp, MessageCircle } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";

export function FloatingActions() {
  const { lang } = useLang();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 250);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappMessage = encodeURIComponent(
    lang === "ne"
      ? "नमस्ते किवी हस्पिटालिटी, म सेवाबारे सोधपुछ गर्न चाहन्छु।"
      : "Hello Kiwi Hospitality, I would like to enquire about your services."
  );

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 pointer-events-auto">
      {/* 1. GO TO TOP BUTTON (Appears when scrolled down) */}
      {showTop && (
        <div className="relative flex items-center group/btn">
          <button
            onClick={scrollToTop}
            aria-label="Go to top"
            title={lang === "ne" ? "माथि जानुहोस्" : "Go to top"}
            className="flex items-center justify-center size-11 sm:size-12 rounded-full bg-foreground text-white backdrop-blur-md border border-white/20 shadow-soft hover:bg-gold hover:text-gold-foreground hover:scale-110 transition-all duration-300 animate-in fade-in zoom-in-75 cursor-pointer"
          >
            <ArrowUp className="size-5" />
          </button>
          <span className="absolute right-full mr-3 hidden group-hover/btn:inline-block px-3 py-1.5 rounded-xl bg-foreground text-white text-xs font-semibold whitespace-nowrap shadow-soft animate-in fade-in slide-in-from-right-2">
            {lang === "ne" ? "माथि जानुहोस्" : "Go to top"}
          </span>
        </div>
      )}

      {/* 2. WHATSAPP BUTTON */}
      <div className="relative flex items-center group/btn">
        <a
          href={`https://wa.me/9779744620332?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex items-center justify-center size-12 sm:size-13 rounded-full bg-[#25D366] text-white shadow-soft hover:shadow-elegant hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#25D366]/50"
          title={lang === "ne" ? "व्हाट्सएपमा च्याट गर्नुहोस्" : "Chat on WhatsApp"}
        >
          <MessageCircle className="size-6 fill-current" />
        </a>
        <span className="absolute right-full mr-3 hidden group-hover/btn:inline-block px-3 py-1.5 rounded-xl bg-foreground text-white text-xs font-semibold whitespace-nowrap shadow-soft animate-in fade-in slide-in-from-right-2">
          {lang === "ne" ? "व्हाट्सएप च्याट" : "WhatsApp Chat"}
        </span>
      </div>

      {/* 3. DIRECT PHONE CALL BUTTON */}
      <div className="relative flex items-center group/btn">
        <a
          href="tel:+9779744620332"
          aria-label="Call Kiwi Hospitality"
          className="flex items-center justify-center size-12 sm:size-13 rounded-full bg-foreground text-gold border border-gold/40 shadow-soft hover:shadow-elegant hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold/50"
          title={lang === "ne" ? "सम्पर्क गर्नुहोस्" : "Call +977 9744620332"}
        >
          <Phone className="size-5 text-gold" />
        </a>
        <span className="absolute right-full mr-3 hidden group-hover/btn:inline-block px-3 py-1.5 rounded-xl bg-foreground text-white text-xs font-semibold whitespace-nowrap shadow-soft animate-in fade-in slide-in-from-right-2">
          +977 9744620332
        </span>
      </div>
    </div>
  );
}
