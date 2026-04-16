"use client";

import { motion } from "framer-motion";
const Image = "img" as any;
import { TracingBeam } from "@/components/ui/effects/TracingBeam";
import { TeamGrid } from "@/components/blocks/TeamGrid";
import { StatsCounter } from "@/components/blocks/StatsCounter";
import { CTAGlass } from "@/components/blocks/CTAGlass";

const sectionAnim = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
  viewport: { once: true, amount: 0.2 },
} as const;

export default function AboutPage() {
  return (
    <div className="bg-background">
      <TracingBeam>
        <motion.section {...sectionAnim} className="relative">
          <div className="container mx-auto max-w-7xl px-4 py-14 md:py-20">
            <div className="grid gap-10 md:grid-cols-2 md:items-center">
              <div>
                <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                  About Gada Electronics
                </h1>
                <p className="mt-4 text-muted-foreground">
                  We build a premium, modern electronics shopping experience—curated products, clear information, and
                  trust-forward support.
                </p>
                <p className="mt-4 text-muted-foreground">
                  Our goal is simple: reduce decision fatigue and elevate the buying journey with luxurious design and
                  conversion-first structure.
                </p>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/15 via-sky-400/10 to-emerald-400/10" />
                <Image
                  src="/images/hero.png"
                  alt="About Gada Electronics"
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
          <StatsCounter
            stats={[
              { value: "Premium", label: "Curation standard" },
              { value: "Modern", label: "Design language" },
              { value: "Clear", label: "Product storytelling" },
              { value: "Fast", label: "Support response" },
            ]}
            bgColor="bg-card text-white"
          />
        </motion.div>

        <motion.div {...sectionAnim}>
          <TeamGrid
            headline="The team behind the experience"
            subheadline="A small, focused group obsessed with clarity, quality, and premium presentation."
            members={[
              {
                name: "Gada Team",
                title: "Product Curation",
                imageUrl: "/images/product-2.png",
                bio: "Curates a catalog that balances performance, design, and value.",
              },
              {
                name: "Gada Team",
                title: "Customer Experience",
                imageUrl: "/images/product-3.png",
                bio: "Ensures every touchpoint feels premium and reassuring.",
              },
              {
                name: "Gada Team",
                title: "Operations",
                imageUrl: "/images/product-3.png",
                bio: "Keeps delivery, policies, and support smooth and transparent.",
              },
            ]}
          />
        </motion.div>

        <motion.div {...sectionAnim}>
          <CTAGlass
            headline="Want to work with us?"
            description="Reach out for partnerships, bulk orders, or premium sourcing requests."
            ctaLabel="Contact"
            ctaHref="/contact"
            secondaryCtaLabel="View Portfolio"
            secondaryCtaHref="/portfolio"
          />
        </motion.div>
      </TracingBeam>
    </div>
  );
}
