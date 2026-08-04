"use client";
import Link from "next/link";
import { ArrowRight, Sparkles, Award, Users, UtensilsCrossed, CheckCircle2 } from "lucide-react";
import { Testimonials } from "@/components/Testimonials";
import { Partners } from "@/components/Partners";
import { FAQ } from "@/components/FAQ";
import { services } from "@/data/services";
import { useLang } from "@/i18n/LanguageProvider";
import hero from "@/assets/hero-catering.jpg";
import gCanteen from "@/assets/canteen.jpg";
import gEvents from "@/assets/events.jpg";
import gManagement from "@/assets/management.jpg";
import gWedding from "@/assets/project-wedding.jpg";
import gFestival from "@/assets/project-festival.jpg";
import gResort from "@/assets/project-resort.jpg";
import gProjectCanteen from "@/assets/project-canteen.jpg";

export default function HomePage() {
  const { lang, t } = useLang();
  const L = (v: { en: string; ne: string }) => (lang === "ne" ? v.ne : v.en);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[88svh] flex items-center overflow-hidden bg-foreground">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={(hero as any).src || (hero as any)}
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover z-0"
        >
          <source src="https://assets.mixkit.co/videos/43952/43952-720.mp4" type="video/mp4" />
          <source src="https://assets.mixkit.co/videos/4827/4827-720.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/15 z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_color-mix(in_oklab,_var(--gold)_12%,_transparent),_transparent_70%)] z-10" />

        <div className="relative z-20 mx-auto max-w-7xl px-6 sm:px-8 py-24 w-full">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-background/15 backdrop-blur-md border border-background/20 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-background">
              <Sparkles className="size-3.5 text-gold" />
              {t.home.eyebrow}
            </span>
            <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-background text-balance leading-[1.05]">
              {t.home.heroTitle1} <span className="italic text-gold">{t.home.heroTitle2}</span>.
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-background/85 max-w-2xl leading-relaxed">
              {t.home.heroSub}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground shadow-gold hover:-translate-y-0.5 transition-smooth"
              >
                {t.home.planEvent} <ArrowRight className="size-4" />
              </Link>
              <Link href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-background/10 backdrop-blur-md border border-background/30 px-7 py-3.5 text-sm font-semibold text-background hover:bg-background/20 transition-smooth"
              >
                {t.home.explore}
              </Link>
            </div>

            <dl className="mt-14 grid grid-cols-3 gap-6 max-w-xl">
              {[
                { v: "500+", l: t.home.stat1 },
                { v: "20+", l: t.home.stat2 },
                { v: "100%", l: t.home.stat3 },
              ].map((s) => (
                <div key={s.l} className="border-l-2 border-gold/70 pl-4">
                  <dt className="font-display text-3xl text-background font-bold">{s.v}</dt>
                  <dd className="text-xs uppercase tracking-wider text-background/70 mt-1">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.home.aboutEyebrow}</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-foreground text-balance">
              {t.home.aboutTitle}
            </h2>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed">{t.home.aboutBody}</p>
            <ul className="mt-7 space-y-3">
              {(lang === "ne"
                ? [
                  "सरकारबाट दर्ता र VAT अनुपालन",
                  "प्रशिक्षित चेफ र वर्दीधारी सेवा कर्मचारी",
                  "अनुकूलित मेनु — नेपाली, भारतीय र महादेशीय",
                  "पारदर्शी मूल्य, समयमै वितरण",
                ]
                : [
                  "Government-registered & VAT compliant",
                  "Trained chefs and uniformed service staff",
                  "Custom menus — Nepali, Indian & Continental",
                  "Transparent pricing, on-time delivery",
                ]
              ).map((tx) => (
                <li key={tx} className="flex items-start gap-3 text-foreground/85">
                  <CheckCircle2 className="size-5 text-primary mt-0.5 shrink-0" />
                  <span>{tx}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Award, label: lang === "ne" ? "प्रमाणित" : "Certified", sub: lang === "ne" ? "नेपाल सरकार" : "Govt. of Nepal" },
              { icon: UtensilsCrossed, label: lang === "ne" ? "मौलिक" : "Authentic", sub: lang === "ne" ? "स्थानीय र विश्व" : "Local & global menus" },
              { icon: Users, label: lang === "ne" ? "अनुभवी" : "Experienced", sub: lang === "ne" ? "प्रशिक्षित टोली" : "Trained staff" },
              { icon: Sparkles, label: lang === "ne" ? "विशेष" : "Curated", sub: lang === "ne" ? "विवरणमा ध्यान" : "Detail-obsessed" },
            ].map((c) => (
              <div
                key={c.label}
                className="rounded-2xl bg-card p-6 shadow-soft border border-border hover-glow-card"
              >
                <c.icon className="size-7 text-primary" />
                <p className="mt-4 font-display text-xl font-bold text-foreground">{c.label}</p>
                <p className="text-sm text-muted-foreground mt-1">{c.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 sm:py-28 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.home.servicesEyebrow}</span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-foreground text-balance">
                {t.home.servicesTitle}
              </h2>
            </div>
            <Link href="/services" className="text-primary font-semibold hover:gap-3 inline-flex items-center gap-2 transition-smooth">
              {t.common.viewAll} <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <Link key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-2xl overflow-hidden bg-card border border-border shadow-soft hover-glow-card block"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={(s.image as any).src || s.image}
                    alt={L(s.title)}
                    loading="lazy"
                    className="size-full object-cover group-hover:scale-110 transition-smooth duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-foreground">{L(s.title)}</h3>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{L(s.tagline)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {lang === "ne" ? "ग्यालरी" : "Gallery"}
              </span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-foreground text-balance">
                {lang === "ne" ? "हाम्रा क्षणहरू" : "Moments from our kitchens & events"}
              </h2>
            </div>
            <Link href="/projects" className="text-primary font-semibold hover:gap-3 inline-flex items-center gap-2 transition-smooth">
              {lang === "ne" ? "सबै परियोजना" : "All projects"} <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {[
              {
                src: gWedding,
                alt: lang === "ne" ? "विवाह क्याटरिङ सेटअप" : "Wedding catering setup",
                href: "/projects/shrestha-wedding-2025",
                cls: "row-span-2 aspect-[3/4] md:aspect-auto",
              },
              {
                src: gCanteen,
                alt: lang === "ne" ? "कर्पोरेट क्यान्टिन खाना सेवा" : "Corporate canteen meal service",
                href: "/projects/himalayan-tech-canteen",
                cls: "aspect-square",
              },
              {
                src: gEvents,
                alt: lang === "ne" ? "लाइभ इभेन्ट समन्वय" : "Live event coordination",
                href: "/projects/annapurna-foundation-gala-2025",
                cls: "aspect-square",
              },
              {
                src: gFestival,
                alt: lang === "ne" ? "चाडपर्व तथा ठूला उत्सव क्याटरिङ" : "Festival catering at scale",
                href: "/projects/annapurna-foundation-gala-2025",
                cls: "col-span-2 aspect-[2/1]",
              },
              {
                src: gResort,
                alt: lang === "ne" ? "रिसोर्ट आतिथ्य सञ्चालन" : "Resort hospitality operations",
                href: "/projects/yeti-resorts-operations",
                cls: "aspect-square",
              },
              {
                src: gManagement,
                alt: lang === "ne" ? "प्रशिक्षित सेवा टोली" : "Trained service brigade",
                href: "/services/outsourcing",
                cls: "aspect-square",
              },
              {
                src: gProjectCanteen,
                alt: lang === "ne" ? "औद्योगिक क्यान्टिन किचन" : "Industrial canteen kitchen",
                href: "/projects/himalayan-tech-canteen",
                cls: "col-span-2 md:col-span-1 aspect-[2/1] md:aspect-square",
              },
            ].map((img, i) => (
              <Link
                key={i}
                href={img.href}
                className={`group relative overflow-hidden rounded-2xl bg-muted block shadow-soft hover:shadow-elegant transition-smooth ${img.cls}`}
              >
                <img
                  src={(img.src as any).src || (img.src as any)}
                  alt={img.alt}
                  loading="lazy"
                  className="size-full object-cover group-hover:scale-110 transition-smooth duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth flex flex-col justify-end p-4">
                  <div className="flex items-center justify-between gap-2 text-white">
                    <span className="text-xs font-semibold drop-shadow-sm">{img.alt}</span>
                    <span className="size-7 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 group-hover:bg-gold group-hover:text-gold-foreground transition-smooth">
                      <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <Partners />
      <FAQ tone="muted" max={4} />

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-foreground text-white p-10 sm:p-16 text-center shadow-elegant border border-white/10">
            <div className="absolute -top-20 -right-20 size-72 rounded-full bg-gold/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 size-72 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative z-10">
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white text-balance">
                {t.home.ctaTitle}
              </h2>
              <p className="mt-4 text-white/85 max-w-2xl mx-auto text-lg">
                {t.home.ctaBody}
              </p>
              <Link href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-8 py-4 text-sm font-bold text-gold-foreground shadow-gold hover:-translate-y-0.5 transition-smooth"
              >
                {t.common.requestQuote} <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
