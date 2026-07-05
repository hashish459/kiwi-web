"use client";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Star, Sparkles, Phone, ClipboardList, ChefHat, Utensils, Award } from "lucide-react";
import { getService, services } from "@/data/services";
import { useLang } from "@/i18n/LanguageProvider";



export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const s = services.find(x => x.slug === params.slug);
  if (!s) return notFound();
  const { lang, t } = useLang();
  const L = (v: { en: string; ne: string }) => (lang === "ne" ? v.ne : v.en);

  const others = services.filter((x) => x.slug !== s.slug);
  const unitLabel = (u: "perPerson" | "perMonth" | "perEvent") =>
    u === "perPerson" ? t.common.perPerson : u === "perMonth" ? t.common.perMonth : t.common.perEvent;

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[72svh] flex items-end overflow-hidden bg-foreground">
        <img src={(s.image as any).src || s.image} alt={L(s.title)} className="absolute inset-0 size-full object-cover scale-105 animate-[heroZoom_20s_ease-in-out_infinite_alternate]" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/70 to-foreground/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_color-mix(in_oklab,_var(--gold)_22%,_transparent),_transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 py-20 w-full">
          <Link href="/services"
            className="inline-flex items-center gap-2 text-background/80 hover:text-gold text-sm transition-smooth"
          >
            <ArrowLeft className="size-4" /> {t.nav.services}
          </Link>
          <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-background/10 backdrop-blur-md border border-background/20 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-background">
            <Sparkles className="size-3.5 text-gold" />
            {L(s.tagline)}
          </span>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-background text-balance leading-[1.05] max-w-4xl">
            {L(s.title)}
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-background/85 max-w-2xl leading-relaxed">
            {L(s.description)}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground shadow-gold hover:-translate-y-0.5 transition-smooth"
            >
              {t.common.requestQuote} <ArrowRight className="size-4" />
            </Link>
            <a
              href="tel:+9779744620332"
              className="inline-flex items-center gap-2 rounded-full bg-background/10 backdrop-blur-md border border-background/30 px-7 py-3.5 text-sm font-semibold text-background hover:bg-background/20 transition-smooth"
            >
              <Phone className="size-4" /> +977 9744620332
            </a>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { v: "500+", l: lang === "ne" ? "सम्पन्न कार्यक्रम" : "Events delivered" },
            { v: "20+", l: lang === "ne" ? "कर्पोरेट ग्राहक" : "Corporate clients" },
            { v: "98%", l: lang === "ne" ? "पुनः अर्डर दर" : "Repeat order rate" },
            { v: "24/7", l: lang === "ne" ? "सहयोग टोली" : "Support team" },
          ].map((st) => (
            <div key={st.l} className="text-center sm:text-left">
              <p className="font-display text-3xl sm:text-4xl font-bold text-foreground">{st.v}</p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{st.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <p className="text-lg sm:text-xl text-foreground/85 leading-relaxed">{L(s.description)}</p>
            <p className="mt-5 text-muted-foreground text-base leading-relaxed">{L(s.longDescription)}</p>
          </div>
          <div className="rounded-2xl bg-card border border-border p-7 shadow-soft h-fit">
            <h3 className="font-display text-xl font-bold text-foreground">{t.common.whatYouGet}</h3>
            <ul className="mt-5 space-y-3">
              {s.features.map((f) => (
                <li key={f.en} className="flex items-start gap-3 text-foreground/85 text-sm">
                  <span className="mt-0.5 size-5 rounded-full bg-accent flex items-center justify-center shrink-0">
                    <Check className="size-3 text-primary" />
                  </span>
                  <span>{L(f)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-accent/20 to-background">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {lang === "ne" ? "हाम्रो प्रक्रिया" : "How we work"}
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-foreground text-balance">
              {lang === "ne" ? "योजनादेखि कार्यान्वयनसम्म" : "From brief to flawless delivery"}
            </h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: ClipboardList, t: lang === "ne" ? "१. सल्लाह" : "1. Consultation", d: lang === "ne" ? "तपाईंको आवश्यकता, बजेट र मिति बुझ्ने।" : "Understand your needs, budget and dates." },
              { icon: ChefHat, t: lang === "ne" ? "२. योजना" : "2. Planning", d: lang === "ne" ? "मेनु, टोली र लोजिस्टिकको विस्तृत योजना।" : "Detailed menu, team and logistics plan." },
              { icon: Utensils, t: lang === "ne" ? "३. कार्यान्वयन" : "3. Execution", d: lang === "ne" ? "प्रशिक्षित टोलीद्वारा निर्दोष सेवा।" : "Flawless service from a trained brigade." },
              { icon: Award, t: lang === "ne" ? "४. समीक्षा" : "4. Review", d: lang === "ne" ? "फिडब्याक र निरन्तर सुधार।" : "Feedback loop and continuous refinement." },
            ].map((step, i) => (
              <div
                key={i}
                className="relative rounded-2xl bg-card border border-border p-6 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth"
              >
                <div className="size-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-soft">
                  <step.icon className="size-6 text-primary-foreground" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-foreground">{step.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* PACKAGES */}
      <section className="py-20 sm:py-24 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {t.common.ourPackages}
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-foreground text-balance">
              {L(s.title)}
            </h2>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {s.packages.map((p) => (
              <div
                key={p.name.en}
                className={`relative rounded-2xl p-7 border shadow-soft transition-smooth flex flex-col ${
                  p.highlight
                    ? "bg-gradient-primary text-primary-foreground border-transparent shadow-elegant scale-[1.02]"
                    : "bg-card border-border hover:-translate-y-1"
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 right-6 inline-flex items-center gap-1 rounded-full bg-gradient-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-foreground shadow-gold">
                    <Star className="size-3 fill-current" /> Popular
                  </span>
                )}
                <h3 className="font-display text-2xl font-bold">{L(p.name)}</h3>
                <p className={`mt-2 text-xs uppercase tracking-wider ${p.highlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  {t.common.starting}
                </p>
                <p className="mt-1 font-display text-4xl font-bold">{p.price}</p>
                <p className={`text-xs ${p.highlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  {unitLabel(p.unit)}
                </p>
                <ul className="mt-6 space-y-2.5 flex-1">
                  {p.features.map((f) => (
                    <li key={f.en} className="flex items-start gap-2 text-sm">
                      <Check className={`size-4 mt-0.5 shrink-0 ${p.highlight ? "text-gold" : "text-primary"}`} />
                      <span>{L(f)}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact"
                  className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-smooth ${
                    p.highlight
                      ? "bg-gradient-gold text-gold-foreground shadow-gold hover:-translate-y-0.5"
                      : "bg-foreground text-background hover:bg-primary"
                  }`}
                >
                  {t.common.enquire} <ArrowRight className="size-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <div className="rounded-3xl bg-gradient-primary p-10 sm:p-14 text-center shadow-elegant">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground text-balance">
              {t.home.ctaTitle}
            </h2>
            <Link href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground shadow-gold hover:-translate-y-0.5 transition-smooth"
            >
              {t.common.requestQuote} <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <h3 className="font-display text-2xl font-bold text-foreground mb-6">
            {lang === "ne" ? "अन्य सेवाहरू" : "Other services"}
          </h3>
          <div className="grid sm:grid-cols-3 gap-5">
            {others.map((o) => (
              <Link key={o.slug}
                href={`/services/${o.slug }`}
                className="group rounded-2xl overflow-hidden bg-card border border-border hover:shadow-elegant transition-smooth"
              >
                <div className="aspect-[5/3] overflow-hidden">
                  <img src={(o.image as any).src || o.image} alt={L(o.title)} loading="lazy" className="size-full object-cover group-hover:scale-110 transition-smooth duration-700" />
                </div>
                <div className="p-5">
                  <p className="font-display text-lg font-bold text-foreground">{L(o.title)}</p>
                  <p className="text-xs text-muted-foreground mt-1">{L(o.tagline)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
