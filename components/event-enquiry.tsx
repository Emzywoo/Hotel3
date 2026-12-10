"use client";

import { type FormEvent, useState } from "react";
import { ArrowUpRight, Check, Copy, Grid2X2, LayoutPanelTop, Phone, Rows3 } from "lucide-react";
import { formatStayDate, hotelDate } from "@/lib/booking-demo";
import { hotel } from "@/lib/hotel";

const layouts = [
  { id: "theatre", name: "Theatre", description: "Rows facing the presenter", icon: Rows3 },
  { id: "classroom", name: "Classroom", description: "Tables for a working session", icon: LayoutPanelTop },
  { id: "banquet", name: "Banquet", description: "Round-table seating", icon: Grid2X2 },
] as const;

const eventTypes = ["Conference", "Training or workshop", "Corporate dinner", "Private celebration", "Other"];

export function EventEnquiry() {
  const [layoutId, setLayoutId] = useState<(typeof layouts)[number]["id"]>("theatre");
  const [eventType, setEventType] = useState(eventTypes[0]);
  const [date, setDate] = useState("");
  const [attendance, setAttendance] = useState("");
  const [guestRooms, setGuestRooms] = useState(false);
  const [roomCount, setRoomCount] = useState("");
  const [notes, setNotes] = useState("");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  function clearDraft() {
    setDraft("");
    setError("");
    setCopyStatus("");
  }

  function makeDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const attendees = Number(attendance);
    const groupRooms = Number(roomCount);
    const dateLabel = formatStayDate(date);
    if (date < hotelDate() || dateLabel === "Choose a date") {
      setError("Choose an event date from today onwards.");
      return;
    }
    if (!Number.isSafeInteger(attendees) || attendees < 1 || (guestRooms && (!Number.isSafeInteger(groupRooms) || groupRooms < 1))) {
      setError("Enter a valid attendee count and room count.");
      return;
    }

    const layout = layouts.find((choice) => choice.id === layoutId)?.name;
    const request = [
      "Hello TopView Hotel Asaba, could you confirm venue availability and send a quote for the following event?",
      `Event: ${eventType}`,
      `Preferred date: ${dateLabel}`,
      `Estimated attendees: ${attendees}`,
      `Requested layout: ${layout}`,
      ...(guestRooms ? [`Guest rooms requested: ${groupRooms}`] : []),
      ...(notes.trim() ? [`Other details: ${notes.trim()}`] : []),
      "Please confirm the available setup and capacity. Thank you.",
    ];
    setError("");
    setCopyStatus("");
    setDraft(request.join("\n"));
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Select the request text to copy it.");
    }
  }

  return (
    <section id="event-enquiry" className="event-enquiry section" aria-labelledby="event-enquiry-title">
      <div className="shell event-form-grid">
        <div className="event-enquiry-copy">
          <p className="kicker">Venue enquiries</p>
          <h2 id="event-enquiry-title">Plan your <em>event.</em></h2>
          <p>Tell reception what you’re planning, how many people are coming and whether you need rooms for your group. TopView can confirm availability, layouts and prices.</p>
          <a className="contact-phone" href={hotel.telephone}><Phone size={17} aria-hidden="true" />{hotel.phone}</a>
        </div>

        <div className="enquiry-panel event-panel">
          <h3>Request a quote</h3>
          <p className="form-intro">Prepare a message you can copy. Your details stay in this browser.</p>
          <form onSubmit={makeDraft} onChange={clearDraft}>
            <label>Event type
              <select value={eventType} onChange={(event) => setEventType(event.target.value)}>
                {eventTypes.map((type) => <option key={type}>{type}</option>)}
              </select>
            </label>
            <div className="dates">
              <label>Preferred date<input type="date" required value={date} onChange={(event) => setDate(event.target.value)} /></label>
              <label>Estimated attendees<input type="number" step="1" min="1" required value={attendance} placeholder="e.g. 40" onChange={(event) => setAttendance(event.target.value)} /></label>
            </div>
            <fieldset className="event-layouts">
              <legend>Preferred layout</legend>
              <div className="event-layout-grid">
                {layouts.map(({ id, name, description, icon: Icon }) => (
                  <label className="event-layout" key={id}>
                    <input type="radio" name="event-layout" value={id} checked={layoutId === id} onChange={() => setLayoutId(id)} />
                    <Icon size={22} strokeWidth={1.45} aria-hidden="true" />
                    <span>{name}</span>
                    <small>{description}</small>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="event-checkbox"><input type="checkbox" checked={guestRooms} onChange={(event) => setGuestRooms(event.target.checked)} /> Add guest rooms for the group</label>
            {guestRooms && <label>Estimated guest rooms<input type="number" step="1" min="1" required value={roomCount} onChange={(event) => setRoomCount(event.target.value)} /></label>}
            <label><span>Other details <span className="optional">(optional)</span></span>
              <textarea value={notes} maxLength={400} rows={3} placeholder="Preferred time, equipment or meal requirements" onChange={(event) => setNotes(event.target.value)} />
            </label>
            <div className="form-actions">
              <button type="button" className="text-link" onClick={() => { clearDraft(); setDate(hotelDate(14)); setAttendance("40"); setEventType("Conference"); setLayoutId("theatre"); }}>Use sample event</button>
              <button type="submit" className="button button-primary">Prepare quote request <ArrowUpRight size={17} aria-hidden="true" /></button>
            </div>
            {error && <p className="error" role="alert">{error}</p>}
          </form>
          {draft && <div className="draft">
            <p className="kicker" role="status">Event enquiry draft ready</p>
            <p className="event-draft-copy">{draft}</p>
            <button type="button" className="text-link" onClick={copy}>{copyStatus === "Copied" ? <Check size={17} /> : <Copy size={17} />} Copy quote request</button>
            <span className="copy-status" role="status">{copyStatus}</span>
          </div>}
        </div>
      </div>
    </section>
  );
}
