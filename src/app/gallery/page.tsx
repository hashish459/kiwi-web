"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Play,
  Image as ImageIcon,
  Film,
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ExternalLink,
  Filter,
} from "lucide-react";
import { galleryItems, GalleryItem } from "@/data/gallery";
import { useLang } from "@/i18n/LanguageProvider";

export default function GalleryPage() {
  const { lang, t } = useLang();
  const L = (v: { en: string; ne: string }) => (lang === "ne" ? v.ne : v.en);

  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);

  // Touch Swipe Gesture State for Mobile Lightbox
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Filter items based on selected category or type
  const filteredItems = galleryItems.filter((item) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "photo") return item.type === "photo";
    if (activeFilter === "video") return item.type === "video";
    return item.category === activeFilter;
  });

  const selectedItem = selectedItemIndex !== null ? filteredItems[selectedItemIndex] : null;

  // Keyboard navigation for lightbox modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedItemIndex === null) return;
      if (e.key === "Escape") setSelectedItemIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedItemIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1));
      }
      if (e.key === "ArrowRight") {
        setSelectedItemIndex((prev) => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItemIndex, filteredItems.length]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedItemIndex !== null) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [selectedItemIndex]);

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > 40) {
      // Swipe Left -> Next
      setSelectedItemIndex((prev) => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0));
    } else if (distance < -40) {
      // Swipe Right -> Prev
      setSelectedItemIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1));
    }
    setTouchStart(null);
    setTouchEnd(null);
  };

  const filterTabs = [
    { id: "all", label: t.gallery.filterAll },
    { id: "photo", label: t.gallery.filterPhotos },
    { id: "video", label: t.gallery.filterVideos },
    { id: "catering", label: t.gallery.filterCatering },
    { id: "canteen", label: t.gallery.filterCanteen },
    { id: "events", label: t.gallery.filterHospitality },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-accent/30 via-background to-background relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 size-96 rounded-full bg-gold/10 blur-3xl pointer-events-none animate-float" />
        <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8 text-center animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent border border-border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-4 shadow-xs">
            <Sparkles className="size-3.5 text-gold animate-pulse-slow" />
            {t.gallery.eyebrow}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-foreground text-balance">
            {t.gallery.title}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t.gallery.sub}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border/80 shadow-xs">
              <ImageIcon className="size-4 text-gold" />
              <span>{galleryItems.filter((x) => x.type === "photo").length} {lang === "ne" ? "फोटोहरू" : "Photos"}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border/80 shadow-xs">
              <Film className="size-4 text-gold" />
              <span>{galleryItems.filter((x) => x.type === "video").length} {lang === "ne" ? "भिडियो क्लिपहरू" : "HD Video Streams"}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border/80 shadow-xs">
              <Sparkles className="size-4 text-gold" />
              <span>100% {lang === "ne" ? "प्रमाणित सञ्चालन" : "Verified Quality"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* STICKY FILTER BAR */}
      <section className="sticky top-16 sm:top-20 z-40 bg-background/90 backdrop-blur-xl border-y border-border py-4 shadow-sm">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <Filter className="size-4 text-muted-foreground shrink-0 mr-2 hidden sm:block" />
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full whitespace-nowrap transition-smooth cursor-pointer ${
                  activeFilter === tab.id
                    ? "bg-foreground text-white shadow-soft font-bold"
                    : "bg-accent/40 text-foreground/80 hover:bg-accent hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MEDIA GRID SECTION */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          {filteredItems.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground">
              <p className="text-lg font-semibold">{lang === "ne" ? "कुनै मिडिया भेटिएन।" : "No media items match your filter."}</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredItems.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedItemIndex(idx)}
                  className="group relative rounded-3xl overflow-hidden bg-card border border-border shadow-soft hover-glow-card cursor-pointer flex flex-col justify-between"
                >
                  <div className={`relative w-full overflow-hidden ${item.aspect || "aspect-[4/3]"}`}>
                    {item.type === "video" && item.videoUrl ? (
                      <video
                        src={item.videoUrl}
                        poster={(item.image as any).src || item.image}
                        muted
                        loop
                        playsInline
                        onMouseEnter={(e) => e.currentTarget.play()}
                        onMouseLeave={(e) => e.currentTarget.pause()}
                        className="size-full object-cover group-hover:scale-105 transition-all duration-700"
                      />
                    ) : (
                      <img
                        src={(item.image as any).src || item.image}
                        alt={L(item.title)}
                        loading="lazy"
                        className="size-full object-cover group-hover:scale-105 transition-all duration-700"
                      />
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent opacity-60 group-hover:opacity-80 transition-smooth" />

                    {/* Media Type Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/80 backdrop-blur-md border border-white/20 px-3 py-1 text-[11px] font-bold text-white shadow-soft">
                        {item.type === "video" ? (
                          <>
                            <Play className="size-3 text-gold fill-current" /> HD Video
                          </>
                        ) : (
                          <>
                            <ImageIcon className="size-3 text-gold" /> Photo
                          </>
                        )}
                      </span>
                    </div>

                    {/* Video Play Pulse Button Overlay */}
                    {item.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="size-14 rounded-full bg-gold/90 text-gold-foreground flex items-center justify-center shadow-gold group-hover:scale-110 transition-smooth">
                          <Play className="size-6 fill-current ml-0.5" />
                        </div>
                      </div>
                    )}

                    {/* Bottom Caption Overlay */}
                    <div className="absolute bottom-0 inset-x-0 p-5 text-white z-10">
                      <p className="font-display text-lg font-bold leading-snug group-hover:text-gold transition-smooth">
                        {L(item.title)}
                      </p>
                      <p className="mt-1 text-xs text-white/80 line-clamp-2 leading-relaxed">
                        {L(item.caption)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FULLSCREEN MOBILE & DESKTOP LIGHTBOX MODAL */}
      {selectedItem !== null && selectedItemIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-8 bg-foreground/95 backdrop-blur-2xl animate-in fade-in duration-300"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Close Button (Desktop & Tablet) */}
          <button
            onClick={() => setSelectedItemIndex(null)}
            className="absolute top-4 right-4 z-50 p-3 rounded-full bg-white/15 text-white hover:bg-white/30 transition-smooth cursor-pointer border border-white/20 hidden sm:flex"
            aria-label="Close viewer"
          >
            <X className="size-6" />
          </button>

          {/* Desktop Left Prev Button */}
          <button
            onClick={() => setSelectedItemIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1))}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-white/15 text-white hover:bg-white/30 transition-smooth cursor-pointer border border-white/20 hidden sm:flex items-center justify-center"
            aria-label="Previous media"
          >
            <ChevronLeft className="size-6" />
          </button>

          {/* Desktop Right Next Button */}
          <button
            onClick={() => setSelectedItemIndex((prev) => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0))}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-white/15 text-white hover:bg-white/30 transition-smooth cursor-pointer border border-white/20 hidden sm:flex items-center justify-center"
            aria-label="Next media"
          >
            <ChevronRight className="size-6" />
          </button>

          {/* Main Lightbox Content Card */}
          <div
            key={selectedItem.id}
            className="relative w-full max-w-5xl rounded-3xl bg-card border border-border shadow-2xl overflow-hidden flex flex-col lg:flex-row max-h-[85vh] sm:max-h-[90vh] animate-scale-modal"
          >
            {/* Media Player Container */}
            <div className="lg:w-2/3 bg-black flex items-center justify-center relative min-h-[260px] sm:min-h-[350px] lg:min-h-[500px]">
              {selectedItem.type === "video" && selectedItem.videoUrl ? (
                <video
                  src={selectedItem.videoUrl}
                  controls
                  autoPlay
                  className="size-full max-h-[60vh] lg:max-h-[75vh] object-contain"
                />
              ) : (
                <img
                  src={(selectedItem.image as any).src || selectedItem.image}
                  alt={L(selectedItem.title)}
                  className="size-full max-h-[60vh] lg:max-h-[75vh] object-contain"
                />
              )}
            </div>

            {/* Media Details Panel */}
            <div className="lg:w-1/3 p-5 sm:p-8 flex flex-col justify-between overflow-y-auto bg-card text-foreground">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary mb-3">
                  {selectedItem.type === "video" ? (
                    <>
                      <Play className="size-3 text-gold fill-current" /> HD Video Highlight
                    </>
                  ) : (
                    <>
                      <ImageIcon className="size-3 text-gold" /> Photo Showcase
                    </>
                  )}
                </span>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground leading-snug">
                  {L(selectedItem.title)}
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {L(selectedItem.caption)}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-border space-y-2.5 mt-4">
                {selectedItem.projectSlug && (
                  <Link
                    href={`/projects/${selectedItem.projectSlug}`}
                    onClick={() => setSelectedItemIndex(null)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-gold px-5 py-3 text-xs sm:text-sm font-bold text-gold-foreground shadow-gold hover:-translate-y-0.5 transition-smooth"
                  >
                    {lang === "ne" ? "परियोजना विवरण हेर्नुहोस्" : "View Full Project Details"}
                    <ExternalLink className="size-3.5" />
                  </Link>
                )}

                <Link
                  href="/contact"
                  onClick={() => setSelectedItemIndex(null)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-background hover:bg-accent px-5 py-2.5 text-xs sm:text-sm font-semibold text-foreground transition-smooth"
                >
                  {t.common.requestQuote} <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>

            {/* MOBILE FLOATING CONTROLS BAR (Sm:hidden) */}
            <div className="sm:hidden flex items-center justify-between px-4 py-3 bg-foreground text-white border-t border-white/10">
              <button
                onClick={() => setSelectedItemIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1))}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white/15 text-xs font-bold active:scale-95 transition-smooth"
              >
                <ChevronLeft className="size-4" /> {lang === "ne" ? "अघिल्लो" : "Prev"}
              </button>

              <span className="text-xs font-mono font-semibold text-white/80">
                {selectedItemIndex + 1} / {filteredItems.length}
              </span>

              <button
                onClick={() => setSelectedItemIndex((prev) => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0))}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white/15 text-xs font-bold active:scale-95 transition-smooth"
              >
                {lang === "ne" ? "पछिल्लो" : "Next"} <ChevronRight className="size-4" />
              </button>

              <button
                onClick={() => setSelectedItemIndex(null)}
                className="p-2 rounded-full bg-white/20 text-white active:scale-95"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
