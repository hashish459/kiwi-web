"use client";
import Link from "next/link";

import { useMemo, useState } from "react";
import { ArrowRight, MapPin, Calendar, Briefcase, Search, X } from "lucide-react";
import { projects } from "@/data/projects";
import { useLang } from "@/i18n/LanguageProvider";



export default function ProjectsPage() {
  const { lang, t } = useLang();
  const L = (v: { en: string; ne: string }) => (lang === "ne" ? v.ne : v.en);

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | "running" | "completed">("all");
  const [category, setCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const seen = new Map<string, { en: string; ne: string }>();
    projects.forEach((p) => seen.set(p.category.en, p.category));
    return Array.from(seen.values());
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (status !== "all" && p.status !== status) return false;
      if (category !== "all" && p.category.en !== category) return false;
      if (!q) return true;
      const hay = [
        p.title.en, p.title.ne, p.client, p.location, p.year,
        p.category.en, p.category.ne, p.summary.en, p.summary.ne,
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }, [query, status, category]);

  const hasFilters = query !== "" || status !== "all" || category !== "all";
  const clear = () => { setQuery(""); setStatus("all"); setCategory("all"); };

  return (
    <>
      <section className="py-20 sm:py-28 bg-gradient-to-b from-accent/30 to-background">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.projects.eyebrow}</span>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl font-bold text-foreground text-balance">
            {t.projects.title}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">{t.projects.sub}</p>
        </div>
      </section>

      {/* Search & filters */}
      <section className="border-y border-border bg-card/40 sticky top-0 z-30 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-5 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.projects.searchPlaceholder}
              aria-label={t.projects.searchPlaceholder}
              className="w-full rounded-full border border-border bg-background pl-11 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-full bg-background border border-border p-1">
              {(["all", "running", "completed"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatus(s)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-smooth ${
                    status === s ? "bg-gradient-primary text-primary-foreground shadow-soft" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s === "all" ? t.projects.filterAll : t.projects.status[s]}
                </button>
              ))}
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label={t.projects.filterCategory}
              className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            >
              <option value="all">{t.projects.filterCategory}: {t.projects.filterAll}</option>
              {categories.map((c) => (
                <option key={c.en} value={c.en}>{L(c)}</option>
              ))}
            </select>
            {hasFilters && (
              <button
                type="button"
                onClick={clear}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
              >
                <X className="size-3.5" /> {t.projects.clearFilters}
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-sm text-muted-foreground mb-6" aria-live="polite">
            {t.projects.resultsCount(filtered.length)}
          </p>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border p-16 text-center">
              <p className="text-muted-foreground">{t.projects.noResults}</p>
              <button
                onClick={clear}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft"
              >
                {t.projects.clearFilters}
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-7">
              {filtered.map((p) => (
                <Link key={p.slug}
                  href={`/projects/${p.slug }`}
                  className="group rounded-3xl overflow-hidden bg-card border border-border shadow-soft hover:shadow-elegant transition-smooth"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={(p.image as any).src || p.image}
                      alt={L(p.title)}
                      loading="lazy"
                      className="size-full object-cover group-hover:scale-105 transition-smooth duration-700"
                    />
                    <span
                      className={`absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider shadow-soft ${
                        p.status === "running"
                          ? "bg-gradient-gold text-gold-foreground"
                          : "bg-background/90 text-foreground"
                      }`}
                    >
                      <span className={`size-1.5 rounded-full ${p.status === "running" ? "bg-gold-foreground animate-pulse" : "bg-primary"}`} />
                      {t.projects.status[p.status]}
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="text-xs uppercase tracking-wider text-primary font-semibold">{L(p.category)}</p>
                    <h2 className="mt-2 font-display text-2xl font-bold text-foreground">{L(p.title)}</h2>
                    <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{L(p.summary)}</p>
                    <div className="mt-5 flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5"><Briefcase className="size-3.5 text-primary" /> {p.client}</span>
                      <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5 text-primary" /> {p.location}</span>
                      <span className="inline-flex items-center gap-1.5"><Calendar className="size-3.5 text-primary" /> {p.year}</span>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-smooth">
                      {t.projects.details} <ArrowRight className="size-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

