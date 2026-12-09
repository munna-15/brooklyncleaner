import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig as s } from "@/config/siteConfig";
import { Header, Footer, MobileBar, WhatsAppButton } from "@/components/Chrome";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: `${s.businessName} | Brooklyn & NYC`, template: `%s | ${s.businessName}` },
  description: s.tagline,
  openGraph: { title: s.businessName, description: s.tagline, type: "website", locale: "en_US" },
};

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(" ");

export default function RootLayout({ children }: { children: ReactNode }) {
  const t = s.theme;
  const vars = { "--brand": t.brand, "--brand-dark": t.brandDark, "--accent": t.accent, "--ink": t.ink, "--soft": t.soft, "--paper": t.paper, "--brand-rgb": rgb(t.brand), "--brand-dark-rgb": rgb(t.brandDark), "--accent-rgb": rgb(t.accent), "--ink-rgb": rgb(t.ink), "--soft-rgb": rgb(t.soft), "--paper-rgb": rgb(t.paper) } as CSSProperties;
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} style={vars}>
      <body className="font-sans antialiased"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "HouseCleaningService", name: s.businessName, telephone: s.phone, email: s.email, address: s.address, areaServed: s.serviceAreas }) }} /><Header />{children}<Footer /><WhatsAppButton /><MobileBar /></body>
    </html>
  );
}
