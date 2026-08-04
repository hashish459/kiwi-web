"use client";

import { useLang } from "@/i18n/LanguageProvider";
import { ShieldCheck, Lock, Key, Server, EyeOff, FileCheck } from "lucide-react";

export default function PrivacyPage() {
  const { lang } = useLang();
  return (
    <>
      <article className="py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="border-b border-border pb-8 mb-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent border border-border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-4">
              <ShieldCheck className="size-3.5 text-gold" />
              {lang === "ne" ? "सुरक्षा र गोपनीयता कानुनी मापदण्ड" : "Security & Data Confidentiality Standards"}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
              {lang === "ne" ? "गोपनीयता नीति तथा डेटा सुरक्षा" : "Privacy Policy & Data Security"}
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              {lang === "ne" ? "अन्तिम अद्यावधिक: २०८१ / २०२६" : "Last updated: August 2026 · Standard Security Framework"}
            </p>
          </div>

          {/* SECURITY MEASURES HIGHLIGHT GRID */}
          <div className="grid sm:grid-cols-3 gap-5 mb-12">
            <div className="p-5 rounded-2xl bg-card border border-border shadow-xs hover-glow-card">
              <Lock className="size-6 text-gold mb-3" />
              <h3 className="font-display font-bold text-foreground">{lang === "ne" ? "इन्क्रिप्सन (TLS/HTTPS)" : "Data Confidentiality"}</h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {lang === "ne" ? "सञ्चारमा TLS इन्क्रिप्सन र सुरक्षित भण्डारण।" : "Enforced TLS 1.3 encryption in transit with HTTP Strict Transport Security."}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-card border border-border shadow-xs hover-glow-card">
              <Server className="size-6 text-gold mb-3" />
              <h3 className="font-display font-bold text-foreground">{lang === "ne" ? "डेटा अखण्डता (Integrity)" : "Data Integrity & Sanitization"}</h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {lang === "ne" ? "एक्सएसएस (XSS) र इन्जेक्सनबाट कडा सुरक्षा।" : "Server-side input sanitization protecting against code injection and XSS."}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-card border border-border shadow-xs hover-glow-card">
              <EyeOff className="size-6 text-gold mb-3" />
              <h3 className="font-display font-bold text-foreground">{lang === "ne" ? "गोपनीयता ग्यारेन्टी" : "Zero Third-Party Leaks"}</h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {lang === "ne" ? "तपाईंको डेटा कसैलाई बेचिने वा साटिने छैन।" : "Strict confidentiality — client records are never sold or shared with third parties."}
              </p>
            </div>
          </div>

          <div className="space-y-8 text-foreground/85 leading-relaxed">
            {lang === "ne" ? (
              <>
                <p className="text-lg text-muted-foreground">किवी हस्पिटालिटी एण्ड म्यानेजमेन्ट सर्भिस प्रा. लि. ("किवी", "हामी") तपाईंको गोपनीयता र डेटा सुरक्षालाई प्राथमिकता दिन्छ।</p>

                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2.5">
                    <Key className="size-5 text-gold" /> १. डेटा संकलन र गोपनीयता (Confidentiality)
                  </h2>
                  <p>हामी नाम, सम्पर्क विवरण, इमेल, र कार्यक्रम सम्बन्धी आवश्यकताहरू फारम भर्दा संकलन गर्छौं। यी विवरणहरू केवल सोधपुछ प्रबन्ध गर्न र सेवा प्रदान गर्न प्रयोग गरिन्छ।</p>
                </div>

                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2.5">
                    <ShieldCheck className="size-5 text-gold" /> २. सुरक्षा तथा आक्रमण प्रतिरक्षा (Security Defenses)
                  </h2>
                  <p>हाम्रो वेबसाइटमा आधुनिक सुरक्षा मापदण्डहरू लागू गरिएका छन्:</p>
                  <ul className="list-disc pl-6 space-y-2 text-sm">
                    <li><strong>Content Security Policy (CSP):</strong> स्क्रिप्ट इन्जेक्सन (XSS) र अनाधिकृत स्रोतबाट कोड चलाउन रोक।</li>
                    <li><strong>Clickjacking Defense (X-Frame-Options: DENY):</strong> वेभसाइटलाई अनाधिकृत फ्रेमभित्र राख्न प्रतिबन्ध।</li>
                    <li><strong>Rate Limiting (DoS Defense):</strong> स्वचालित स्प्याम र DoS आक्रमण रोक्न सोधपुछ दर नियन्त्रण।</li>
                    <li><strong>Input Sanitization:</strong> सबै संकलित विवरणहरूको सर्भर-साइड शुद्धीकरण।</li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2.5">
                    <FileCheck className="size-5 text-gold" /> ३. डेटा अधिकार तथा सम्पर्क
                  </h2>
                  <p>तपाईंले जुनसुकै समयमा आफ्नो व्यक्तिगत डेटा हेर्न वा हटाउन अनुरोध गर्न सक्नुहुन्छ: <strong>kiwihospitality5@gmail.com</strong></p>
                </div>
              </>
            ) : (
              <>
                <p className="text-lg text-muted-foreground">Kiwi Hospitality and Management Service Pvt. Ltd. ("Kiwi", "we", "us") prioritizes information security, privacy confidentiality, and operational integrity across all digital channels.</p>

                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2.5">
                    <Key className="size-5 text-gold" /> 1. Confidentiality & Data Collection
                  </h2>
                  <p>We collect essential details including full name, phone number, email address, and service preferences solely to deliver hospitality services, issue formal receipts, and coordinate catering operations. All client information is treated as strictly confidential and is never commercialized or shared with unauthorized entities.</p>
                </div>

                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2.5">
                    <ShieldCheck className="size-5 text-gold" /> 2. Technical Security Defenses
                  </h2>
                  <p>Our platform adheres to standard cybersecurity defense practices:</p>
                  <ul className="list-disc pl-6 space-y-2 text-sm">
                    <li><strong>Content Security Policy (CSP):</strong> Prevents Cross-Site Scripting (XSS) and unauthorized dynamic script executions.</li>
                    <li><strong>Clickjacking Prevention (X-Frame-Options: DENY):</strong> Enforces frame boundary protection preventing malicious overlay attacks.</li>
                    <li><strong>Rate Limiting & DoS Mitigation:</strong> API endpoints employ sliding-window rate limiting to suppress automated bots, brute-force spam, and Denial-of-Service attempts.</li>
                    <li><strong>Input Sanitization & Integrity:</strong> Server-side input escaping neutralizes potential HTML, script, and directory traversal vectors before data persists to storage.</li>
                    <li><strong>Strict-Transport-Security (HSTS):</strong> Forces encrypted TLS 1.3 HTTPS transport for all client-server communications.</li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2.5">
                    <FileCheck className="size-5 text-gold" /> 3. Data Rights & Inquiries
                  </h2>
                  <p>Clients maintain full authority over their personal data. To request data inspection, modification, or complete erasure, please contact our compliance team at <strong>kiwihospitality5@gmail.com</strong> or call <strong>+977 9744620332</strong>.</p>
                </div>
              </>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
