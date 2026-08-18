function DayCard({ date, isCurrentMonth, isSelected, record, onOpen }) {
  const completed = record?.actions.filter((action) => action.completed).length ?? 0
  const total = record?.actions.length ?? 0
  const isComplete = total > 0 && completed === total
  const today = new Date()
  const isToday = date.toDateString() === today.toDateString()

  const classNames = [
    'day-card',
    !isCurrentMonth && 'outside',
    isSelected && 'selected',
    isToday && 'today',
    completed > 0 && 'has-progress',
    isComplete && 'complete',
  ].filter(Boolean).join(' ')

  return (
    <button
      type="button"
      className={classNames}
      disabled={!isCurrentMonth}
      onClick={() => onOpen(date)}
      aria-label={`${date.toLocaleDateString('ru-RU')}${completed ? `, выполнено ${completed} из ${total}` : ''}`}
    >
      <span className="day-number">{date.getDate()}</span>
      {completed > 0 && (
        <span className="day-progress">
          <i className="progress-dot" />
          <span>{completed}/{total}</span>
        </span>
      )}
    </button>
  )
}

export default DayCard
