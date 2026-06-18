'use client'

import { useEffect, useState } from 'react'
import MetricCard from '@/app/components/MetricCard'

const REFRESH_MS = 2000

export default function OverviewPage() {
  const [metrics, setMetrics] = useState(null)
  const [lastFetch, setLastFetch] = useState(null)
  const [error, setError] = useState(null)

  async function loadMetrics() {
    try {
      const res = await fetch('/api/metrics')
      if (!res.ok) throw new Error(`Request failed: ${res.status}`)
      const data = await res.json()
      setMetrics(data)
      setLastFetch(new Date())
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  // Keep the dashboard live: load on mount, then poll on an interval so the
  // on-call team always sees current numbers without manually refreshing.
  useEffect(() => {
    loadMetrics()
    const id = setInterval(loadMetrics, REFRESH_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="overview">
      <div className="overview-head">
        <h1>Overview</h1>
        <div className="sync">
          {metrics ? (
            <>
              <span className="dot" />
              synced {new Date(metrics.syncedAt).toLocaleTimeString()}
            </>
          ) : (
            'connecting…'
          )}
          <button onClick={loadMetrics}>Refresh</button>
        </div>
      </div>

      {error && <p className="error">Couldn’t reach the metrics service: {error}</p>}

      <div className="cards">
        <MetricCard
          label="Signups today"
          value={metrics ? metrics.signupsToday : '—'}
        />
        <MetricCard
          label="Active right now"
          value={metrics ? metrics.activeNow : '—'}
        />
        <MetricCard
          label="Revenue today"
          value={metrics ? `$${metrics.revenueToday.toLocaleString()}` : '—'}
        />
      </div>

      <p className="hint">
        This page polls <code>/api/metrics</code> every {REFRESH_MS / 1000}s. The
        client clock last pulled at{' '}
        {lastFetch ? lastFetch.toLocaleTimeString() : '—'}.
      </p>
    </section>
  )
}
