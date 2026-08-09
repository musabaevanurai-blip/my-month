function ProgressBar({ completed, target }) {
  const value = target ? Math.min(100, Math.round((completed / target) * 100)) : 0

  return (
    <section className="progress-card" aria-label="Общий прогресс">
      <div>
        <h2>Прогресс за месяц</h2>
        <p>{completed} из {target} действий по целям уже выполнено</p>
        <div className="progress-track" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${value}%` }} />
        </div>
      </div>
      <div className="progress-value" aria-label={`${value}%`}>{value}%</div>
    </section>
  )
}

export default ProgressBar
