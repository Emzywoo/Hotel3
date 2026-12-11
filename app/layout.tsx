import type { Metadata } from "next";
import "@fontsource/barlow-condensed/latin-500.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource-variable/dm-sans";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";
import "./booking.css";

const siteUrl = "https://hotel3-rosy.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "TopView Hotel Asaba | Independent Website Proposal", template: "%s | TopView Hotel Asaba" },
  description: "Explore the independent website proposal for TopView Hotel Asaba. Find rooms, try a booking, or prepare an event enquiry.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "TopView Hotel Asaba",
    siteName: "TopView Hotel Asaba",
    description: "Explore room options and try the event enquiry builder in this independent website proposal.",
    type: "website",
    locale: "en_NG",
  },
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
