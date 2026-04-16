"use client";

import { motion } from "framer-motion";
const Image = "img" as any;
import { ContactForm } from "@/components/blocks/ContactForm";
import { CTAGlass } from "@/components/blocks/CTAGlass";

const sectionAnim = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
  viewport: { once: true, amount: 0.2 },
} as const;

export default function ContactPage() {
  return (
    <div className="bg-background">
      <motion.section {...sectionAnim} className="relative">
        <div className="container mx-auto max-w-7xl px-4 py-14 md:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                Contact
              </h1>
              <p className="mt-4 text-muted-foreground">
                Questions about products, bulk orders, warranty, or returns? We’ll respond with clarity and speed.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/10" />
              <Image
                src="/images/product-3.png"
                alt="Contact Gada Electronics"
                width={1200}
                height={900}
                className="h-auto w-full object-cover"
                priority
              />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-sm opacity-90">Concierge support</p>
                <p className="text-lg font-semibold">We’re here to help</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.div {...sectionAnim}>
        <ContactForm
          headline="Send us a message"
          subheadline="We typically respond within 1–2 business days."
          contactInfo={[
            { icon: "Mail", label: "Email", value: "support@gadaelectronics.example" },
            { icon: "Phone", label: "Phone", value: "+1 (000) 000-0000" },
            { icon: "MapPin", label: "Location", value: "By appointment / Online" },
          ]}
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <CTAGlass
          headline="Prefer browsing first?"
          description="Explore our services and curated shopping flow."
          ctaLabel="Explore Services"
          ctaHref="/services"
          secondaryCtaLabel="View Portfolio"
          secondaryCtaHref="/portfolio"
        />
      </motion.div>
    </div>
  );
}
