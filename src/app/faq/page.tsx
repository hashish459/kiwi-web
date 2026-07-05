
import { FAQ } from "@/components/FAQ";
import { faqs } from "@/data/faqs";



export default function FAQPage() {
  return (
    <>
      <section className="py-16 sm:py-20 bg-gradient-to-b from-accent/30 to-background">
        <div className="mx-auto max-w-4xl px-6 sm:px-8 text-center">
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-foreground text-balance">
            Frequently Asked Questions
          </h1>
        </div>
      </section>
      <FAQ />
    </>
  );
}
