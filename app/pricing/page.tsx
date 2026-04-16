"use client";

import { motion } from "framer-motion";
const Image = "img" as any;
import { PricingTable } from "@/components/blocks/PricingTable";
import { CTAGlass } from "@/components/blocks/CTAGlass";

const sectionAnim = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
  viewport: { once: true, amount: 0.2 },
} as const;

export default function PricingPage() {
  return (
    <div className="bg-background">
      <motion.section {...sectionAnim} className="relative">
        <div className="container mx-auto max-w-7xl px-4 py-14 md:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                Pricing
              </h1>
              <p className="mt-4 text-muted-foreground">
                Transparent packages for premium support—choose the level of concierge you want around your purchase.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/15 via-sky-400/10 to-emerald-400/10" />
              <Image
                src="/images/product-3.png"
                alt="Pricing preview"
                width={1200}
                height={900}
                className="relative h-auto w-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </motion.section>

      <motion.div {...sectionAnim}>
        <PricingTable
          headline="Concierge packages"
          subheadline="Designed for confidence, clarity, and premium support."
          tiers={[
            {
              name: "Essential",
              price: "$0",
              period: "per order",
              description: "Clean product discovery and standard support.",
              features: [
                "Curated catalog browsing",
                "Standard delivery updates",
                "Basic support via contact form",
              ],
              ctaLabel: "Start Browsing",
              ctaHref: "/services",
            },
            {
              name: "Premium",
              price: "$29",
              period: "per order",
              description: "Extra reassurance and faster help when you need it.",
              features: [
                "Priority support",
                "Setup guidance checklist",
                "Warranty assistance coordination",
                "Returns guidance",
              ],
              ctaLabel: "Choose Premium",
              ctaHref: "/contact",
              highlighted: true,
            },
            {
              name: "Business",
              price: "Custom",
              period: "",
              description: "Bulk orders and sourcing for teams and organizations.",
              features: [
                "Bulk pricing",
                "Sourcing requests",
                "Dedicated point of contact",
                "Custom delivery coordination",
              ],
              ctaLabel: "Request Quote",
              ctaHref: "/contact",
            },
          ]}
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <CTAGlass
          headline="Not sure which package fits?"
          description="Tell us your needs and we’ll recommend the best option."
          ctaLabel="Contact"
          ctaHref="/contact"
          secondaryCtaLabel="About Us"
          secondaryCtaHref="/about"
        />
      </motion.div>
    </div>
  );
}
