"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { z } from "zod";
const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20)
    .regex(/^[0-9+\-\s()]+$/, "Phone may only contain digits and + - ( )"),
  email: z.string().trim().email("Please enter a valid email").max(255),
  service: z.enum(["Catering", "Corporate Canteen", "Event Management", "Hospitality Management"]),
  message: z.string().trim().min(10, "Please share a few details").max(1500),
});

type Errors = Partial<Record<keyof z.infer<typeof contactSchema>, string>>;

export default function ContactPage() {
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
    // Open user's mail client with sanitized prefilled body — no third party calls
    const subject = encodeURIComponent(`Enquiry: ${parsed.data.service} — ${parsed.data.name}`);
    const body = encodeURIComponent(
      `Name: ${parsed.data.name}\nPhone: ${parsed.data.phone}\nEmail: ${parsed.data.email}\nService: ${parsed.data.service}\n\n${parsed.data.message}`,
    );
    window.location.href = `mailto:kiwihospitality5@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setSubmitting(false);
  };

  return (
    <>
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Get in touch</span>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl font-bold text-foreground text-balance">
              Let's create something memorable.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              Tell us about your event, contract or idea — we typically respond within 24 hours.
            </p>

            <ul className="mt-10 space-y-5">
              <li className="flex gap-4">
                <span className="size-11 rounded-xl bg-accent flex items-center justify-center shrink-0">
                  <MapPin className="size-5 text-primary" />
                </span>
                <div>
                  <p className="text-sm uppercase tracking-wider text-muted-foreground">Visit</p>
                  <p className="font-semibold text-foreground">New Baneshwor-10, Kathmandu, Nepal</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="size-11 rounded-xl bg-accent flex items-center justify-center shrink-0">
                  <Phone className="size-5 text-primary" />
                </span>
                <div>
                  <p className="text-sm uppercase tracking-wider text-muted-foreground">Call</p>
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
                  <p className="text-sm uppercase tracking-wider text-muted-foreground">Email</p>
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

          <form
            noValidate
            onSubmit={onSubmit}
            className="lg:col-span-3 rounded-3xl border border-border bg-card p-7 sm:p-10 shadow-elegant space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full name" name="name" placeholder="Your name" maxLength={100} error={errors.name} required />
              <Field label="Phone" name="phone" placeholder="+977 …" maxLength={20} error={errors.phone} required />
            </div>
            <Field label="Email" name="email" type="email" placeholder="you@email.com" maxLength={255} error={errors.email} required />
            <div>
              <label htmlFor="service" className="text-sm font-semibold text-foreground">Service interested in</label>
              <select
                id="service"
                name="service"
                defaultValue="Catering"
                className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
              >
                <option>Catering</option>
                <option>Corporate Canteen</option>
                <option>Event Management</option>
                <option>Hospitality Management</option>
              </select>
              {errors.service && <p className="mt-1 text-xs text-destructive">{errors.service}</p>}
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-semibold text-foreground">Tell us more</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                maxLength={1500}
                required
                placeholder="Date, guest count, location, vision…"
                className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
              />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:shadow-elegant hover:-translate-y-0.5 transition-smooth disabled:opacity-60"
            >
              {sent ? "Thank you — we'll be in touch!" : (<>Send enquiry <Send className="size-4" /></>)}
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

