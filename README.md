# CargoFlow AI

A production-quality logistics SaaS demo — a premium operations dashboard for
a modern cargo and courier company. Built with Next.js (App Router), Tailwind
CSS, and Framer Motion, running on local mock data only.

## Pages

- `/login` — split-screen sign-in with a live animated route visual
- `/dashboard` — KPIs, shipment volume, fleet composition, top routes, AI insights, live activity
- `/executive` — executive overview: today's orders, pending pickup, in transit, delivered today, revenue, avg. delivery time, revenue trend, shipment status breakdown, recent orders, driver activity, notifications
- `/conversations` — AI customer intake inbox in a WhatsApp Business–style interface, with a scripted, animated order-intake conversation (typing indicators, one question at a time)
- `/dispatch` — dispatcher management screen: every Pending Pickup shipment as a card with driver, vehicle, and pickup-time selectors; assigning a driver plays an animated confirmation and flips the shipment to In Transit everywhere in the app
- `/orders` — searchable, filterable order table
- `/drivers` — driver roster with status, ratings, and current routes (links to the driver app preview)
- `/customers` — account list with tiering and lifetime value
- `/tracking` — internal live single-shipment tracking view with a route timeline
- `/settings` — profile, notification preferences, and team management
- `/track` — public shipment tracking page (no sign-in) — a customer enters a tracking number and sees current location, status, driver, ETA, an animated progress stepper, a stylized route map, and full tracking history; try CFA-10482, CFA-10480, CFA-10473, or CFA-10478
- `/driver` — a driver-facing mobile app preview, shown in a phone-frame mockup: today's stats, the current delivery with pickup/drop-off details, and an upcoming-deliveries queue; opens into the full delivery screen
- `/driver/delivery` — the full delivery execution screen: Start Trip → Pickup Complete → In Transit → Collect Signature → Upload Delivery Photo → Delivered (or Failed Delivery with a reason)

## Live-feeling simulation

`lib/AppDataContext.jsx` wraps the entire app (not just the admin dashboard),
so state is shared across the admin console, the driver app, and the public
tracking page. Sources that write into it:

- the scripted AI chat on `/conversations` — creates a new order (Pending
  Pickup), bumps Today's Orders/Pending Pickup/Active Shipments/Revenue,
  and posts a notification + toast
- the dispatcher screen at `/dispatch` — assigning a driver flips a shipment
  from Pending Pickup to In Transit everywhere at once
- the driver delivery screen at `/driver/delivery` — marking a shipment
  **Delivered** or **Failed Delivery** updates its status on the Dashboard,
  Executive Dashboard, and Orders page, appends a live event to the
  timeline shown on the internal Tracking page and the public Track page,
  adjusts the Delivered/In Transit counters, and pops a toast — all
  instantly, no page refresh

All of this is local React state — nothing is persisted or sent over the
network, and it resets on page reload.

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). The app redirects to
`/login` — any email/password signs you in.

To build for production:

```bash
npm run build
npm run start
```

## Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Framer Motion
- Recharts (charts)
- lucide-react (icons)

## Notes

- All data in `lib/mockData.js` is local and static — no API calls are made.
- Automation workflows (n8n, AI agents) are intentionally not wired up yet —
  this build is the interface layer only, as scoped.
