import type { Metadata } from "next";
import "./globals.css";
import { Roboto } from "next/font/google";
import { NavbarReveal } from "@/components/blocks/NavbarReveal";
import { FooterMultiColumn } from "@/components/blocks/FooterMultiColumn";

const robotoHeading = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-heading",
  display: "swap",
});

const robotoBody = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gada Electronics",
  description:
    "Luxurious, modern electronics storefront experience for product discovery and conversion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${robotoHeading.variable} ${robotoBody.variable}`}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {/* Navbar must be full width and fixed */}
        <div className="fixed top-0 left-0 right-0 w-full z-50">
          <NavbarReveal
            logo="Gada Electronics"
            navItems={[
              { label: "About", href: "/about" },
              { label: "Services", href: "/services" },
              { label: "Pricing", href: "/pricing" },
              { label: "Contact", href: "/contact" },
              { label: "Portfolio", href: "/portfolio" },
            ]}
            ctaLabel="Shop Products"
            ctaHref="/services"
          />
        </div>

        {/* Offset for fixed navbar */}
        <main className="pt-20">{children}</main>

        <FooterMultiColumn
          brand="Gada Electronics"
          description="Premium electronics, curated with a modern, luxurious shopping experience—built for clarity, trust, and conversion."
          columns={[
            {
              title: "Company",
              links: [
                { label: "About", href: "/about" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "Contact", href: "/contact" },
              ],
            },
            {
              title: "Offerings",
              links: [
                { label: "Services", href: "/services" },
                { label: "Pricing", href: "/pricing" },
              ],
            },
            {
              title: "Support",
              links: [
                { label: "Shipping & Returns", href: "/contact" },
                { label: "Warranty", href: "/contact" },
                { label: "FAQ", href: "/services" },
              ],
            },
          ]}
          copyright="© 2026 Gada Electronics. All rights reserved."
        />
      </body>
    </html>
  );
}
