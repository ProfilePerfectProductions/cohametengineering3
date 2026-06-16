import type { Metadata } from "next";
import { Montserrat, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@/components/layout/Analytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessJsonLd } from "@/lib/jsonld";
import { siteConfig } from "@/lib/siteConfig";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Cohamet Engineering | Precision Machining Since 1972",
    template: "%s | Cohamet Engineering",
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: siteConfig.name,
    title: "Cohamet Engineering | Precision Machining Since 1972",
    description: siteConfig.description,
    images: ["/images/og-default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cohamet Engineering | Precision Machining Since 1972",
    description: siteConfig.description,
    images: ["/images/og-default.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${montserrat.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={localBusinessJsonLd()} />
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
