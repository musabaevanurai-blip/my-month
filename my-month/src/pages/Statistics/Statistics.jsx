import ProgressBar from '../../components/ProgressBar/ProgressBar'
import StatCard from '../../components/StatCard/StatCard'

const monthKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
const formatMonth = (date) => {
  const value = date.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })
  return value.charAt(0).toUpperCase() + value.slice(1)
}

function Statistics({ currentMonth, goals, onChooseMonth, records }) {
  const currentKey = monthKey(currentMonth)
  const monthRecords = Object.entries(records)
    .filter(([date]) => date.startsWith(currentKey))
    .map(([date, record]) => ({ date, record }))
  const completedActions = monthRecords.reduce(
    (sum, { record }) => sum + record.actions.filter((action) => action.completed).length,
    0,
  )
  const activeDays = monthRecords.filter(({ record }) => record.actions.some((action) => action.completed)).length
  const completedByGoal = goals.map((goal) => ({
    ...goal,
    completed: monthRecords.reduce(
      (sum, { record }) => sum + record.actions.filter((action) => action.goalId === goal.id && action.completed).length,
      0,
    ),
  }))
  const totalTarget = goals.reduce((sum, goal) => sum + goal.target, 0)
  const completedGoals = completedByGoal.filter((goal) => goal.completed >= goal.target)
  const average = activeDays ? (completedActions / activeDays).toFixed(1).replace('.', ',') : '0'

  const history = Array.from({ length: 4 }, (_, index) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - index, 1)
    const prefix = monthKey(date)
    const actions = Object.entries(records)
      .filter(([key]) => key.startsWith(prefix))
      .reduce((sum, [, record]) => sum + record.actions.filter((action) => action.completed).length, 0)
    return { date, key: prefix, actions }
  })

  return (
    <>
      <section className="page-intro">
        <div>
          <p className="eyebrow">Движение к результату</p>
          <h1>Статистика</h1>
        </div>
        <p>{formatMonth(currentMonth)}: всё важное собрано в одном спокойном обзоре.</p>
      </section>

      <div className="statistics-content">
        <ProgressBar completed={completedActions} target={totalTarget} />

        <section className="stats-summary" aria-labelledby="summary-heading">
          <h2 className="section-heading" id="summary-heading">Общая статистика</h2>
          <div className="stat-cards">
            <StatCard icon="✓" value={completedActions} label="выполнено действий" />
            <StatCard icon="◌" value={activeDays} label="активных дней" />
            <StatCard icon="↗" value={average} label="действия в день" />
          </div>
        </section>

        <div className="stats-detail-grid">
          <section className="goal-section" aria-labelledby="goals-heading">
            <h2 className="section-heading" id="goals-heading">Статистика по целям</h2>
            <div className="goal-list">
              {completedByGoal.map((goal) => {
                const percent = Math.min(100, Math.round((goal.completed / goal.target) * 100))
                return (
                  <article className="goal-row" key={goal.id}>
                    <i className="goal-color" style={{ background: goal.color }} aria-hidden="true" />
                    <div>
                      <span className="goal-name">{goal.title}</span>
                      <span className="goal-description">{goal.description}</span>
                    </div>
                    <div className="goal-progress-track" aria-label={`${goal.title}: ${percent}%`}>
                      <div className="goal-progress-fill" style={{ width: `${percent}%`, background: goal.color }} />
                    </div>
                    <span className="goal-count">{goal.completed}/{goal.target}</span>
                  </article>
                )
              })}
            </div>
          </section>

          <aside className="history-section">
            <h2 className="section-heading">Выполненные цели</h2>
            <div className="completed-goals">
              {completedGoals.length ? completedGoals.map((goal) => (
                <p className="completed-goal" key={goal.id}>
                  <span className="completed-check">✓</span>{goal.title}
                </p>
              )) : <p className="muted-copy">Цели появятся здесь после достижения месячного плана.</p>}
            </div>
            <h2 className="section-heading" style={{ marginTop: '25px' }}>История месяцев</h2>
            <div className="history-list">
              {history.map((month) => (
                <button
                  type="button"
                  className={month.key === currentKey ? 'month-button current' : 'month-button'}
                  key={month.key}
                  onClick={() => onChooseMonth(month.date)}
                >
                  <span>{formatMonth(month.date)}</span>
                  <span>{month.actions} действий</span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}

export default Statistics
