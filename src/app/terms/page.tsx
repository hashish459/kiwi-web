"use client";

import { useLang } from "@/i18n/LanguageProvider";
import { ShieldCheck, FileText, Lock, Scale, AlertTriangle } from "lucide-react";

export default function TermsPage() {
  const { lang } = useLang();
  return (
    <>
      <article className="py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="border-b border-border pb-8 mb-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent border border-border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-4">
              <FileText className="size-3.5 text-gold" />
              {lang === "ne" ? "कानुनी सेवा सर्तहरू" : "Legal Service & Integrity Agreement"}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
              {lang === "ne" ? "नियम तथा कानुनी सर्तहरू" : "Terms & Conditions of Service"}
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              {lang === "ne" ? "अन्तिम अद्यावधिक: २०८१ / २०२६" : "Last updated: August 2026 · Standard Legal Framework"}
            </p>
          </div>

          <div className="space-y-8 text-foreground/85 leading-relaxed">
            {lang === "ne" ? (
              <>
                <p className="text-lg text-muted-foreground">यी कानुनी सर्तहरूले किवी हस्पिटालिटी एण्ड म्यानेजमेन्ट सर्भिस प्रा. लि. द्वारा प्रदान गरिने सम्पूर्ण डिजिटल तथा भौतिक आतिथ्य सेवाहरू नियन्त्रण गर्छन्।</p>

                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2.5">
                    <Scale className="size-5 text-gold" /> १. बुकिङ, सम्झौता र भुक्तानी
                  </h2>
                  <p>सेवा निश्चित गर्न ३०% अग्रिम भुक्तानी आवश्यक छ। बाँकी रकम सम्झौतामा उल्लेखित तालिका अनुसार वा कार्यक्रम सम्पन्न भएको दिन चुक्ता गर्नुपर्छ।</p>
                </div>

                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2.5">
                    <ShieldCheck className="size-5 text-gold" /> २. प्रणाली प्रयोग र प्लेटफर्म अखण्डता (System Integrity)
                  </h2>
                  <p>हाम्रो डिजिटल प्लेटफर्म र सोधपुछ प्रणाली प्रयोग गर्दा देहायका गतिविधिहरू पूर्ण रूपमा निषेध गरिएको छ:</p>
                  <ul className="list-disc pl-6 space-y-2 text-sm">
                    <li>स्वचालित बोट (Bots) वा स्क्रिप्टद्वारा DoS / स्प्याम सोधपुछ पठाउने।</li>
                    <li>वेभसाइटको सुरक्षा संयन्त्र उल्लङ्घन गर्ने वा अनाधिकृत डेटा पहुँचको प्रयास गर्ने।</li>
                    <li>वेभसाइट सामग्री, कोड वा ब्रान्ड सम्पत्तिको अनाधिकृत प्रतिलिपि वा दुरुपयोग गर्ने।</li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2.5">
                    <Lock className="size-5 text-gold" /> ३. गोपनीयता र बौद्धिक सम्पत्ति
                  </h2>
                  <p>हाम्रा मेनु, कर्पोरेट प्रस्ताव र सेवा मोडलहरू किवी हस्पिटालिटीको बौद्धिक सम्पत्ति हुन्। ग्राहक र हाम्रो बीच आदानप्रदान हुने व्यावसायिक विवरणहरू पूर्ण रूपमा गोपनीय रहनेछन्।</p>
                </div>
              </>
            ) : (
              <>
                <p className="text-lg text-muted-foreground">These terms govern all services, agreements, and digital platform interactions provided by Kiwi Hospitality and Management Service Pvt. Ltd. By booking our services or utilizing our website, you agree to these legal standards.</p>

                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2.5">
                    <Scale className="size-5 text-gold" /> 1. Bookings, Contracts & Billing Integrity
                  </h2>
                  <p>A signed contract and a 30% advance payment are required to secure catering, corporate canteen, or event management services. Outstanding balances must be settled per agreed contract milestones or upon service completion.</p>
                </div>

                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2.5">
                    <ShieldCheck className="size-5 text-gold" /> 2. Digital Platform Integrity & Acceptable Use
                  </h2>
                  <p>To preserve operational stability, availability, and security for all users, the following actions are strictly prohibited:</p>
                  <ul className="list-disc pl-6 space-y-2 text-sm">
                    <li>Executing automated bot submissions, DoS/DDoS attacks, or unauthorized penetration attempts against our API endpoints.</li>
                    <li>Injecting malicious payload scripts, HTML tags, or path traversal sequences into contact forms.</li>
                    <li>Scraping, cloning, or reproducing proprietary brand media, menu frameworks, or corporate assets without prior written consent.</li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2.5">
                    <Lock className="size-5 text-gold" /> 3. Confidentiality & Intellectual Property
                  </h2>
                  <p>All formal proposals, custom culinary menus, training modules, and business pricing quotes shared with clients remain confidential. Both parties agree to protect proprietary operational disclosures under mutual non-disclosure integrity.</p>
                </div>

                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2.5">
                    <AlertTriangle className="size-5 text-gold" /> 4. Governing Law & Dispute Resolution
                  </h2>
                  <p>These terms are governed by the laws of Nepal. Any dispute arising under these terms shall be subject to the exclusive jurisdiction of the courts in Kathmandu, Nepal.</p>
                </div>
              </>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
