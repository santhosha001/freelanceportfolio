import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Ambient3DStage } from "@/components/Ambient3DStage";
import { TimelineScrubber } from "@/components/TimelineScrubber";
import { LiquidLensFilter } from "@/components/LiquidLensFilter";
import { PageTransition } from "@/components/PageTransition";
import { SITE_CONFIG } from "@/config/site";

const montserrat = localFont({
  src: [
    { path: "./fonts/montserrat/Montserrat-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/montserrat/Montserrat-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
});

const dmSans = localFont({
  src: [
    { path: "./fonts/dm-sans/DMSans-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/dm-sans/DMSans-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/dm-sans/DMSans-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  alternates: { canonical: "./" },
  title: {
    default: `${SITE_CONFIG.brandName} | Freelance Video Editor & Poster Designer`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "Freelance Video Editor & Poster Designer with 2+ years of experience, 10M+ views generated, and 500+ videos crafted. Turning raw footage into stories that connect.",
  icons: {
    icon: { url: "/images/favicon-round.png", type: "image/png" },
    shortcut: "/images/favicon-round.png",
    apple: "/images/logo-beige.jpg",
  },
  openGraph: {
    title: `${SITE_CONFIG.brandName} | Freelance Video Editor & Poster Designer`,
    description:
      "Freelance Video Editor & Poster Designer with 2+ years of experience, 10M+ views generated, and 500+ videos crafted.",
    images: [
      {
        url: SITE_CONFIG.heroMedia.imageUrl,
        width: 1024,
        height: 576,
        alt: SITE_CONFIG.heroMedia.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} | Freelance Video Editor & Poster Designer`,
    images: [SITE_CONFIG.heroMedia.imageUrl],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.creatorName,
  jobTitle: SITE_CONFIG.role,
  url: SITE_CONFIG.siteUrl,
  image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.logoUrl}`,
  sameAs: [SITE_CONFIG.socials.instagram.split("?")[0]],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-ink relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[#111111] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#E8DCC8]"
        >
          Skip to content
        </a>
        <MotionConfig reducedMotion="user">
          <LiquidLensFilter />
          <Ambient3DStage />
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <TimelineScrubber />
          <FloatingWhatsApp />
        </MotionConfig>
      </body>
    </html>
  );
}
