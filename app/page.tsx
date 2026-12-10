import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, CalendarDays, MapPin, Phone } from "lucide-react";
import { Gallery } from "@/components/gallery";
import { RoomCard } from "@/components/room-card";
import { ScrollEffects } from "@/components/scroll-effects";
import { arrivalPhoto, gallery, hotel, rooms, venuePhoto } from "@/lib/hotel";

const featuredRooms = rooms.filter((room) => room.id === "royal" || room.id === "bliss");

export default function Home() {
  return (
    <>
      <section className="topview-hero" aria-labelledby="hero-heading">
        <div className="hero-image">
          <Image src={arrivalPhoto.src} alt={arrivalPhoto.alt} fill preload quality={85} sizes="100vw" />
        </div>
        <div className="hero-shade" aria-hidden="true" />
        <div className="shell topview-hero-inner">
          <div className="hero-copy">
            <p className="kicker hero-kicker"><span aria-hidden="true" /> GRA Phase I · Asaba</p>
            <h1 id="hero-heading">Stay well.<br /><em>Meet here.</em></h1>
            <p>Rooms for your visit. An event space for the people you’re bringing together.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/rooms">Explore rooms <ArrowUpRight size={18} aria-hidden="true" /></Link>
              <Link className="button button-outline" href="/events">Plan an event <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="hero-bottom">
            <a href="#stays-and-events" className="hero-scroll"><ArrowDown size={17} aria-hidden="true" /> Explore TopView</a>
            <p>Architectural concept · Illustrative image</p>
          </div>
        </div>
      </section>

      <div className="info-band">
        <div className="shell info-band-inner">
          <a href={hotel.directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden="true" />{hotel.address}<ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={hotel.telephone}><Phone size={17} aria-hidden="true" />{hotel.phone}</a>
          <p>Independent website proposal</p>
        </div>
      </div>

      <ScrollEffects>
        <section className="primary-paths section" id="stays-and-events" aria-labelledby="paths-heading">
          <div className="shell">
            <div className="section-top" data-reveal>
              <div>
                <p className="kicker" data-stagger>Stays and events</p>
                <h2 id="paths-heading" data-stagger>Make it <em>TopView.</em></h2>
              </div>
              <p className="section-note" data-stagger>Choose a room for your visit or plan a setting for your group.</p>
            </div>
            <div className="path-grid">
              <Link href="/rooms" className="path-card">
                <span className="path-image"><Image src={rooms[1].image} alt={rooms[1].alt} fill sizes="(max-width: 700px) 92vw, 45vw" /></span>
                <span className="path-content"><span><span className="kicker">Stay</span><strong>Rooms and suites</strong></span><ArrowUpRight size={23} aria-hidden="true" /></span>
              </Link>
              <Link href="/events" className="path-card">
                <span className="path-image"><Image src={venuePhoto.src} alt={venuePhoto.alt} fill sizes="(max-width: 700px) 92vw, 45vw" /></span>
                <span className="path-content"><span><span className="kicker">Gather</span><strong>Meetings and events</strong></span><ArrowUpRight size={23} aria-hidden="true" /></span>
              </Link>
            </div>
            <p className="image-disclosure">Illustrative concept photography</p>
          </div>
        </section>

        <section className="home-rooms section" id="rooms" aria-labelledby="rooms-heading">
          <div className="shell">
            <div className="section-top" data-reveal>
              <div>
                <p className="kicker" data-stagger>Featured rooms</p>
                <h2 id="rooms-heading" data-stagger>Space to <em>switch off.</em></h2>
              </div>
              <Link href="/rooms" className="text-link" data-stagger>See all rooms <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
            <div className="room-grid">{featuredRooms.map((room) => <RoomCard key={room.id} room={room} />)}</div>
          </div>
        </section>

        <section className="home-events section" aria-labelledby="featured-event-heading">
          <div className="shell home-event-grid">
            <figure className="feature-figure">
              <div className="feature-photo"><div data-parallax><Image src={venuePhoto.src} alt={venuePhoto.alt} fill sizes="(max-width: 760px) 90vw, 50vw" /></div></div>
              <figcaption>Illustrative event hall concept</figcaption>
            </figure>
            <div data-reveal>
              <p className="kicker" data-stagger><CalendarDays size={16} aria-hidden="true" /> Events at TopView</p>
              <h2 id="featured-event-heading" data-stagger>Plan the day.<br /><em>Stay the night.</em></h2>
              <p className="home-events-text" data-stagger>Put your event date, preferred layout and group room needs into one enquiry.</p>
              <Link href="/events#event-enquiry" className="button button-primary" data-stagger>Prepare an event enquiry <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <Gallery items={[arrivalPhoto, venuePhoto, gallery[2], gallery[5]]} />
      </ScrollEffects>
    </>
  );
}
