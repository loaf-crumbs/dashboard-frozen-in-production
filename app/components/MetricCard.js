// A single stat tile on the overview grid.
export default function MetricCard({ label, value }) {
  return (
    <div className="card">
      <div className="card-label">{label}</div>
      <div className="card-value">{value}</div>
    </div>
  )
}
