"use client";

import { useLang } from "@/i18n/LanguageProvider";



export default function PrivacyPage() {
  const { lang } = useLang();
  return (
    <>
      <article className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 sm:px-8 prose prose-neutral">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {lang === "ne" ? "कानुनी" : "Legal"}
          </span>
          <h1 className="mt-2 font-display text-5xl font-bold text-foreground">
            {lang === "ne" ? "गोपनीयता नीति" : "Privacy Policy"}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {lang === "ne" ? "अन्तिम अद्यावधिक: मे २०२६" : "Last updated: May 2026"}
          </p>

          <div className="mt-8 space-y-6 text-foreground/85 leading-relaxed">
            {lang === "ne" ? (
              <>
                <p>किवी हस्पिटालिटी एण्ड म्यानेजमेन्ट सर्भिस प्रा. लि. ("किवी", "हामी") तपाईंको गोपनीयतालाई गम्भीरतापूर्वक लिन्छ।</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">हामी कस्तो जानकारी संकलन गर्छौं</h2>
                <p>नाम, सम्पर्क विवरण, कार्यक्रम मिति, मेनु प्राथमिकता र भुक्तानी सम्बन्धी जानकारी — तपाईंले फारम भर्दा वा हामीलाई सम्पर्क गर्दा।</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">कसरी प्रयोग हुन्छ</h2>
                <p>हामी यो जानकारी प्रस्ताव तयार गर्न, कार्यक्रम सम्हाल्न र हाम्रो सेवा सुधार्न प्रयोग गर्छौं। हामी तपाईंको स्वीकृतिविना तेस्रो पक्षलाई बिक्री गर्दैनौं।</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">कुकीज</h2>
                <p>हाम्रो वेबसाइट साइट प्रयोगको विश्लेषण गर्न आधारभूत कुकीज प्रयोग गर्न सक्छ।</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">तपाईंका अधिकार</h2>
                <p>तपाईंले आफ्नो जानकारी हेर्न, सच्याउन वा हटाउन अनुरोध गर्न सक्नुहुन्छ — hello@kiwihospitality.com.np मा सम्पर्क गर्नुहोस्।</p>
              </>
            ) : (
              <>
                <p>Kiwi Hospitality and Management Service Pvt. Ltd. ("Kiwi", "we", "us") takes your privacy seriously. This policy explains what we collect and how we use it.</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">Information we collect</h2>
                <p>Name, contact details, event dates, menu preferences and billing information — collected when you submit an enquiry, sign a contract, or correspond with us.</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">How we use it</h2>
                <p>To prepare proposals, deliver our services, send relevant updates and improve our offerings. We do not sell your data to third parties.</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">Cookies</h2>
                <p>Our website may use basic cookies for analytics and language preference. You can disable cookies in your browser at any time.</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">Data retention</h2>
                <p>We retain enquiry and contract records for the duration required by Nepali tax and company law, and delete them on request thereafter.</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">Your rights</h2>
                <p>You can request access, correction or deletion of your personal data by writing to hello@kiwihospitality.com.np.</p>
                <h2 className="font-display text-2xl font-bold text-foreground mt-8">Contact</h2>
                <p>Kiwi Hospitality and Management Service Pvt. Ltd., Suburna Marg, Ward 10, Kathmandu, Nepal · hello@kiwihospitality.com.np</p>
              </>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
