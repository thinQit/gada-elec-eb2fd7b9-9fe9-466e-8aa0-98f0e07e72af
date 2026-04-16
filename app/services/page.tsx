"use client";

import { motion } from "framer-motion";
const Image = "img" as any;
import { FeaturesCards3D } from "@/components/blocks/FeaturesCards3D";
import { FAQAccordion } from "@/components/blocks/FAQAccordion";
import { CTAGlass } from "@/components/blocks/CTAGlass";

const sectionAnim = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
  viewport: { once: true, amount: 0.2 },
} as const;

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <motion.section {...sectionAnim} className="relative">
        <div className="container mx-auto max-w-7xl px-4 py-14 md:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                Services
              </h1>
              <p className="mt-4 text-muted-foreground">
                More than a catalog—Gada Electronics supports your purchase with premium, trust-forward services.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full border border-border bg-card px-4 py-2 text-sm">
                  Product sourcing
                </span>
                <span className="rounded-full border border-border bg-card px-4 py-2 text-sm">
                  Setup guidance
                </span>
                <span className="rounded-full border border-border bg-card px-4 py-2 text-sm">
                  Warranty support
                </span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/10" />
              <Image
                src="/images/product-2.png"
                alt="Services preview"
                width={1200}
                height={900}
                className="h-auto w-full object-cover"
                priority
              />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-sm opacity-90">Premium support</p>
                <p className="text-lg font-semibold">Designed for confidence</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.div {...sectionAnim}>
        <FeaturesCards3D
          badge="Services"
          headline="Everything around the product"
          subheadline="A luxurious experience means the details are handled."
          features={[
            {
              icon: "Search",
              title: "Curated recommendations",
              description: "We help you choose based on needs, not noise.",
            },
            {
              icon: "Package",
              title: "Premium packaging",
              description: "Careful handling and presentation that matches the product.",
            },
            {
              icon: "Wrench",
              title: "Setup & guidance",
              description: "Optional guidance to get you up and running quickly.",
            },
            {
              icon: "RefreshCcw",
              title: "Returns support",
              description: "Clear policies and a straightforward process.",
            },
            {
              icon: "ShieldCheck",
              title: "Warranty assistance",
              description: "We help coordinate warranty steps and documentation.",
            },
            {
              icon: "Headphones",
              title: "Concierge help",
              description: "Human-first support for pre- and post-purchase questions.",
            },
          ]}
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <FAQAccordion
          headline="Service FAQ"
          subheadline="Quick answers to common questions."
          items={[
            {
              question: "Do you help me choose the right product?",
              answer:
                "Yes—our approach is curation-first. We guide you using clear specs and your real needs.",
            },
            {
              question: "How do returns work?",
              answer:
                "We keep returns straightforward with transparent steps. Contact us and we’ll guide you through the process.",
            },
            {
              question: "Do you offer warranty support?",
              answer:
                "Yes. We assist with warranty documentation and the support flow to reduce friction.",
            },
            {
              question: "Can I request bulk or business orders?",
              answer:
                "Absolutely—reach out via the contact page for bulk pricing and sourcing requests.",
            },
          ]}
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <CTAGlass
          headline="Need a recommendation?"
          description="Tell us what you’re looking for and we’ll suggest the best options."
          ctaLabel="Contact Concierge"
          ctaHref="/contact"
          secondaryCtaLabel="See Pricing"
          secondaryCtaHref="/pricing"
        />
      </motion.div>
    </div>
  );
}
