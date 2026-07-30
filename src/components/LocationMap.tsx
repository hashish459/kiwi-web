"use client";

import { MapPin, Navigation, Clock, Phone, ExternalLink } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";

interface LocationMapProps {
  className?: string;
  height?: string;
  showDetails?: boolean;
}

export function LocationMap({
  className = "",
  height = "h-[450px]",
  showDetails = true,
}: LocationMapProps) {
  const { lang } = useLang();

  // New Baneshwor-10, Kathmandu, Nepal Google Maps Embed
  const mapEmbedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14130.927160751918!2d85.3283257!3d27.6915234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb199a06c2eaf9%3A0xc5670a927a13f09d!2sNew%20Baneshwor%2C%20Kathmandu%2044600!5e0!3m2!1sen!2snp!4v1710000000000!5m2!1sen!2snp";

  const directMapUrl = "https://maps.google.com/?q=New+Baneshwor-10,+Kathmandu,+Nepal";

  return (
    <div className={`rounded-3xl border border-border bg-card shadow-elegant overflow-hidden ${className}`}>
      {showDetails && (
        <div className="p-6 sm:p-8 border-b border-border/80 bg-accent/20 flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {lang === "ne" ? "हाम्रो ठेगाना" : "Our Headquarters"}
            </span>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-foreground">
              {lang === "ne" ? "किवी हस्पिटालिटी - काठमाडौं" : "Kiwi Hospitality - Kathmandu"}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground flex items-center gap-2">
              <MapPin className="size-4 text-gold shrink-0" />
              {lang === "ne" ? "न्यू बानेश्वर-१०, काठमाडौं, नेपाल" : "New Baneshwor-10, Kathmandu, Nepal"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:+9779744620332"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-xs font-semibold text-foreground hover:bg-accent transition-smooth"
            >
              <Phone className="size-3.5 text-gold" /> +977 9744620332
            </a>
            <a
              href={directMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground text-white hover:bg-gold hover:text-gold-foreground px-5 py-2.5 text-xs font-bold shadow-soft transition-smooth"
            >
              <Navigation className="size-3.5" />
              {lang === "ne" ? "नेभिगेसन खोल्नुहोस्" : "Get Directions"}
              <ExternalLink className="size-3 opacity-70" />
            </a>
          </div>
        </div>
      )}

      {/* Interactive Google Map Iframe Container */}
      <div className={`relative w-full ${height} bg-secondary/50`}>
        <iframe
          title="Kiwi Hospitality Location Map - New Baneshwor Kathmandu"
          src={mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="size-full filter grayscale-[15%] contrast-[105%] hover:grayscale-0 transition-all duration-500"
        />

        {/* Floating Quick Info Card inside Map */}
        <div className="absolute bottom-4 left-4 right-4 sm:right-auto max-w-sm p-4 rounded-2xl bg-background/95 backdrop-blur-md border border-border/80 shadow-soft hidden sm:block">
          <div className="flex items-start gap-3">
            <div className="size-10 rounded-xl bg-gold/15 flex items-center justify-center shrink-0 border border-gold/30">
              <Clock className="size-5 text-gold" />
            </div>
            <div>
              <p className="font-bold text-foreground text-xs uppercase tracking-wider">
                {lang === "ne" ? "कार्यालय समय" : "Office Hours"}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {lang === "ne" ? "आइतबार – शुक्रबार: बिहान ७:०० - साँझ ७:००" : "Sunday – Friday: 7:00 AM – 7:00 PM"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
