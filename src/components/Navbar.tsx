"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import logo from "@/assets/logo.png";

export function Navbar() {
  const { t } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.nav.projects },
    { href: "/about", label: t.nav.about },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: t.nav.contact },
  ] as const;

  return (
    <header
      className={`sticky top-0 inset-x-0 z-50 transition-smooth ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl shadow-soft border-b border-border/50"
          : "bg-background/60 backdrop-blur-md border-b border-border/20"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* BRAND LOGO & TITLE */}
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
          onClick={() => setOpen(false)}
          aria-label="Kiwi Hospitality and Management Service — Home"
        >
          <img
            src={logo.src}
            alt="Kiwi Hospitality logo"
            width={48}
            height={48}
            className="h-9 sm:h-11 w-auto object-contain group-hover:scale-105 transition-smooth"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm sm:text-base lg:text-lg font-bold text-foreground tracking-tight group-hover:text-primary transition-smooth whitespace-nowrap">
              Kiwi Hospitality
            </span>
            <span className="hidden lg:block text-[9px] xl:text-[10px] uppercase tracking-[0.16em] text-muted-foreground -mt-0.5 whitespace-nowrap font-medium">
              & Management Service Pvt. Ltd.
            </span>
          </div>
        </Link>

        {/* DESKTOP & TABLET NAV (md:flex) */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-2.5 py-1.5 lg:px-3.5 lg:py-2 text-xs lg:text-sm font-semibold rounded-full transition-smooth ${
                pathname === l.href
                  ? "bg-accent text-primary font-bold shadow-xs"
                  : "text-foreground/80 hover:text-foreground hover:bg-accent/40"
              }`}
            >
              {l.label}
            </Link>
          ))}

          <div className="ml-1 lg:ml-2">
            <LanguageSwitcher />
          </div>

          <Link
            href="/contact"
            className="ml-1.5 lg:ml-3 inline-flex items-center rounded-full bg-gradient-gold px-4 py-2 lg:px-5 lg:py-2.5 text-xs lg:text-sm font-bold text-gold-foreground shadow-gold hover:-translate-y-0.5 transition-smooth whitespace-nowrap"
          >
            {t.nav.quote}
          </Link>
        </nav>

        {/* MOBILE CONTROL BUTTONS (md:hidden) */}
        <div className="md:hidden flex items-center gap-2">
          <LanguageSwitcher compact />

          <button
            className="p-2 rounded-xl border border-border bg-card text-foreground hover:bg-accent focus:outline-none transition-smooth"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close Menu" : "Open Menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER OVERLAY & NAV MENU */}
      {open && (
        <div className="md:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 z-40 bg-background/95 backdrop-blur-2xl border-t border-border flex flex-col justify-between overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="px-5 py-6 space-y-6">
            {/* Mobile Brand Info Header */}
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-accent/40 border border-border/60">
              <img
                src={logo.src}
                alt="Kiwi Hospitality"
                className="h-10 w-auto object-contain"
              />
              <div>
                <p className="font-display text-base font-bold text-foreground">Kiwi Hospitality</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  & Management Service Pvt. Ltd.
                </p>
              </div>
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col gap-1.5">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3.5 rounded-xl text-base font-semibold transition-smooth flex items-center justify-between ${
                    pathname === l.href
                      ? "bg-foreground text-white shadow-soft"
                      : "text-foreground hover:bg-accent/60"
                  }`}
                >
                  <span>{l.label}</span>
                  <ArrowRight className="size-4 opacity-70" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Mobile Footer CTAs */}
          <div className="p-5 border-t border-border bg-card space-y-3 mt-auto">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="w-full inline-flex justify-center items-center gap-2 rounded-full bg-gradient-gold px-6 py-3.5 text-sm font-bold text-gold-foreground shadow-gold"
            >
              {t.nav.quote} <ArrowRight className="size-4" />
            </Link>
            <a
              href="tel:+9779744620332"
              className="w-full inline-flex justify-center items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-xs font-semibold text-foreground"
            >
              <Phone className="size-3.5 text-gold" /> +977 9744620332
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
