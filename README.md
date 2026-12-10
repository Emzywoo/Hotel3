# TopView Hotel Asaba website proposal

An independent GLN Enterprise website proposal for TopView Hotel Asaba. It gives overnight guests and event organisers separate paths.

## Run locally

Requires Node.js 22 or later.

```sh
npm ci
npm run dev
```

Run `npm run lint`, `npm run build` and `npm run typecheck` for production checks. Vercel can use the Next.js preset. The proposal uses noindex metadata.

## Property research and imagery

The [Google Maps listing](https://www.google.com/maps?cid=4910452496867022150) supplies the public hotel phone, **+234 814 670 6892**, and the property pin at **1 Obilink Avenue, off Okpanam–Asaba Road, GRA Phase I, Asaba**. The [Hotels.ng listing](https://hotels.ng/hotel/1397795-topview-hotel-asaba) advertises an event hall and lists Deluxe, Royal Deluxe, Royal Alcove and Executive Bliss in its room selector. Sample rates use the public directory figures as an illustration. Current prices, policies, availability, room capacities and event options require confirmation from the hotel.

Google Maps and Hotels.ng contain property photographs. This proposal links to those sources and uses original generated concept images throughout. Obtain the necessary approval and rights before adding actual property photographs to the site.

## Enquiries and booking

The event enquiry captures the date, event type, attendee estimate, layout preference and optional room count. The result is a copyable draft in the current tab. The room enquiry also prepares a local draft.

The booking demo calculates a sample total from the room, number of nights and number of rooms. A guest can try card or bank transfer checkout and download a sample receipt. Form entries stay in the current tab, and no real reservation or payment is made.

The optional hosted Paystack test flow uses a `PAYSTACK_TEST_SECRET_KEY` and only accepts test keys. Use `BOOKING_DEMO_ORIGIN` for a custom domain or local server. Vercel can use its generated deployment URL by default. The server validates the origin and selection, calculates the amount in kobo and verifies the test transaction before showing a receipt. It sends a sample email instead of the guest's form details.

A live release requires approved room and venue inventory, rates, booking storage, an authorised merchant account, verified payment webhooks, and confirmation of service and refund policies.
