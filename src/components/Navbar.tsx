"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import logoOld from "@/assets/logo.png";
import logoNew from "@/assets/logo-new.png";
import logoBrand from "@/assets/logo-brand.png";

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
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [open]);

  // Close menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.nav.projects },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/about", label: t.nav.about },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: t.nav.contact },
  ] as const;

  return (
    <>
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
              src={logoBrand.src}
              alt="Kiwi Hospitality logo"
              width={64}
              height={64}
              className="h-11 sm:h-13 w-auto object-contain group-hover:scale-105 transition-smooth"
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
            {links.map((l) => {
              const isActive = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`px-2.5 py-1.5 lg:px-3.5 lg:py-2 text-xs lg:text-sm font-semibold rounded-full transition-smooth ${
                    isActive
                      ? "bg-accent text-black font-extrabold shadow-xs border border-black/10"
                      : "text-foreground/80 hover:text-black hover:bg-accent/40"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}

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
              type="button"
              className="p-2.5 rounded-xl border border-border bg-card text-foreground hover:bg-accent focus:outline-none transition-smooth cursor-pointer active:scale-95"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close Navigation Menu" : "Open Navigation Menu"}
            >
              {open ? <X className="size-6 text-foreground" /> : <Menu className="size-6 text-foreground" />}
            </button>
          </div>
        </div>
      </header>

      {/* FULLSCREEN ACCESSIBLE MOBILE OVERLAY MENU DRAWER */}
      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="md:hidden fixed inset-0 z-[100] bg-background/98 backdrop-blur-2xl flex flex-col justify-between overflow-y-auto animate-in fade-in zoom-in-95 duration-250"
        >
          {/* Top Bar Header */}
          <div className="h-16 sm:h-20 px-4 sm:px-6 flex items-center justify-between border-b border-border bg-card/60">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5"
            >
              <img src={logoBrand.src} alt="Kiwi Hospitality" className="h-10.5 w-auto object-contain" />
              <div className="flex flex-col leading-tight">
                <span className="font-display text-base font-bold text-foreground">Kiwi Hospitality</span>
                <span className="text-[9px] uppercase tracking-wider text-muted-foreground">
                  & Management Service Pvt. Ltd.
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-2.5 rounded-xl border border-border bg-accent/60 text-foreground hover:bg-accent focus:outline-none cursor-pointer"
              aria-label="Close menu"
            >
              <X className="size-6 text-foreground" />
            </button>
          </div>

          {/* Main Links List */}
          <div className="px-5 py-6 flex-1 space-y-6 overflow-y-auto">
            <nav className="flex flex-col gap-2">
              {links.map((l) => {
                const isActive = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`px-4 py-3.5 rounded-2xl text-base font-bold transition-all duration-200 flex items-center justify-between min-h-[50px] ${
                      isActive
                        ? "bg-accent text-black font-extrabold shadow-soft border border-black/15"
                        : "text-foreground hover:bg-accent/50 hover:text-black"
                    }`}
                  >
                    <span>{l.label}</span>
                    <ArrowRight className={`size-4 ${isActive ? "text-black" : "text-muted-foreground"}`} />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom Action Cards */}
          <div className="p-5 border-t border-border bg-card/80 space-y-3 mt-auto">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="w-full inline-flex justify-center items-center gap-2 rounded-full bg-gradient-gold px-6 py-4 text-sm font-bold text-gold-foreground shadow-gold active:scale-98 transition-smooth"
            >
              {t.nav.quote} <ArrowRight className="size-4" />
            </Link>

            <a
              href="tel:+9779744620332"
              className="w-full inline-flex justify-center items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-xs font-bold text-foreground hover:bg-accent transition-smooth"
            >
              <Phone className="size-4 text-gold" /> +977 9744620332
            </a>
          </div>
        </div>
      )}
    </>
  );
}
