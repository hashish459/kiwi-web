"use client";
import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { faqs } from "@/data/faqs";
import { useLang } from "@/i18n/LanguageProvider";

type Props = { tone?: "default" | "muted"; max?: number };

export function FAQ({ tone = "default", max }: Props) {
  const { lang, t } = useLang();
  const L = (v: { en: string; ne: string }) => (lang === "ne" ? v.ne : v.en);
  const [open, setOpen] = useState<number | null>(0);
  const items = max ? faqs.slice(0, max) : faqs;

  return (
    <section
      className={`py-20 sm:py-24 ${tone === "muted" ? "bg-secondary/40" : ""}`}
      aria-labelledby="faq-title"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <HelpCircle className="size-3.5" /> {t.faq.eyebrow}
          </span>
          <h2
            id="faq-title"
            className="mt-3 font-display text-4xl sm:text-5xl font-bold text-foreground text-balance"
          >
            {t.faq.title}
          </h2>
          <p className="mt-4 text-muted-foreground">{t.faq.sub}</p>
        </div>

        <ul className="mt-12 space-y-3">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <li
                key={f.q.en}
                className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-accent/40 transition-smooth"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                >
                  <span className="font-display text-lg font-semibold text-foreground">
                    {L(f.q)}
                  </span>
                  <span className="size-8 rounded-full bg-accent flex items-center justify-center shrink-0">
                    {isOpen ? (
                      <Minus className="size-4 text-primary" />
                    ) : (
                      <Plus className="size-4 text-primary" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${i}`}
                    className="px-6 pb-6 -mt-1 text-muted-foreground leading-relaxed"
                  >
                    {L(f.a)}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

