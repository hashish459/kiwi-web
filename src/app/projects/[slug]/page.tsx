"use client";
import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  Check,
  MapPin,
  Sparkles,
  Phone,
  CheckCircle2,
  Award,
  Users,
  ShieldCheck
} from "lucide-react";
import { projects } from "@/data/projects";
import { useLang } from "@/i18n/LanguageProvider";

export default function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> | { slug: string } }) {
  const resolvedParams = "then" in params ? use(params) : params;
  const p = projects.find((x) => x.slug === resolvedParams.slug);
  if (!p) return notFound();

  const { lang, t } = useLang();
  const L = (v: { en: string; ne: string }) => (lang === "ne" ? v.ne : v.en);

  const others = projects.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[65svh] flex items-end overflow-hidden bg-foreground text-white">
        <img
          src={(p.image as any).src || p.image}
          alt={L(p.title)}
          className="absolute inset-0 size-full object-cover opacity-40 scale-105 animate-[heroZoom_20s_ease-in-out_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/75 to-foreground/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_color-mix(in_oklab,_var(--gold)_25%,_transparent),_transparent_60%)]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 py-16 w-full">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gold/90 font-medium mb-6">
            <Link href="/" className="hover:underline">{t.nav.home}</Link>
            <span>/</span>
            <Link href="/projects" className="hover:underline">{t.nav.projects}</Link>
            <span>/</span>
            <span className="text-white font-semibold">{L(p.title)}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider shadow-soft ${
                p.status === "running" ? "bg-gradient-gold text-gold-foreground" : "bg-white text-foreground"
              }`}
            >
              <span className={`size-1.5 rounded-full ${p.status === "running" ? "bg-gold-foreground animate-pulse" : "bg-gold"}`} />
              {t.projects.status[p.status as "running" | "completed"]}
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{L(p.category)}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white text-balance leading-[1.05] max-w-4xl">
            {L(p.title)}
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-white/90 max-w-3xl leading-relaxed">
            {L(p.summary)}
          </p>
        </div>
      </section>

      {/* METRICS & SPECS STRIP (Sticky to top while scrolling) */}
      <section className="sticky top-16 sm:top-20 z-30 border-y border-border bg-card/95 backdrop-blur-xl shadow-sm transition-all duration-300">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <Briefcase className="size-5 text-gold shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">{t.projects.client}</p>
              <p className="font-bold text-foreground text-sm truncate">{p.client}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="size-5 text-gold shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">{t.projects.location}</p>
              <p className="font-bold text-foreground text-sm truncate">{p.location}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar className="size-5 text-gold shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">{t.projects.year}</p>
              <p className="font-bold text-foreground text-sm">{p.year}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Award className="size-5 text-gold shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">Execution</p>
              <p className="font-bold text-foreground text-sm">{p.status === "running" ? "Ongoing SLA" : "100% On-Time"}</p>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT & SIDEBAR */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 grid lg:grid-cols-3 gap-12 items-start">
          {/* Main Story & Scope */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {lang === "ne" ? "परियोजना विवरण" : "Project Summary"}
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
                {L(p.title)}
              </h2>
              <p className="mt-5 text-lg text-foreground/90 leading-relaxed font-normal">
                {L(p.summary)}
              </p>
              <p className="mt-4 text-muted-foreground text-base leading-relaxed">
                {L(p.description)}
              </p>
            </div>

            {/* Scope of Work */}
            <div className="rounded-3xl bg-accent/30 border border-border p-8 shadow-soft">
              <h3 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Sparkles className="size-5 text-gold" /> {t.projects.scope}
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {p.scope.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border/80">
                    <span className="mt-0.5 size-6 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                      <Check className="size-3.5 text-foreground font-bold" />
                    </span>
                    <span className="text-sm font-semibold text-foreground">{L(item)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Deliverables Highlights */}
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { title: "HACCP Safety", desc: "100% food safety protocols enforced from farm to plate.", icon: ShieldCheck },
                { title: "Dedicated Brigade", desc: "Trained service staff with professional uniform standards.", icon: Users },
                { title: "Zero Delay SLA", desc: "Timely delivery and seamless event schedule adherence.", icon: Award },
              ].map((h, i) => (
                <div key={i} className="p-6 rounded-2xl bg-card border border-border shadow-soft">
                  <h.icon className="size-7 text-gold mb-3" />
                  <h4 className="font-display font-bold text-foreground text-base">{h.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Project Details Sidebar (Sticky while scrolling) */}
          <aside className="rounded-3xl bg-card border border-border p-8 shadow-soft sticky top-36 sm:top-40 z-20 space-y-6">
            <h3 className="font-display text-xl font-bold text-foreground">{t.projects.details}</h3>

            <dl className="space-y-4 text-sm divide-y divide-border/60">
              <div className="pt-2">
                <dt className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{t.projects.client}</dt>
                <dd className="mt-1 font-bold text-foreground text-base">{p.client}</dd>
              </div>
              <div className="pt-3">
                <dt className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{t.projects.location}</dt>
                <dd className="mt-1 font-bold text-foreground text-base">{p.location}</dd>
              </div>
              <div className="pt-3">
                <dt className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{t.projects.year}</dt>
                <dd className="mt-1 font-bold text-foreground text-base">{p.year}</dd>
              </div>
              <div className="pt-3">
                <dt className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Category</dt>
                <dd className="mt-1 font-bold text-primary text-base">{L(p.category)}</dd>
              </div>
            </dl>

            <div className="pt-4 space-y-3">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground text-white hover:bg-gold hover:text-gold-foreground px-6 py-3.5 text-sm font-bold shadow-soft transition-smooth"
              >
                {t.common.requestQuote} <ArrowRight className="size-4" />
              </Link>
              <a
                href="tel:+9779744620332"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-background hover:bg-accent px-6 py-3 text-sm font-semibold text-foreground transition-smooth"
              >
                <Phone className="size-4 text-gold" /> {lang === "ne" ? "कन्सेप्ट छलफल गर्नुहोस्" : "Discuss Similar Event"}
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* MORE PROJECTS */}
      {others.length > 0 && (
        <section className="py-20 bg-secondary/40 border-t border-border">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  {lang === "ne" ? "थप परियोजनाहरू" : "More Portfolio Work"}
                </span>
                <h3 className="mt-2 font-display text-3xl font-bold text-foreground">
                  {lang === "ne" ? "अन्य सफल परियोजनाहरू" : "Explore Related Case Studies"}
                </h3>
              </div>
              <Link href="/projects" className="text-primary font-semibold hover:gap-3 inline-flex items-center gap-2 transition-smooth text-sm">
                {lang === "ne" ? "सबै परियोजना" : "View All Projects"} <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/projects/${o.slug}`}
                  className="group rounded-3xl overflow-hidden bg-card border border-border shadow-soft hover:shadow-elegant transition-smooth flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={(o.image as any).src || o.image}
                        alt={L(o.title)}
                        className="size-full object-cover group-hover:scale-105 transition-smooth duration-700"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-[11px] uppercase tracking-wider text-primary font-bold">{L(o.category)}</p>
                      <h4 className="mt-1 font-display text-lg font-bold text-foreground group-hover:text-primary transition-smooth">
                        {L(o.title)}
                      </h4>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:gap-2.5 transition-smooth">
                      {t.projects.details} <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
