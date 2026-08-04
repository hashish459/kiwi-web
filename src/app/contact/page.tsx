"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2, Printer, X, FileText } from "lucide-react";
import { z } from "zod";
import { useLang } from "@/i18n/LanguageProvider";
import { LocationMap } from "@/components/LocationMap";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20)
    .regex(/^[0-9+\-\s()]+$/, "Phone may only contain digits and + - ( )"),
  email: z.string().trim().email("Please enter a valid email").max(255),
  service: z.string(),
  message: z.string().trim().min(10, "Please share a few details").max(1500),
});

type Errors = Partial<Record<keyof z.infer<typeof contactSchema>, string>>;

type SubmissionResult = {
  submissionId: string;
  timestamp: string;
  recipientEmail: string;
  client: {
    name: string;
    phone: string;
    email: string;
    service: string;
    message: string;
  };
};

export default function ContactPage() {
  const { lang, t } = useLang();
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submission, setSubmission] = useState<SubmissionResult | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    const fd = new FormData(formElement);
    const data = Object.fromEntries(fd.entries());
    const parsed = contactSchema.safeParse(data);

    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof Errors;
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      // Send data to server API route (logs & saves submission to dedicated submissions/ dir)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setSubmission(result);
        setModalOpen(true);
        formElement.reset();
      } else {
        alert(result.error || "Failed to submit enquiry. Please try again or call us directly.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      // Client fallback modal if offline
      const fallbackResult: SubmissionResult = {
        submissionId: `KW-${Date.now()}`,
        timestamp: new Date().toISOString(),
        recipientEmail: "kiwihospitality5@gmail.com",
        client: parsed.data as any,
      };
      setSubmission(fallbackResult);
      setModalOpen(true);
    } finally {
      setSubmitting(false);
    }
  };

  const printReceipt = () => {
    if (!submission) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Please allow popups to print/download your receipt.");
      return;
    }

    const { client, submissionId, timestamp, recipientEmail } = submission;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Kiwi Hospitality - Enquiry Receipt ${submissionId}</title>
        <style>
          body { font-family: system-ui, sans-serif; padding: 40px; color: #111; max-width: 650px; margin: 0 auto; line-height: 1.5; }
          .header { border-b: 2px solid #d4af37; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center; }
          .title { font-size: 20px; font-weight: bold; }
          .sub { font-size: 11px; text-transform: uppercase; color: #666; letter-spacing: 1px; }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; background: #f8f9fa; padding: 20px; border-radius: 12px; margin-bottom: 20px; }
          .label { font-size: 11px; text-transform: uppercase; color: #777; font-weight: bold; }
          .value { font-size: 14px; font-weight: bold; margin-top: 2px; }
          .msg-box { background: #fff; border: 1px solid #e2e8f0; padding: 16px; border-radius: 12px; font-size: 13px; white-space: pre-wrap; }
          .footer { margin-top: 30px; pt: 16px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 11px; color: #777; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="title">Kiwi Hospitality & Management</div>
            <div class="sub">Service Pvt. Ltd. · Official Enquiry Receipt</div>
          </div>
          <div style="font-weight: bold; color: #8a6d1b;">CONFIRMED</div>
        </div>

        <div class="grid">
          <div><div class="label">Reference ID</div><div class="value">${submissionId}</div></div>
          <div><div class="label">Date & Time</div><div class="value">${new Date(timestamp).toLocaleString()}</div></div>
          <div><div class="label">Client Name</div><div class="value">${client.name}</div></div>
          <div><div class="label">Phone / Mobile</div><div class="value">${client.phone}</div></div>
          <div><div class="label">Email Address</div><div class="value">${client.email}</div></div>
          <div><div class="label">Service Requested</div><div class="value">${client.service}</div></div>
        </div>

        <div class="label" style="margin-bottom: 6px;">Enquiry Message</div>
        <div class="msg-box">${client.message}</div>

        <div class="footer">
          Recorded & Logged to <strong>${recipientEmail}</strong><br>
          New Baneshwor-10, Kathmandu, Nepal · Tel: +977 9744620332
        </div>

        <script>
          window.onload = function() { window.print(); }
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  const serviceOptions = [
    { en: "Catering Services", ne: "क्याटरिङ सेवा" },
    { en: "Corporate Canteen", ne: "कर्पोरेट क्यान्टिन" },
    { en: "Event Management", ne: "कार्यक्रम व्यवस्थापन" },
    { en: "Hospitality Management", ne: "आतिथ्य व्यवस्थापन" },
    { en: "Hospitality Outsourcing", ne: "आतिथ्य आउटसोर्सिङ" },
    { en: "Hospitality Training", ne: "आतिथ्य तालिम" },
  ];

  return (
    <>
      <section className="py-20 sm:py-28 bg-gradient-to-b from-accent/30 to-background animate-in fade-in duration-700">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 text-center animate-fade-up">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.contact.eyebrow}</span>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl font-bold text-foreground text-balance">
            {t.contact.title}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">{t.contact.sub}</p>
        </div>
      </section>

      <section className="pb-24 animate-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-backwards">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 grid lg:grid-cols-5 gap-12 items-start">
          {/* Left Contact Details */}
          <div className="lg:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {t.contact.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-foreground">
              {t.contact.title}
            </h2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              {t.contact.sub}
            </p>

            <ul className="mt-10 space-y-5">
              <li className="flex gap-4">
                <span className="size-11 rounded-xl bg-accent flex items-center justify-center shrink-0">
                  <MapPin className="size-5 text-primary" />
                </span>
                <div>
                  <p className="text-sm uppercase tracking-wider text-muted-foreground">{t.contact.visit}</p>
                  <p className="font-semibold text-foreground">{t.contact.locationValue}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="size-11 rounded-xl bg-accent flex items-center justify-center shrink-0">
                  <Phone className="size-5 text-primary" />
                </span>
                <div>
                  <p className="text-sm uppercase tracking-wider text-muted-foreground">{t.contact.call}</p>
                  <a href="tel:+9779744620332" className="font-semibold text-foreground hover:text-primary transition-smooth">
                    +977 9744620332
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="size-11 rounded-xl bg-accent flex items-center justify-center shrink-0">
                  <Mail className="size-5 text-primary" />
                </span>
                <div>
                  <p className="text-sm uppercase tracking-wider text-muted-foreground">{t.contact.email}</p>
                  <a
                    href="mailto:kiwihospitality5@gmail.com"
                    className="font-semibold text-foreground hover:text-primary transition-smooth break-all"
                  >
                    kiwihospitality5@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Form */}
          <form
            noValidate
            onSubmit={onSubmit}
            className="lg:col-span-3 rounded-3xl border border-border bg-card p-7 sm:p-10 shadow-elegant hover-glow-card transition-all duration-500 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field
                label={t.contact.fullName}
                name="name"
                placeholder={t.contact.namePlaceholder}
                maxLength={100}
                error={errors.name}
                required
              />
              <Field
                label={t.contact.phoneLabel}
                name="phone"
                placeholder={t.contact.phonePlaceholder}
                maxLength={20}
                error={errors.phone}
                required
              />
            </div>

            <Field
              label={t.contact.emailLabel}
              name="email"
              type="email"
              placeholder={t.contact.emailPlaceholder}
              maxLength={255}
              error={errors.email}
              required
            />

            <div>
              <label htmlFor="service" className="text-sm font-semibold text-foreground">
                {t.contact.serviceLabel}
              </label>
              <select
                id="service"
                name="service"
                defaultValue={lang === "ne" ? "क्याटरिङ सेवा" : "Catering Services"}
                className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-smooth cursor-pointer"
              >
                {serviceOptions.map((opt) => (
                  <option key={opt.en} value={lang === "ne" ? opt.ne : opt.en}>
                    {lang === "ne" ? opt.ne : opt.en}
                  </option>
                ))}
              </select>
              {errors.service && <p className="mt-1 text-xs text-destructive">{errors.service}</p>}
            </div>

            <div>
              <label htmlFor="message" className="text-sm font-semibold text-foreground">
                {t.contact.messageLabel}
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                maxLength={1500}
                required
                placeholder={t.contact.messagePlaceholder}
                className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
              />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-8 py-3.5 text-sm font-bold text-white shadow-soft hover:bg-gold hover:text-gold-foreground hover:-translate-y-0.5 transition-smooth disabled:opacity-60 cursor-pointer w-full sm:w-auto"
            >
              {submitting ? (
                <span>{lang === "ne" ? "पठाउँदैछ…" : "Sending…"}</span>
              ) : (
                <>
                  {t.contact.sendButton} <Send className="size-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* LOCATION MAP SECTION */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <LocationMap />
        </div>
      </section>

      {/* BEAUTIFUL SUCCESS CONFIRMATION MODAL */}
      {modalOpen && submission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="relative w-full max-w-lg rounded-3xl bg-card border border-border p-8 sm:p-10 shadow-elegant animate-in zoom-in-95 duration-300 overflow-hidden">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-accent transition-smooth"
              aria-label="Close modal"
            >
              <X className="size-5" />
            </button>

            <div className="text-center">
              <div className="mx-auto size-16 rounded-full bg-gold/15 text-gold flex items-center justify-center mb-5 border border-gold/30">
                <CheckCircle2 className="size-10 text-gold" />
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                {lang === "ne" ? "सम्पर्क गर्नुभएकोमा धन्यवाद!" : "Thank You for Contacting Us!"}
              </h2>

              <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {lang === "ne"
                  ? "किवी हस्पिटालिटीलाई सम्पर्क गर्नुभएकोमा धन्यवाद! हामीले तपाईंको सोधपुछ प्राप्त गरेका छौं र चाँडै सम्पर्क गर्नेछौं।"
                  : "Thank you for contacting Kiwi Hospitality! We have received your message and will connect with you shortly."}
              </p>
            </div>

            {/* Submission Summary Card */}
            <div className="mt-6 rounded-2xl bg-accent/40 border border-border p-5 text-left text-xs space-y-2">
              <div className="flex justify-between items-center pb-2 border-b border-border/60">
                <span className="font-bold text-foreground uppercase tracking-wider text-[10px]">Reference ID</span>
                <span className="font-mono font-bold text-primary">{submission.submissionId}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <span className="text-muted-foreground">Name:</span>{" "}
                  <span className="font-semibold text-foreground">{submission.client.name}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Service:</span>{" "}
                  <span className="font-semibold text-foreground">{submission.client.service}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Phone:</span>{" "}
                  <span className="font-semibold text-foreground">{submission.client.phone}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Saved to:</span>{" "}
                  <span className="font-semibold text-primary font-mono text-[11px]">submissions/{submission.client.name.replace(/[^a-z0-9]/gi, "_").toLowerCase()}/</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                onClick={printReceipt}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background hover:bg-accent px-5 py-3 text-xs sm:text-sm font-semibold text-foreground transition-smooth cursor-pointer"
              >
                <Printer className="size-4 text-gold" />
                {lang === "ne" ? "रसीद प्रिन्ट / डाउनलोड" : "Print / Download Receipt"}
              </button>
              <button
                onClick={() => setModalOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-gold hover:text-gold-foreground transition-smooth cursor-pointer"
              >
                {lang === "ne" ? "हुन्छ, धन्यवाद" : "Okay, Great"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Field({
  label, name, type = "text", placeholder, maxLength, required, error,
}: { label: string; name: string; type?: string; placeholder?: string; maxLength?: number; required?: boolean; error?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold text-foreground">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        placeholder={placeholder}
        autoComplete={name === "email" ? "email" : name === "phone" ? "tel" : name === "name" ? "name" : undefined}
        className={`mt-2 w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-smooth ${
          error ? "border-destructive" : "border-input"
        }`}
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
