import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Gallery } from "@/components/gallery";
import { PageIntro } from "@/components/page-intro";
import { gallery, hotel } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "Image gallery",
  description: "Browse the illustrative hotel arrival, room and event concepts for TopView Hotel Asaba.",
};

export default function GalleryPage() {
  return (
    <>
      <PageIntro label="Image gallery" title="TopView" emphasis="in pictures." description="Browse the illustrative arrival, guestroom and event concepts. Select an image to open the full-size gallery." />
      <Gallery items={gallery} filterable />
      <div className="shell gallery-source">
        <a href={hotel.listing} target="_blank" rel="noreferrer" className="text-link">See property photos on Google Maps <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
    </>
  );
}
