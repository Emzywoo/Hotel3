import type { Metadata } from "next";
import "@fontsource/barlow-condensed/latin-500.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource-variable/dm-sans";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";
import "./booking.css";

const host = process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: "TopView Hotel Asaba | Independent Website Proposal", template: "%s | TopView Hotel Asaba" },
  description: "Explore the independent website proposal for TopView Hotel Asaba. Find rooms, try a booking, or prepare an event enquiry.",
  robots: { index: false, follow: false },
  openGraph: { siteName: "TopView Hotel Asaba", description: "Independent website proposal", type: "website", locale: "en_NG" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
