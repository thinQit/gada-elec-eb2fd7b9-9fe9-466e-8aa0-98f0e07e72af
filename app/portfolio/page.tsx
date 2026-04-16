"use client";

import { motion } from "framer-motion";
const Image = "img" as any;
import { GalleryMasonry } from "@/components/blocks/GalleryMasonry";
import { TestimonialsAnimated } from "@/components/blocks/TestimonialsAnimated";
import { CTAGlass } from "@/components/blocks/CTAGlass";

const sectionAnim = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
  viewport: { once: true, amount: 0.2 },
} as const;

export default function PortfolioPage() {
  return (
    <div className="bg-background">
      <motion.section {...sectionAnim} className="relative">
        <div className="container mx-auto max-w-7xl px-4 py-14 md:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                Portfolio
              </h1>
              <p className="mt-4 text-muted-foreground">
                A visual look at our premium product presentation style—clean, modern, and conversion-focused.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/15 via-sky-400/10 to-emerald-400/10" />
              <Image
                src="/images/product-1.png"
                alt="Portfolio preview"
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
        <GalleryMasonry
          headline="Product storytelling gallery"
          subheadline="Luxurious visuals that keep the focus on the product."
          images={[
            { url: "/images/product-1.png", alt: "Product visual 1", caption: "Hero-grade imagery" },
            { url: "/images/product-2.png", alt: "Product visual 2", caption: "Clean composition" },
            { url: "/images/product-3.png", alt: "Product visual 3", caption: "Detail-forward shots" },
            { url: "/images/product-3.png", alt: "Product visual 4", caption: "Premium presentation" },
            { url: "/images/product-1.png", alt: "Product visual 5", caption: "Modern aesthetic" },
            { url: "/images/product-2.png", alt: "Product visual 6", caption: "Conversion-first layout" },
          ]}
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <TestimonialsAnimated
          headline="What people notice"
          subheadline="Design that builds confidence."
          testimonials={[
            {
              quote: "The visuals feel premium and the layout makes it easy to decide quickly.",
              name: "Nadia S.",
              designation: "Shopper",
              src: "/images/product-2.png",
            },
            {
              quote: "Everything is clean, modern, and reassuring—exactly what I want when buying electronics.",
              name: "Omar H.",
              designation: "Shopper",
              src: "/images/product-3.png",
            },
            {
              quote: "The product storytelling is top-tier. It feels like a luxury brand experience.",
              name: "Lina A.",
              designation: "Shopper",
              src: "/images/product-1.png",
            },
          ]}
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <CTAGlass
          headline="Want this premium experience for your next purchase?"
          description="Browse services or contact us for recommendations and bulk requests."
          ctaLabel="Explore Services"
          ctaHref="/services"
          secondaryCtaLabel="Contact"
          secondaryCtaHref="/contact"
        />
      </motion.div>
    </div>
  );
}
