import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { arrivalPhoto, hotel } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "About TopView",
  description: "An independent website proposal for TopView Hotel on Obilink Avenue in Asaba.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro label="About TopView" title="Made for" emphasis="Asaba." description="An independent website proposal for TopView Hotel in Asaba’s GRA Phase I." photo={arrivalPhoto} />
      <section className="shell section interior-section room-detail-grid">
        <div>
          <p className="kicker">Stay and meet</p>
          <h2>One place.<br /><em>Two ways to visit.</em></h2>
        </div>
        <div className="about-copy">
          <p>TopView’s listing caters to business travellers and advertises an event hall. This proposal gives each guest a direct path, whether they’re planning an overnight stay or organising a group event.</p>
          <p>The concept photography and booking walkthrough show how the site could work. Call the hotel to confirm current information about the property.</p>
          <Link className="text-link" href="/contact">Find and contact TopView <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <a className="text-link" href={hotel.listing} target="_blank" rel="noreferrer">See property photos on Maps <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </section>
    </>
  );
}
