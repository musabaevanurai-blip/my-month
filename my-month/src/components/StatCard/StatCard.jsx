function StatCard({ icon, label, value }) {
  return (
    <article className="stat-card">
      <span className="stat-icon" aria-hidden="true">{icon}</span>
      <strong className="stat-value">{value}</strong>
      <span className="stat-label">{label}</span>
    </article>
  )
}

export default StatCard
