import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { RoomCollection } from "@/components/room-collection";

export const metadata: Metadata = {
  title: "Rooms and suites",
  description: "Compare TopView Hotel Asaba’s illustrated room concepts by guest count and sample nightly rate.",
};

export default function RoomsPage() {
  return (
    <>
      <PageIntro label="Rooms and suites" title="Find your" emphasis="room." description="Compare four room names from the public directory. Photography, sample rates and occupancy illustrate the booking demo." />
      <section className="shell section interior-section" aria-label="Room collection">
        <RoomCollection />
      </section>
    </>
  );
}
