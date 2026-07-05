"use client";

import { useLang } from "@/i18n/LanguageProvider";



export default function TermsPage() {
  const { lang } = useLang();
  return (
    <>
      <article className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {lang === "ne" ? "कानुनी" : "Legal"}
          </span>
          <h1 className="mt-2 font-display text-5xl font-bold text-foreground">
            {lang === "ne" ? "नियम तथा सर्तहरू" : "Terms & Conditions"}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {lang === "ne" ? "अन्तिम अद्यावधिक: मे २०२६" : "Last updated: May 2026"}
          </p>

          <div className="mt-8 space-y-6 text-foreground/85 leading-relaxed">
            {lang === "ne" ? (
              <>
                <p>यी सर्तहरूले किवी हस्पिटालिटीद्वारा प्रदान गरिने सबै सेवाहरू नियन्त्रण गर्छन्। हाम्रो सेवा बुक गरेर तपाईं यी सर्तहरूमा सहमत हुनुहुन्छ।</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">१. बुकिङ र भुक्तानी</h2>
                <p>हस्ताक्षरित प्रस्तावसँगै ३०% अग्रिम भुक्तानी आवश्यक छ। बाँकी रकम कार्यक्रमको दिन वा कन्ट्र्याक्टमा उल्लेख गरिएको तालिका अनुसार।</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">२. रद्दीकरण</h2>
                <p>१४ दिनभन्दा बढी अघि रद्द भएमा अग्रिम फिर्ता हुन्छ। ७ दिनभित्र रद्द भएमा अग्रिम फिर्ता हुने छैन।</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">३. खाद्य सुरक्षा</h2>
                <p>हामी HACCP-मिल्दो सरसफाइ अभ्यास पालना गर्छौं तर ग्राहकले एलर्जी र विशेष आहार आवश्यकताहरू अग्रिम जानकारी दिनुपर्छ।</p>
              </>
            ) : (
              <>
                <p>These terms govern all services provided by Kiwi Hospitality and Management Service Pvt. Ltd. By booking our services you agree to be bound by them.</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">1. Bookings & Payments</h2>
                <p>A signed proposal and a 30% advance payment are required to confirm a booking. The balance is payable per the schedule in your contract or on the day of the event.</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">2. Cancellations</h2>
                <p>Cancellations more than 14 days before the event date are eligible for a full refund of the advance. Cancellations within 7 days forfeit the advance.</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">3. Food Safety & Allergens</h2>
                <p>We follow HACCP-aligned hygiene practices. Clients must disclose allergies and special dietary requirements at the time of menu confirmation.</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">4. Force Majeure</h2>
                <p>Kiwi is not liable for non-performance caused by events beyond reasonable control, including natural disasters, government action, or strikes.</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">5. Liability</h2>
                <p>Our maximum liability under any contract is limited to the total fees paid by the client for that contract.</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">6. Governing Law</h2>
                <p>These terms are governed by the laws of Nepal. Any dispute shall be resolved in the courts of Kathmandu.</p>
              </>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
