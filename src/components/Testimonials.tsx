"use client";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { useLang } from "@/i18n/LanguageProvider";

export function Testimonials({ tone = "light" }: { tone?: "light" | "muted" }) {
  const { lang, t } = useLang();
  return (
    <section className={tone === "muted" ? "py-20 sm:py-28 bg-secondary/40" : "py-20 sm:py-28"}>
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {t.testimonials.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-foreground text-balance">
            {t.testimonials.title}
          </h2>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((tm) => (
            <figure
              key={tm.name}
              className="rounded-2xl bg-card border border-border p-6 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth flex flex-col"
            >
              <Quote className="size-7 text-gold/70" />
              <div className="mt-3 flex gap-0.5" aria-label={`${tm.rating} of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`size-4 ${i < tm.rating ? "fill-gold text-gold" : "text-muted"}`}
                  />
                ))}
              </div>
              <blockquote className="mt-4 text-foreground/85 leading-relaxed text-sm flex-1">
                "{lang === "ne" ? tm.quote.ne : tm.quote.en}"
              </blockquote>
              <figcaption className="mt-5 pt-5 border-t border-border">
                <p className="font-display font-bold text-foreground">
                  {lang === "ne" ? tm.nameNe : tm.name}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {lang === "ne" ? tm.role.ne : tm.role.en}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
