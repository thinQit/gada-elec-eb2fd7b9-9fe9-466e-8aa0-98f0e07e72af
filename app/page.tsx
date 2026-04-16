"use client";

import { motion } from "framer-motion";
const Image = "img" as any;
import { HeroBeams } from "@/components/blocks/HeroBeams";
import { FeaturesCards3D } from "@/components/blocks/FeaturesCards3D";
import { StatsCounter } from "@/components/blocks/StatsCounter";
import { StickyScroll as StickyScrollReveal } from "@/components/ui/effects/StickyScrollReveal";
import { TestimonialsAnimated } from "@/components/blocks/TestimonialsAnimated";
import { CTAGlass } from "@/components/blocks/CTAGlass";
import { NewsletterSignup } from "@/components/blocks/NewsletterSignup";

const sectionAnim = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
  viewport: { once: true, amount: 0.2 },
} as const;

export default function HomePage() {
  return (
    <div className="bg-background">
      <HeroBeams
        headline="Luxury electronics, curated for"
        highlightText="everyday excellence"
        subheadline="Discover premium devices and accessories with a conversion-first shopping experience—clear specs, trusted support, and fast fulfillment."
        primaryCta={{ label: "Explore Collection", href: "/services" }}
        secondaryCta={{ label: "View Portfolio", href: "/portfolio" }}
      />

      {/* Required image presence on page */}
      <motion.section {...sectionAnim} className="relative">
        <div className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                A modern storefront built for trust and clarity
              </h2>
              <p className="mt-4 text-muted-foreground">
                Gada Electronics focuses on premium presentation: clean product storytelling, transparent policies, and
                a frictionless path from browse to buy.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full border border-border bg-card px-4 py-2 text-sm">
                  Premium curation
                </span>
                <span className="rounded-full border border-border bg-card px-4 py-2 text-sm">
                  Clear comparisons
                </span>
                <span className="rounded-full border border-border bg-card px-4 py-2 text-sm">
                  Concierge support
                </span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/10 via-sky-400/10 to-emerald-400/10" />
              <Image
                src="/images/product-1.png"
                alt="Featured product"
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
        <FeaturesCards3D
          badge="Why Gada"
          headline="Premium experience, end-to-end"
          subheadline="Everything you need to confidently choose, purchase, and enjoy your next device."
          features={[
            {
              icon: "Shield",
              title: "Warranty-first support",
              description: "Clear coverage, fast resolutions, and a concierge-style support flow.",
            },
            {
              icon: "Truck",
              title: "Fast, trackable delivery",
              description: "Reliable shipping with proactive updates and transparent timelines.",
            },
            {
              icon: "Sparkles",
              title: "Luxurious presentation",
              description: "Modern visuals and clean hierarchy that elevate every product page.",
            },
            {
              icon: "BadgeCheck",
              title: "Verified quality",
              description: "Curated selection with trust signals that reduce purchase hesitation.",
            },
            {
              icon: "SlidersHorizontal",
              title: "Comparison-ready specs",
              description: "Structured details that make decision-making effortless.",
            },
            {
              icon: "Lock",
              title: "Secure checkout mindset",
              description: "Conversion-first UX patterns designed to build confidence.",
            },
          ]}
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <StatsCounter
          stats={[
            { value: "24/7", label: "Support mindset" },
            { value: "2–3", label: "Day delivery target" },
            { value: "100%", label: "Curated catalog" },
            { value: "0", label: "Clutter design" },
          ]}
          bgColor="bg-indigo-600 text-white"
        />
      </motion.div>

      <motion.section {...sectionAnim} className="py-20 md:py-28">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">How it works</h2>
            <p className="mt-3 text-muted-foreground">
              A simple, premium flow—from discovery to delivery.
            </p>
          </div>

          <div className="mt-10">
            <StickyScrollReveal
              content={[
                {
                  title: "Discover",
                  description:
                    "Browse curated categories with clear product storytelling and premium visuals.",
                  content: (
                    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-border bg-card">
                      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/10" />
                      <Image
                        src="/images/hero.png"
                        alt="Discovery experience"
                        width={1200}
                        height={900}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <p className="text-sm opacity-90">Curated collections</p>
                        <p className="text-lg font-semibold">Find your next essential</p>
                      </div>
                    </div>
                  ),
                },
                {
                  title: "Compare",
                  description:
                    "Make confident decisions with structured specs, trust signals, and transparent policies.",
                  content: (
                    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-border bg-card">
                      <Image
                        src="/images/product-2.png"
                        alt="Comparison view"
                        width={1200}
                        height={900}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ),
                },
                {
                  title: "Checkout",
                  description:
                    "Conversion-first UX designed to reduce friction and increase confidence at every step.",
                  content: (
                    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-border bg-card">
                      <Image
                        src="/images/product-3.png"
                        alt="Checkout focused experience"
                        width={1200}
                        height={900}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </motion.section>

      <motion.div {...sectionAnim}>
        <TestimonialsAnimated
          headline="Trusted by modern buyers"
          subheadline="Premium products deserve premium reassurance."
          testimonials={[
            {
              quote:
                "The product details were crystal clear, and the experience felt genuinely premium from start to finish.",
              name: "Amina K.",
              designation: "Customer",
              src: "/images/product-3.png",
            },
            {
              quote:
                "Fast delivery, great packaging, and support that actually responds. This is how electronics shopping should feel.",
              name: "Youssef R.",
              designation: "Customer",
              src: "/images/product-3.png",
            },
            {
              quote:
                "Clean design, easy comparisons, and no confusion—made my decision in minutes.",
              name: "Sara M.",
              designation: "Customer",
              src: "/images/product-2.png",
            },
          ]}
          autoplay
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <CTAGlass
          headline="Ready to upgrade your everyday?"
          description="Explore curated electronics with a luxurious, modern browsing experience."
          ctaLabel="Browse Services"
          ctaHref="/services"
          secondaryCtaLabel="Contact Us"
          secondaryCtaHref="/contact"
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <NewsletterSignup
          headline="Get product drops & premium deals"
          subheadline="Monthly updates—no noise, just curated recommendations."
          buttonLabel="Join Newsletter"
        />
      </motion.div>
    </div>
  );
}
