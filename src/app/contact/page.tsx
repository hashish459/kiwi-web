"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { z } from "zod";
import { useLang } from "@/i18n/LanguageProvider";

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

export default function ContactPage() {
  const { lang, t } = useLang();
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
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
    const subject = encodeURIComponent(`Enquiry: ${parsed.data.service} — ${parsed.data.name}`);
    const body = encodeURIComponent(
      `Name: ${parsed.data.name}\nPhone: ${parsed.data.phone}\nEmail: ${parsed.data.email}\nService: ${parsed.data.service}\n\n${parsed.data.message}`,
    );
    window.location.href = `mailto:kiwihospitality5@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setSubmitting(false);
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
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 grid lg:grid-cols-5 gap-12">
          {/* Left Contact Details */}
          <div className="lg:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {t.contact.eyebrow}
            </span>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl font-bold text-foreground text-balance">
              {t.contact.title}
            </h1>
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
            className="lg:col-span-3 rounded-3xl border border-border bg-card p-7 sm:p-10 shadow-elegant space-y-5"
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
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-3.5 text-sm font-bold text-white shadow-soft hover:bg-gold hover:text-gold-foreground hover:-translate-y-0.5 transition-smooth disabled:opacity-60 cursor-pointer"
            >
              {sent ? t.contact.thankYou : (<>{t.contact.sendButton} <Send className="size-4" /></>)}
            </button>
          </form>
        </div>
      </section>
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
