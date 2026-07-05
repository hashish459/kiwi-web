"use client";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Briefcase, Calendar, Check, MapPin } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { useLang } from "@/i18n/LanguageProvider";



export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const p = projects.find(x => x.slug === params.slug);
  if (!p) return notFound();
  const { lang, t } = useLang();
  const L = (v: { en: string; ne: string }) => (lang === "ne" ? v.ne : v.en);
  const others = projects.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <section className="relative min-h-[55svh] flex items-end overflow-hidden">
        <img src={(p.image as any).src || p.image} alt={L(p.title)} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/60 to-foreground/20" />
        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 py-16 w-full">
          <Link href="/projects" className="inline-flex items-center gap-2 text-background/80 hover:text-gold text-sm transition-smooth">
            <ArrowLeft className="size-4" /> {t.projects.back}
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                p.status === "running" ? "bg-gradient-gold text-gold-foreground" : "bg-background text-foreground"
              }`}
            >
              <span className={`size-1.5 rounded-full ${p.status === "running" ? "bg-gold-foreground animate-pulse" : "bg-primary"}`} />
              {t.projects.status[p.status as "running" | "completed"]}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{L(p.category)}</span>
          </div>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-background text-balance leading-[1.1]">
            {L(p.title)}
          </h1>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <p className="text-lg text-foreground/85 leading-relaxed">{L(p.summary)}</p>
            <p className="mt-5 text-muted-foreground leading-relaxed">{L(p.description)}</p>

            <h3 className="mt-10 font-display text-2xl font-bold text-foreground">{t.projects.scope}</h3>
            <ul className="mt-5 grid sm:grid-cols-2 gap-3">
              {p.scope.map((s) => (
                <li key={s.en} className="flex items-start gap-2.5 text-foreground/85">
                  <span className="mt-1 size-5 rounded-full bg-accent flex items-center justify-center shrink-0">
                    <Check className="size-3 text-primary" />
                  </span>
                  <span className="text-sm">{L(s)}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-2xl bg-card border border-border p-7 shadow-soft h-fit">
            <h3 className="font-display text-lg font-bold text-foreground">{t.projects.details}</h3>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5"><Briefcase className="size-3.5" /> {t.projects.client}</dt>
                <dd className="mt-1 font-semibold text-foreground">{p.client}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5"><MapPin className="size-3.5" /> {t.projects.location}</dt>
                <dd className="mt-1 font-semibold text-foreground">{p.location}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5"><Calendar className="size-3.5" /> {t.projects.year}</dt>
                <dd className="mt-1 font-semibold text-foreground">{p.year}</dd>
              </div>
            </dl>
            <Link href="/contact"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:-translate-y-0.5 transition-smooth"
            >
              {t.common.requestQuote} <ArrowRight className="size-4" />
            </Link>
          </aside>
        </div>
      </section>

      {others.length > 0 && (
        <section className="pb-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <h3 className="font-display text-2xl font-bold text-foreground mb-6">
              {lang === "ne" ? "अन्य परियोजनाहरू" : "More projects"}
            </h3>
            <div className="grid sm:grid-cols-3 gap-5">
              {others.map((o) => (
                <Link key={o.slug}
                  href={`/projects/${o.slug }`}
                  className="group rounded-2xl overflow-hidden bg-card border border-border hover:shadow-elegant transition-smooth"
                >
                  <div className="aspect-[5/3] overflow-hidden">
                    <img src={(o.image as any).src || o.image} alt={L(o.title)} loading="lazy" className="size-full object-cover group-hover:scale-110 transition-smooth duration-700" />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] uppercase tracking-wider text-primary font-semibold">{L(o.category)}</p>
                    <p className="mt-1 font-display text-lg font-bold text-foreground">{L(o.title)}</p>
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
