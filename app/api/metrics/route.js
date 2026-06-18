import { NextResponse } from 'next/server'
import { getMetrics } from '@/lib/metrics'

// GET /api/metrics
// Returns the current dashboard numbers for the ops overview page.
export async function GET() {
  const metrics = getMetrics()
  return NextResponse.json(metrics)
}
