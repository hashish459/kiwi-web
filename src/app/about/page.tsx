"use client";
import Link from "next/link";

import { Heart, Leaf, ShieldCheck, Sparkles, Award, Milestone } from "lucide-react";
import { Partners } from "@/components/Partners";
import { team } from "@/data/team";
import { useLang } from "@/i18n/LanguageProvider";
import { env } from "@/lib/env";
import management from "@/assets/management.jpg";



export default function AboutPage() {
  const { lang, t } = useLang();
  const L = (v: { en: string; ne: string }) => (lang === "ne" ? v.ne : v.en);

  const values = [
    {
      icon: Heart,
      title: lang === "ne" ? "न्यानोपन" : "Warmth",
      text:
        lang === "ne"
          ? "हरेक पाहुनालाई परिवारझैं व्यवहार — आतिथ्य मनबाट सुरु हुन्छ।"
          : "We treat every guest like family — because hospitality begins with the heart.",
    },
    {
      icon: Leaf,
      title: lang === "ne" ? "ताजापन" : "Freshness",
      text:
        lang === "ne"
          ? "स्थानीय, मौसमी सामग्री। सधैं ताजा, सधैं स्वस्थ।"
          : "Locally sourced, seasonal ingredients. Always fresh, always wholesome.",
    },
    {
      icon: ShieldCheck,
      title: lang === "ne" ? "विश्वास" : "Trust",
      text:
        lang === "ne"
          ? "इजाजतपत्र प्राप्त, बीमित र जिम्मेवार — तपाईंको शान्ति मेनुको हिस्सा हो।"
          : "Licensed, insured, and accountable — your peace of mind is part of the menu.",
    },
    {
      icon: Sparkles,
      title: lang === "ne" ? "विवरण" : "Detail",
      text:
        lang === "ne"
          ? "गार्निसदेखि अभिवादनसम्म — साना कुरामै ध्यान।"
          : "From garnish to greeting, we obsess over the small things that delight.",
    },
  ];

  return (
    <>
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.about.eyebrow}</span>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl font-bold text-foreground text-balance">
              {t.about.title}
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              {lang === "ne"
                ? "नेपाल सरकारबाट २०८० मा दर्ता भएको किवी हस्पिटालिटी एण्ड म्यानेजमेन्ट सर्भिस प्रा. लि. एक सरल विश्वासमा जन्मेको हो — हरेक खाना, हरेक भेला हेरचाहयोग्य छ।"
                : "Founded in 2024 and registered with the Government of Nepal, Kiwi Hospitality and Management Service Pvt. Ltd. was born out of a simple belief — that every meal, every gathering, deserves care."}
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {lang === "ne"
                ? "काठमाडौंको हाम्रो भान्साबाट हामी कर्पोरेट क्यान्टिन सेवा गर्छौं, विवाह योजना बनाउँछौं, चाडपर्व व्यवस्थापन गर्छौं र नेपालभरका कार्यालय तथा रिसोर्टहरूका लागि आतिथ्य सञ्चालन गर्छौं।"
                : "From our kitchen in Kathmandu, we serve corporate canteens, plan weddings, manage festivals, and run hospitality operations for offices and resorts across Nepal."}
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {lang === "ne"
                ? "हाम्रो विशेषता: एउटै सम्झौतामा क्याटरिङ, डेकोर, कर्मचारी र सञ्चालन — पारदर्शी मूल्य र समयबद्ध डेलिभरीसहित।"
                : "Our edge: catering, décor, staffing, and operations under a single contract — with transparent pricing and on-time delivery, every time."}
            </p>
          </div>
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-elegant aspect-[4/5]">
              <img src={(management as any).src || (management as any)} alt="Kiwi hospitality team" loading="lazy" className="size-full object-cover" />
            </div>
            <div className="absolute -top-4 -left-4 rounded-2xl bg-card border border-border p-5 shadow-soft hidden sm:block">
              <p className="font-display text-3xl font-bold text-primary">2024</p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                {lang === "ne" ? "स्थापना" : "Established"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-20 sm:py-24 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.about.teamEyebrow}</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-foreground text-balance">
              {t.about.teamTitle}
            </h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {team.map((m) => (
              <div key={m.name} className="rounded-2xl bg-card border border-border overflow-hidden shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={(m.image as any).src || m.image} alt={m.name} loading="lazy" className="size-full object-cover" />
                </div>
                <div className="p-6">
                  <p className="font-display text-xl font-bold text-foreground">
                    {lang === "ne" ? m.nameNe : m.name}
                  </p>
                  <p className="text-xs uppercase tracking-wider text-primary mt-1">{L(m.role)}</p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{L(m.bio)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY / MILESTONES */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-background to-accent/20">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.about.storyEyebrow}</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-foreground text-balance">
              {t.about.storyTitle}
            </h2>
          </div>
          <ol className="mt-14 relative border-l-2 border-border ml-3 space-y-10">
            {[
              {
                year: "2024",
                title: { en: "Incorporated in Kathmandu", ne: "काठमाडौंमा दर्ता" },
                body: {
                  en: "Kiwi Hospitality Pvt. Ltd. is registered with the Office of the Company Registrar, Nepal. First kitchen opens in New Baneshwor.",
                  ne: "किवी हस्पिटालिटी प्रा. लि. कम्पनी रजिष्ट्रारमा दर्ता। नयाँ बानेश्वरमा पहिलो भान्सा सुरु।",
                },
              },
              {
                year: "2024",
                title: { en: "First corporate canteen contracts", ne: "पहिलो कर्पोरेट क्यान्टिन" },
                body: {
                  en: "We launch daily canteen services for two Kathmandu tech offices, serving over 220 lunches a day.",
                  ne: "काठमाडौंका दुई कार्यालयमा दैनिक क्यान्टिन — दैनिक २२० भन्दा बढी खाजा।",
                },
              },
              {
                year: "2025",
                title: { en: "Resort operations partnership", ne: "रिसोर्ट सञ्चालन साझेदारी" },
                body: {
                  en: "Awarded F&B operations for resort properties in Pokhara and Chitwan — 60+ team members under management.",
                  ne: "पोखरा र चितवनका रिसोर्टहरूको F&B सञ्चालन — ६० भन्दा बढी कर्मचारी व्यवस्थापन।",
                },
              },
              {
                year: "2026",
                title: { en: "Now booking nationwide", ne: "अब राष्ट्रव्यापी बुकिङ" },
                body: {
                  en: "Now booking weddings, corporate canteens and events for 2026 across Nepal with transparent, single-contract pricing.",
                  ne: "२०८२/८३ का विवाह, क्यान्टिन र कार्यक्रमका लागि नेपालभर बुकिङ — पारदर्शी एकल-सम्झौता मूल्य।",
                },
              },
            ].map((m, i) => (
              <li key={i} className="pl-8 relative">
                <span className="absolute -left-[11px] top-1 size-5 rounded-full bg-gradient-primary border-4 border-background shadow-soft flex items-center justify-center">
                  <Milestone className="size-2.5 text-primary-foreground" />
                </span>
                <p className="font-display text-2xl font-bold text-primary">{m.year}</p>
                <h3 className="mt-1 font-display text-xl font-semibold text-foreground">{L(m.title)}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{L(m.body)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.about.valuesEyebrow}</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-foreground text-balance">
              {t.about.valuesTitle}
            </h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-card p-7 border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth">
                <span className="size-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-soft">
                  <v.icon className="size-5 text-primary-foreground" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold text-foreground">{v.title}</h3>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Partners />

      <section className="py-20 sm:py-24" id="certifications">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.about.certEyebrow}</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-foreground text-balance">
              {t.about.certTitle}
            </h2>
          </div>
          <div className="mt-12 rounded-3xl border border-border bg-card p-8 sm:p-12 shadow-soft">
            <div className="grid sm:grid-cols-3 gap-8 text-sm">
              {[
                { label: { en: "Company Reg.", ne: "कम्पनी दर्ता" }, value: "330791 / 080 / 081" },
                { label: { en: "VAT / PAN", ne: "VAT / PAN" }, value: "619882806" },
                { label: { en: "Authority", ne: "अधिकार" }, value: lang === "ne" ? "कम्पनी रजिष्ट्रारको कार्यालय, नेपाल" : "Office of the Company Registrar, Nepal" },
                { label: { en: "Food safety", ne: "खाद्य सुरक्षा" }, value: lang === "ne" ? "HACCP-संग मिल्दो किचन" : "HACCP-aligned kitchens" },
                { label: { en: "Insurance", ne: "बीमा" }, value: lang === "ne" ? "कर्मचारी र सम्पत्ति बीमित" : "Staff & property insured" },
                { label: { en: "Trainings", ne: "तालिम" }, value: lang === "ne" ? "CTEVT-संलग्न तालिम" : "CTEVT-linked staff training" },
              ].map((c) => (
                <div key={c.value} className="flex gap-3">
                  <Award className="size-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">{L(c.label)}</p>
                    <p className="mt-1 font-semibold text-foreground">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:-translate-y-0.5 transition-smooth"
            >
              {t.common.contactUs}
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
