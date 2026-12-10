import type { Metadata } from "next";
import { ArrowUpRight, CalendarDays, LayoutGrid, Users } from "lucide-react";
import { EventEnquiry } from "@/components/event-enquiry";
import { PageIntro } from "@/components/page-intro";
import { hotel, venuePhoto } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "Meetings and events",
  description: "Explore the TopView event hall proposal and prepare a venue enquiry with dates, attendance and optional guest rooms.",
};

export default function EventsPage() {
  return (
    <>
      <PageIntro label="Meetings and events" title="Bring people" emphasis="together." description="Explore an illustrative event setup and build an enquiry for a meeting, training session or celebration in Asaba." photo={venuePhoto} />
      <section className="shell section interior-section" aria-labelledby="venue-heading">
        <div className="section-top">
          <div>
            <p className="kicker">The venue</p>
            <h2 id="venue-heading">Set the <em>room.</em></h2>
          </div>
          <p className="section-note">TopView’s public hotel listing advertises an event hall. Confirm room layouts, capacities and packages with reception.</p>
        </div>
        <div className="event-notes">
          <article><CalendarDays aria-hidden="true" /><h3>Pick a date</h3><p>Share the preferred day and the kind of event you’re planning.</p></article>
          <article><LayoutGrid aria-hidden="true" /><h3>Ask about a layout</h3><p>Request theatre, classroom or banquet seating for your group.</p></article>
          <article><Users aria-hidden="true" /><h3>Keep the group together</h3><p>Include an estimate of any overnight rooms you’d like in the same request.</p></article>
        </div>
        <div className="event-page-actions">
          <a href="#event-enquiry" className="button button-primary">Plan an event <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a href={hotel.directory} target="_blank" rel="noreferrer" className="text-link">View property listing <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </section>
      <EventEnquiry />
    </>
  );
}
