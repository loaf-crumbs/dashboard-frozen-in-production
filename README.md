# dashboard-frozen-in-production

A Loaf crumb. Clone it, run it, find what's broken.

## Setup

This one only misbehaves in a production build — the dev server hides it. Reproduce it the way real users hit it:

```bash
npm install
npm run build
npm start
```

Opens at `http://localhost:3000`.

(Run `npm run dev` too, if you like — you'll see it working perfectly, which is part of the puzzle.)

## Files

```
app/page.js                 — the dashboard (client component; polls the API every 2s)
app/api/metrics/route.js    — the GET endpoint the dashboard reads
app/components/MetricCard.js — a single stat tile
lib/metrics.js              — the data source (recomputes a fresh snapshot per call — read it)
```
