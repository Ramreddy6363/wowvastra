import type { Metadata } from "next";
import { Josefin_Sans, Mrs_Saint_Delafield } from "next/font/google";
import { ViewTransition } from "react";
import "./globals.css";
import { motion } from "@/lib/motion-config";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const script = Mrs_Saint_Delafield({ variable: "--font-script", subsets: ["latin"], weight: "400", display: "swap" });
const josefin = Josefin_Sans({ variable: "--font-josefin", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wowvastra.com"),
  title: { default: "Wow Vastra — The Complete Look", template: "%s | Wow Vastra" },
  description: "Couture, bridal, menswear, kidswear and ready-to-wear from Wow Vastra, founded by Smrutha Santhosh.",
  openGraph: { siteName: "Wow Vastra", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${josefin.variable} ${script.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-surface font-sans text-ink">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-sp-16 focus:top-sp-16 focus:z-[100] focus:bg-surface-inverse focus:px-sp-16 focus:py-sp-10 focus:text-on-dark">Skip to content</a>
        <Header />
        <main id="main" className="flex-1">{motion.routeTransitions ? <ViewTransition>{children}</ViewTransition> : children}</main>
        <Footer />
      </body>
    </html>
  );
}
