"use client";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { services } from "@/data/services";
import { useLang } from "@/i18n/LanguageProvider";

export default function ServicesPage() {
  const { lang, t } = useLang();
  const L = (v: { en: string; ne: string }) => (lang === "ne" ? v.ne : v.en);

  return (
    <>
      <section className="py-20 sm:py-28 bg-gradient-to-b from-accent/30 to-background">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 text-center animate-fade-up">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.services.eyebrow}</span>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl font-bold text-foreground text-balance">
            {t.services.title}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">{t.services.sub}</p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 space-y-16 sm:space-y-24">
          {services.map((s, i) => (
            <article
              key={s.slug}
              className={`grid lg:grid-cols-2 gap-10 items-center hover-glow-card rounded-3xl p-6 sm:p-8 bg-card border border-border ${i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}
            >
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-elegant aspect-[5/4]">
                  <img src={(s.image as any).src || s.image} alt={L(s.title)} loading="lazy" className="size-full object-cover" />
                </div>
                <div className="absolute -bottom-5 -right-5 hidden sm:block size-24 rounded-2xl bg-gradient-gold shadow-gold" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  0{i + 1} · {L(s.tagline)}
                </span>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-foreground text-balance">
                  {L(s.title)}
                </h2>
                <p className="mt-5 text-muted-foreground text-lg leading-relaxed">{L(s.description)}</p>
                <ul className="mt-7 grid sm:grid-cols-2 gap-3">
                  {s.features.slice(0, 4).map((f) => (
                    <li key={f.en} className="flex items-start gap-2.5 text-foreground/85">
                      <span className="mt-1 size-5 rounded-full bg-accent flex items-center justify-center shrink-0">
                        <Check className="size-3 text-primary" />
                      </span>
                      <span className="text-sm">{L(f)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link href={`/services/${s.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-bold text-white shadow-soft hover:bg-gold hover:text-gold-foreground hover:-translate-y-0.5 transition-smooth"
                  >
                    {t.common.learnMore} <ArrowRight className="size-4" />
                  </Link>
                  <Link href="/contact"
                    className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-smooth text-sm"
                  >
                    {t.common.enquire}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Testimonials tone="muted" />
      <FAQ />
    </>
  );
}
