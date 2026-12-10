export const hotel = {
  name: "TopView Hotel Asaba",
  address: "1 Obilink Avenue, off Okpanam–Asaba Road",
  city: "GRA Phase I, Asaba, Delta State, Nigeria",
  phone: "+234 814 670 6892",
  telephone: "tel:+2348146706892",
  directions: "https://www.google.com/maps/dir/?api=1&destination=TopView%20Hotel%20Asaba&destination_place_id=ChIJLx8PHSrzQxARRlUweoduJUQ",
  listing: "https://www.google.com/maps?cid=4910452496867022150",
  directory: "https://hotels.ng/hotel/1397795-topview-hotel-asaba",
  mapEmbed: "https://www.google.com/maps?q=TopView%20Hotel%20Asaba%2C%20Delta%20State%2C%20Nigeria&output=embed",
} as const;

export const navigation = [
  { label: "Rooms", href: "/rooms" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const rooms = [
  {
    id: "deluxe",
    name: "Deluxe",
    image: "/images/city.webp",
    alt: "Illustrative Deluxe room with a walnut headboard and cream bed linen",
    description: "A quiet room concept with warm timber, clean lines and an easy place to unwind.",
    detail: "The Deluxe room concept pairs light bedding with dark walnut and subtle brass. The layout puts a comfortable seat by the window and keeps the central area open.",
    features: ["Window-side seat", "Walnut headboard", "Soft reading light"],
    guests: 2,
    demoNightlyKobo: 5_950_000,
  },
  {
    id: "royal",
    name: "Royal Deluxe",
    image: "/images/executive.webp",
    alt: "Illustrative Royal Deluxe room with a writing desk and warm lighting",
    description: "A welcoming room concept with a separate place to sit down and work.",
    detail: "The Royal Deluxe concept has a dedicated writing desk, warm task lighting and a darker upholstered headboard. It gives business travellers a place to prepare for the next day.",
    features: ["Writing desk", "Task lamp", "Upholstered headboard"],
    guests: 2,
    demoNightlyKobo: 7_000_000,
  },
  {
    id: "alcove",
    name: "Royal Alcove",
    image: "/images/alcove.webp",
    alt: "Illustrative Royal Alcove room with a navy window seat and sand drapery",
    description: "A window alcove gives this concept a quieter corner for reading or relaxing.",
    detail: "A deep blue bench beside the window defines the Royal Alcove concept. Brass, walnut and pale drapery add warmth to the seating area.",
    features: ["Window alcove", "Upholstered bench", "Walnut details"],
    guests: 3,
    demoNightlyKobo: 8_000_000,
  },
  {
    id: "bliss",
    name: "Executive Bliss",
    image: "/images/suite.webp",
    alt: "Illustrative Executive Bliss room showing a navy chaise beside a bedroom",
    description: "An executive room concept with a generous sitting area and warm evening lighting.",
    detail: "Executive Bliss puts a lounge area alongside the bedroom. Layered light and a navy chaise give the concept a place to sit apart from the sleeping area.",
    features: ["Lounge seating", "Layered lighting", "Warm timber finishes"],
    guests: 4,
    demoNightlyKobo: 12_000_000,
  },
] as const;

export type Room = typeof rooms[number];
export type PhotoCategory = "Arrival" | "Rooms" | "Events";
export type GalleryPhoto = { src: string; alt: string; title: string; category: PhotoCategory };

export const arrivalPhoto = { src: "/images/arrival.webp", alt: "Illustrative business hotel entrance at dusk under a bronze canopy", title: "An arrival in Asaba", category: "Arrival" } as const;

export const venuePhoto = { src: "/images/events.webp", alt: "Illustrative event hall with round tables, navy seating and warm pendant lighting", title: "Event hall concept", category: "Events" } as const;

export const gallery: GalleryPhoto[] = [
  arrivalPhoto,
  venuePhoto,
  ...rooms.map((room) => ({ src: room.image, alt: room.alt, title: `${room.name} concept`, category: "Rooms" as const })),
];

export function findRoom(id: unknown) {
  return rooms.find((room) => room.id === id);
}

export const roomPath = (room: Room) => `/rooms/${room.id}`;
export const bookingPath = (room: Room) => `/book?room=${room.id}`;
