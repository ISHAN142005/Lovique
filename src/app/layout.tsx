import type { Metadata, Viewport } from "next";
import {
  Allura,
  Cormorant_Garamond,
  DM_Sans,
  Playfair_Display,
} from "next/font/google";
import { BRAND_CONFIG } from "@/config/brand";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-allura",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFF9F4",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BRAND_CONFIG.domain),
  title: {
    default: `${BRAND_CONFIG.name} — ${BRAND_CONFIG.tagline}`,
    template: `%s | ${BRAND_CONFIG.name}`,
  },
  description: BRAND_CONFIG.description,
  applicationName: BRAND_CONFIG.name,
  keywords: [
    "personalized digital gift",
    "virtual flower bouquet",
    "digital love letter",
    "online gift experience",
    "interactive keepsake",
    "LOVIQUE",
  ],
  openGraph: {
    title: BRAND_CONFIG.social.ogTitle,
    description: BRAND_CONFIG.social.ogDescription,
    siteName: BRAND_CONFIG.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND_CONFIG.social.ogTitle,
    description: BRAND_CONFIG.social.ogDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${dmSans.variable} ${allura.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFF9F4] text-[#49343E]">
        {children}
      </body>
    </html>
  );
}
