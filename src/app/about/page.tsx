"use client";

import Link from "next/link";
import { Heart, Leaf, ShieldCheck, Sparkles, Milestone, User } from "lucide-react";
import { Partners } from "@/components/Partners";
import { team } from "@/data/team";
import { useLang } from "@/i18n/LanguageProvider";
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
      title: lang === "ne" ? "उत्कृष्टता" : "Excellence",
      text:
        lang === "ne"
          ? "विवरणमा कडा ध्यान — साना कुराले ठूलो अनुभव बनाउँछ।"
          : "Rigor in every detail — small touches make unforgettable moments.",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-accent/30 to-background">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.about.eyebrow}</span>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl font-bold text-foreground text-balance">
            {t.about.title}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t.home.aboutBody}
          </p>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {lang === "ne" ? "हाम्रो मिसन" : "Our Mission"}
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-foreground text-balance">
              {lang === "ne" ? "स्थानीय स्वाद र उच्चतम गुणस्तर" : "Local taste meets modern standards"}
            </h2>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed font-normal">
              {t.home.aboutBody}
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-card border border-border shadow-soft">
                <p className="font-display text-3xl font-bold text-primary">100%</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  {lang === "ne" ? "स्थानिय सामग्री" : "Locally Sourced Ingredients"}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-card border border-border shadow-soft">
                <p className="font-display text-3xl font-bold text-primary">HACCP</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  {lang === "ne" ? "खाद्य सुरक्षा प्रमाणित" : "Food Safety Certified"}
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-elegant aspect-[4/3]">
              <img
                src={(management as any).src || management}
                alt="Kiwi Hospitality kitchen operations"
                className="size-full object-cover"
              />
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

      {/* VALUES */}
      <section className="py-20 sm:py-24 bg-accent/20 border-y border-border">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.about.valuesEyebrow}</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-foreground text-balance">
              {t.about.valuesTitle}
            </h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl bg-card border border-border p-7 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth"
              >
                <span className="size-12 rounded-xl bg-gradient-gold flex items-center justify-center shadow-soft">
                  <v.icon className="size-5 text-gold-foreground" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEET THE TEAM (WITHOUT AI PHOTOS — MODERN AVATAR PLACEHOLDERS) */}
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
              <div key={m.name} className="rounded-2xl bg-card border border-border overflow-hidden shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth flex flex-col justify-between">
                <div>
                  <div className="aspect-[4/3] bg-gradient-to-b from-accent/50 via-secondary/70 to-muted/90 flex flex-col items-center justify-center relative border-b border-border/40 group">
                    <div className="size-20 rounded-full bg-background border border-border shadow-soft flex items-center justify-center text-muted-foreground group-hover:scale-105 transition-smooth">
                      <User className="size-10 text-muted-foreground/70" />
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="font-display text-xl font-bold text-foreground">
                      {lang === "ne" ? m.nameNe : m.name}
                    </p>
                    <p className="text-xs font-bold uppercase tracking-wider text-primary mt-1">{L(m.role)}</p>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{L(m.bio)}</p>
                  </div>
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
                <span className="absolute -left-[11px] top-1 size-5 rounded-full bg-foreground border-4 border-background shadow-soft flex items-center justify-center">
                  <Milestone className="size-2.5 text-white" />
                </span>
                <p className="font-display text-2xl font-bold text-primary">{m.year}</p>
                <h3 className="mt-1 font-display text-xl font-bold text-foreground">{L(m.title)}</h3>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{L(m.body)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Partners />

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <div className="rounded-3xl bg-foreground text-white p-10 sm:p-14 text-center shadow-elegant border border-white/10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white text-balance">
              {t.home.ctaTitle}
            </h2>
            <p className="mt-3 text-white/80 max-w-xl mx-auto text-base">
              {t.home.ctaBody}
            </p>
            <Link href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-bold text-gold-foreground shadow-gold hover:-translate-y-0.5 transition-smooth"
            >
              {t.common.contactUs}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
