"use client";
import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Star,
  Sparkles,
  Phone,
  ClipboardList,
  ChefHat,
  Utensils,
  Award,
  ShieldCheck,
  Clock,
  Briefcase,
  Users
} from "lucide-react";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { useLang } from "@/i18n/LanguageProvider";

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> | { slug: string } }) {
  const resolvedParams = "then" in params ? use(params) : params;
  const s = services.find((x) => x.slug === resolvedParams.slug);
  if (!s) return notFound();

  const { lang, t } = useLang();
  const L = (v: { en: string; ne: string }) => (lang === "ne" ? v.ne : v.en);

  const others = services.filter((x) => x.slug !== s.slug);
  const relatedProjects = projects.filter(
    (p) => p.category.en.toLowerCase().includes(s.title.en.toLowerCase()) || p.category.en.includes("Catering")
  ).slice(0, 2);

  const unitLabel = (u: "perPerson" | "perMonth" | "perEvent") =>
    u === "perPerson" ? t.common.perPerson : u === "perMonth" ? t.common.perMonth : t.common.perEvent;

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[75svh] flex items-end overflow-hidden bg-foreground text-white">
        <img
          src={(s.image as any).src || s.image}
          alt={L(s.title)}
          className="absolute inset-0 size-full object-cover opacity-35 scale-105 animate-[heroZoom_20s_ease-in-out_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/80 to-foreground/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_color-mix(in_oklab,_var(--gold)_25%,_transparent),_transparent_65%)]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 py-20 w-full">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gold/90 font-medium mb-6">
            <Link href="/" className="hover:underline">{t.nav.home}</Link>
            <span>/</span>
            <Link href="/services" className="hover:underline">{t.nav.services}</Link>
            <span>/</span>
            <span className="text-white font-semibold">{L(s.title)}</span>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-gold">
            <Sparkles className="size-3.5 text-gold" />
            {L(s.tagline)}
          </span>

          <h1 className="mt-5 font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white text-balance leading-[1.05] max-w-4xl">
            {L(s.title)}
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-white/90 max-w-3xl leading-relaxed">
            {L(s.description)}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-8 py-4 text-sm font-bold text-gold-foreground shadow-gold hover:-translate-y-0.5 transition-smooth"
            >
              {t.common.requestQuote} <ArrowRight className="size-4" />
            </Link>
            <a
              href="tel:+9779744620332"
              className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/30 px-8 py-4 text-sm font-semibold text-white hover:bg-white/25 transition-smooth"
            >
              <Phone className="size-4 text-gold" /> +977 9744620332
            </a>
          </div>
        </div>
      </section>

      {/* HIGHLIGHT METRICS STRIP (Sticky to top while scrolling) */}
      <section className="sticky top-16 sm:top-20 z-30 border-y border-border bg-card/95 backdrop-blur-xl shadow-sm transition-all duration-300">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { v: "500+", l: lang === "ne" ? "सम्पन्न कार्यक्रम" : "Projects & Events Delivered", icon: Award },
            { v: "100%", l: lang === "ne" ? "HACCP सरसफाइ" : "HACCP Hygiene Compliant", icon: ShieldCheck },
            { v: "98%", l: lang === "ne" ? "ग्राहक सन्तुष्टि" : "Client Retention Rate", icon: Users },
            { v: "24/7", l: lang === "ne" ? "सेवा निरन्तरता" : "Dedicated Support", icon: Clock },
          ].map((st) => (
            <div key={st.l} className="flex items-center gap-4 p-3 rounded-xl hover:bg-accent/40 transition-smooth">
              <div className="size-11 rounded-xl bg-gold/15 flex items-center justify-center shrink-0">
                <st.icon className="size-5 text-gold" />
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-foreground leading-none">{st.v}</p>
                <p className="text-xs font-medium text-muted-foreground mt-1">{st.l}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DETAILED OVERVIEW & FEATURES */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {lang === "ne" ? "सेवा विवरण" : "Service Overview"}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-foreground text-balance">
              {L(s.tagline)}
            </h2>
            <p className="mt-6 text-lg text-foreground/90 leading-relaxed font-normal">
              {L(s.description)}
            </p>
            <p className="mt-4 text-muted-foreground text-base leading-relaxed">
              {L(s.longDescription)}
            </p>

            {/* Key Value Props */}
            <div className="mt-10 grid sm:grid-cols-2 gap-4">
              {s.features.map((f, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-xl bg-accent/30 border border-border/60 hover:border-gold/40 transition-smooth"
                >
                  <span className="mt-0.5 size-6 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                    <Check className="size-3.5 text-foreground font-bold" />
                  </span>
                  <span className="text-sm font-semibold text-foreground">{L(f)}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-3xl bg-card border border-border p-8 shadow-soft sticky top-24">
            <h3 className="font-display text-xl font-bold text-foreground">{t.common.whatYouGet}</h3>
            <p className="text-xs text-muted-foreground mt-1">
              {lang === "ne" ? "हाम्रो सेवामा समावेश सुविधाहरू" : "Standard deliverables included with this service"}
            </p>

            <ul className="mt-6 space-y-3.5">
              {s.features.map((f, idx) => (
                <li key={idx} className="flex items-start gap-3 text-foreground text-sm font-medium">
                  <Check className="size-4 text-gold mt-0.5 shrink-0" />
                  <span>{L(f)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-border space-y-3">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground text-white hover:bg-gold hover:text-gold-foreground px-6 py-3.5 text-sm font-bold shadow-soft transition-smooth"
              >
                {t.common.enquire} <ArrowRight className="size-4" />
              </Link>
              <a
                href="tel:+9779744620332"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-background hover:bg-accent px-6 py-3 text-sm font-semibold text-foreground transition-smooth"
              >
                <Phone className="size-4 text-gold" /> {lang === "ne" ? "फोनबाट सोधपुछ" : "Call Sales Team"}
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* PROCESS WORKFLOW */}
      <section className="py-20 sm:py-24 bg-secondary/40 border-y border-border">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {lang === "ne" ? "हाम्रो कार्यप्रणाली" : "Proven Methodology"}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-foreground text-balance">
              {lang === "ne" ? "योजनादेखि कार्यान्वयनसम्म" : "How We Deliver Flawless Execution"}
            </h2>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ClipboardList, step: "01", title: lang === "ne" ? "सल्लाह र आवश्यकता" : "Discovery & Consultation", desc: lang === "ne" ? "तपाईंको आवश्यकता, बजेट, स्थान र मिति बुझ्ने।" : "Deep dive into your headcount, dietary needs, venue and timeline." },
              { icon: ChefHat, step: "02", title: lang === "ne" ? "मेनु र लोजिस्टिक" : "Menu & Operational Plan", desc: lang === "ne" ? "सन्तुलित मेनु, टोली र लोजिस्टिकको विस्तृत योजना।" : "Custom seasonal menu engineering, staff deployment and hygiene SOPs." },
              { icon: Utensils, step: "03", title: lang === "ne" ? "अन-साइट सेवा" : "On-Site Execution", desc: lang === "ne" ? "प्रशिक्षित टोलीद्वारा निर्दोष र समयमै सेवा।" : "Uniformed service brigade, live stations and real-time site captaincy." },
              { icon: Award, step: "04", title: lang === "ne" ? "समीक्षा र गुणस्तर" : "Quality Audit & Feedback", desc: lang === "ne" ? "फिडब्याक र निरन्तर गुणस्तर नियन्त्रण।" : "Post-service audit, transparent reporting and continuous optimization." },
            ].map((st) => (
              <div
                key={st.step}
                className="relative rounded-2xl bg-card border border-border p-7 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="size-12 rounded-xl bg-foreground text-white flex items-center justify-center shadow-soft">
                      <st.icon className="size-6 text-gold" />
                    </div>
                    <span className="font-display text-2xl font-bold text-muted-foreground/40">{st.step}</span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-bold text-foreground">{st.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES / TIERS */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {t.common.ourPackages}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-foreground text-balance">
              {L(s.title)} {lang === "ne" ? "प्याकेजहरू" : "Service Packages"}
            </h2>
            <p className="mt-4 text-muted-foreground text-base">
              {lang === "ne" ? "तपाईंको आवश्यकताअनुसार उपयुक्त विकल्प रोज्नुहोस्" : "Flexible plans tailored to your scale, schedule, and headcount"}
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-7 items-stretch">
            {s.packages.map((p) => (
              <div
                key={p.name.en}
                className={`relative rounded-3xl p-8 border shadow-soft transition-smooth flex flex-col justify-between ${
                  p.highlight
                    ? "bg-foreground text-white border-gold shadow-gold scale-[1.03]"
                    : "bg-card border-border hover:-translate-y-1"
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full bg-gradient-gold px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-foreground shadow-gold">
                    <Star className="size-3.5 fill-current" /> Most Popular
                  </span>
                )}
                <div>
                  <h3 className={`font-display text-2xl font-bold ${p.highlight ? "text-white" : "text-foreground"}`}>
                    {L(p.name)}
                  </h3>
                  <p className={`mt-2 text-xs uppercase tracking-wider font-medium ${p.highlight ? "text-gold" : "text-muted-foreground"}`}>
                    {t.common.starting}
                  </p>
                  <p className={`mt-1 font-display text-4xl font-bold ${p.highlight ? "text-white" : "text-foreground"}`}>
                    {p.price}
                  </p>
                  <p className={`text-xs mt-1 ${p.highlight ? "text-white/80" : "text-muted-foreground"}`}>
                    {unitLabel(p.unit)}
                  </p>

                  <ul className="mt-8 space-y-3 border-t border-border/50 pt-6">
                    {p.features.map((f, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm font-medium">
                        <Check className={`size-4 mt-0.5 shrink-0 ${p.highlight ? "text-gold" : "text-primary"}`} />
                        <span className={p.highlight ? "text-white/90" : "text-foreground/90"}>{L(f)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={`mt-9 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-smooth ${
                    p.highlight
                      ? "bg-gradient-gold text-gold-foreground shadow-gold hover:opacity-95"
                      : "bg-foreground text-white hover:bg-gold hover:text-gold-foreground shadow-soft"
                  }`}
                >
                  {t.common.enquire} <ArrowRight className="size-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED PROJECTS */}
      {relatedProjects.length > 0 && (
        <section className="py-20 bg-accent/20 border-t border-border">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  {lang === "ne" ? "केस स्टडी" : "Proven Track Record"}
                </span>
                <h3 className="mt-2 font-display text-3xl font-bold text-foreground">
                  {lang === "ne" ? "सम्बन्धित परियोजनाहरू" : "Real Projects in Action"}
                </h3>
              </div>
              <Link href="/projects" className="text-primary font-semibold hover:gap-3 inline-flex items-center gap-2 transition-smooth text-sm">
                {lang === "ne" ? "सबै परियोजना" : "View All Case Studies"} <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 gap-7">
              {relatedProjects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="group rounded-3xl overflow-hidden bg-card border border-border shadow-soft hover:shadow-elegant transition-smooth flex flex-col"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={(p.image as any).src || p.image}
                      alt={L(p.title)}
                      className="size-full object-cover group-hover:scale-105 transition-smooth duration-700"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-foreground/90 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider">
                      {L(p.category)}
                    </span>
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-smooth">
                        {L(p.title)}
                      </h4>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{L(p.summary)}</p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-smooth">
                      {t.projects.details} <ArrowRight className="size-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA BANNER */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-foreground text-white p-10 sm:p-16 text-center shadow-elegant border border-white/10">
            <div className="relative z-10">
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white text-balance">
                {t.home.ctaTitle}
              </h2>
              <p className="mt-4 text-white/80 max-w-2xl mx-auto text-base sm:text-lg">
                {t.home.ctaBody}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-8 py-4 text-sm font-bold text-gold-foreground shadow-gold hover:-translate-y-0.5 transition-smooth"
                >
                  {t.common.requestQuote} <ArrowRight className="size-4" />
                </Link>
                <a
                  href="tel:+9779744620332"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 text-sm font-semibold text-white hover:bg-white/20 transition-smooth"
                >
                  <Phone className="size-4 text-gold" /> {lang === "ne" ? "हामीलाई कल गर्नुहोस्" : "Speak to an Expert"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OTHER SERVICES GRID */}
      <section className="pb-24 border-t border-border pt-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <h3 className="font-display text-2xl font-bold text-foreground mb-8">
            {lang === "ne" ? "अन्य सेवाहरू खोज्नुहोस्" : "Explore Other Services"}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/services/${o.slug}`}
                className="group rounded-2xl overflow-hidden bg-card border border-border hover:shadow-elegant transition-smooth block"
              >
                <div className="aspect-[5/3] overflow-hidden">
                  <img
                    src={(o.image as any).src || o.image}
                    alt={L(o.title)}
                    loading="lazy"
                    className="size-full object-cover group-hover:scale-110 transition-smooth duration-700"
                  />
                </div>
                <div className="p-6">
                  <p className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-smooth">
                    {L(o.title)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{L(o.tagline)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
