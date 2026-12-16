import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ViewTransition } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SmoothScroll } from "@/components/motion";
import { Overlays } from "@/components/overlays";
import { JsonLd } from "@/components/ui";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = localFont({ src: "./fonts/archivo-latin-wdth-normal.woff2", weight: "100 900", declarations: [{ prop: "font-stretch", value: "62% 125%" }], display: "swap", variable: "--font-archivo" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "STIGIX | Custom Sports Apparel and Teamwear", template: "%s | STIGIX" },
  description: "Custom sports apparel for cricket, soccer, baseball, basketball, field hockey and track. Pre-designed team kits and bespoke requests, cut and sewn or sublimated.",
  openGraph: { siteName: "STIGIX", type: "website", locale: "en_CA", images: [{ url: "/assets/brand/share.jpg", width: 1200, height: 630, alt: "STIGIX custom sports apparel" }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <ViewTransition default="page"><main id="main">{children}</main></ViewTransition>
        <Footer />
        <Overlays />
        <SmoothScroll />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/assets/brand/stigix-logo.svg`, email: site.email, telephone: "+1-905-204-6114" }} />
      </body>
    </html>
  );
}
