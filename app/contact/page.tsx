import type { Metadata } from "next";
import { Enquiry } from "@/components/enquiry";
import { Location } from "@/components/location";
import { PageIntro } from "@/components/page-intro";
import { findRoom } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "Directions and contact",
  description: "Find TopView Hotel Asaba on Google Maps, call the public hotel number or prepare a stay enquiry.",
};

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const selection = findRoom((await searchParams).room)?.id ?? "";
  return (
    <>
      <PageIntro label="Directions and contact" title="Come find" emphasis="TopView." description="Find the hotel, call reception or prepare a message with your preferred stay dates." />
      <Location />
      <Enquiry key={selection} initialRoom={selection} />
    </>
  );
}
