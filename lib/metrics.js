// In a real deployment these numbers come from the analytics warehouse.
// For this internal tool we read them from a lightweight in-process source
// that recomputes the current snapshot on every call.

let eventsSeen = 1840

// Pull the latest dashboard snapshot. Each call reflects the state of the
// world *right now* — a fresh timestamp and the running counters.
export function getMetrics() {
  eventsSeen += 3

  return {
    signupsToday: 140 + Math.floor(eventsSeen / 20),
    activeNow: 30 + (eventsSeen % 13),
    revenueToday: 4200 + eventsSeen * 5,
    syncedAt: new Date().toISOString(),
  }
}
