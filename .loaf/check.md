# Reproduction requires a production build, not the dev server.
# Run: npm install && npm run build && npm start  (default port 3000)

- `npm run build` succeeds with no errors
- In the build output, the `/api/metrics` route is listed as Dynamic (ƒ / "server-rendered on demand"), not Static (○)
- GET /api/metrics returns 200 with JSON containing signupsToday, activeNow, revenueToday, syncedAt
- Two GET /api/metrics requests made ~2s apart against `npm start` return DIFFERENT bodies — specifically `syncedAt` differs between the two responses
- The fix is confined to app/api/metrics/route.js (e.g. `export const dynamic = 'force-dynamic'`, `export const revalidate = 0`, or reading a dynamic API); lib/metrics.js and the client page are unchanged
- Loading http://localhost:3000 and waiting/clicking Refresh shows the sync time advancing
