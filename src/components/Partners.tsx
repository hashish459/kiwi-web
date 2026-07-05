"use client";
import { partners } from "@/data/partners";
import { useLang } from "@/i18n/LanguageProvider";

export function Partners() {
  const { t } = useLang();
  return (
    <section className="py-16 sm:py-20 border-y border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {t.partners.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-foreground text-balance">
            {t.partners.title}
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {partners.map((p) => (
            <div
              key={p}
              className="rounded-xl border border-border bg-card px-4 py-6 text-center shadow-soft hover:shadow-elegant hover:-translate-y-0.5 transition-smooth"
            >
              <span className="font-display text-base font-bold text-foreground/80 tracking-tight">
                {p}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
