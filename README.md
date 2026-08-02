# CargoFlow AI

A production-quality logistics SaaS demo — a premium operations dashboard for
a modern cargo and courier company. Built with Next.js (App Router), Tailwind
CSS, and Framer Motion, running on local mock data only.

## Pages

- `/login` — split-screen sign-in with a live animated route visual
- `/dashboard` — KPIs, shipment volume, fleet composition, top routes, AI insights, live activity
- `/orders` — searchable, filterable order table
- `/drivers` — driver roster with status, ratings, and current routes
- `/customers` — account list with tiering and lifetime value
- `/tracking` — live single-shipment tracking view with a route timeline
- `/settings` — profile, notification preferences, and team management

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
