"use client";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import logoBrand from "@/assets/logo-brand.png";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative mt-24 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-16 grid gap-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="size-14 rounded-xl bg-white flex items-center justify-center p-2 shadow-xs">
              <img src={logoBrand.src} alt="Kiwi Hospitality logo" className="size-full object-contain" />
            </span>
            <div>
              <p className="font-display text-xl font-bold">Kiwi Hospitality</p>
              <p className="text-xs uppercase tracking-[0.2em] text-background/60">
                & Management Service Pvt. Ltd.
              </p>
            </div>
          </div>
          <p className="mt-5 text-background/70 max-w-md leading-relaxed">{t.footer.tagline}</p>
          <p className="mt-4 text-xs text-background/50">
            Reg. No. 330791/080/081 · VAT 619882806 · Govt. of Nepal
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">{t.footer.explore}</h4>
          <ul className="space-y-2.5 text-background/75">
            <li><Link href="/" className="hover:text-gold transition-smooth">{t.nav.home}</Link></li>
            <li><Link href="/services" className="hover:text-gold transition-smooth">{t.nav.services}</Link></li>
            <li><Link href="/projects" className="hover:text-gold transition-smooth">{t.nav.projects}</Link></li>
            <li><Link href="/gallery" className="hover:text-gold transition-smooth">{t.nav.gallery}</Link></li>
            <li><Link href="/about" className="hover:text-gold transition-smooth">{t.nav.about}</Link></li>
            <li><Link href="/faq" className="hover:text-gold transition-smooth">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-gold transition-smooth">{t.nav.contact}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">{t.footer.legal}</h4>
          <ul className="space-y-2.5 text-background/75">
            <li><Link href="/privacy" className="hover:text-gold transition-smooth">{t.footer.privacy}</Link></li>
            <li><Link href="/terms" className="hover:text-gold transition-smooth">{t.footer.terms}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">{t.footer.contact}</h4>
          <ul className="space-y-3 text-background/75 text-sm">
            <li className="flex gap-3"><MapPin className="size-4 mt-0.5 shrink-0 text-gold" /> New Baneshwor-10, Kathmandu, Nepal</li>
            <li className="flex gap-3">
              <Phone className="size-4 mt-0.5 shrink-0 text-gold" />
              <a href="tel:+9779744620332" className="hover:text-gold transition-smooth">+977 9744620332</a>
            </li>
            <li className="flex gap-3">
              <Mail className="size-4 mt-0.5 shrink-0 text-gold" />
              <a href="mailto:kiwihospitality5@gmail.com" className="hover:text-gold transition-smooth break-all">
                kiwihospitality5@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-5 flex flex-col sm:flex-row gap-2 justify-between text-xs text-background/50">
          <p>© {new Date().getFullYear()} Kiwi Hospitality and Management Service Pvt. Ltd.</p>
          <p>{t.footer.madeIn}</p>
        </div>
      </div>
    </footer>
  );
}
