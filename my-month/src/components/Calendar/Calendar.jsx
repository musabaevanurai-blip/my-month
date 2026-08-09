import DayCard from '../DayCard/DayCard'

const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

function getCalendarDays(month) {
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1)
  const offset = (firstDay.getDay() + 6) % 7
  const start = new Date(month.getFullYear(), month.getMonth(), 1 - offset)

  return Array.from({ length: 42 }, (_, index) => {
    const day = new Date(start)
    day.setDate(start.getDate() + index)
    return day
  })
}

function Calendar({ currentMonth, getDayRecord, onNavigateMonth, onOpenDay, onSelectCurrentMonth, selectedDate }) {
  const days = getCalendarDays(currentMonth)
  const title = currentMonth.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })

  return (
    <section className="calendar-panel" aria-label="Календарь">
      <header className="calendar-header">
        <h2>{title.charAt(0).toUpperCase() + title.slice(1)}</h2>
        <div className="calendar-controls">
          <button type="button" className="text-button" onClick={onSelectCurrentMonth}>Сегодня</button>
          <button type="button" className="icon-button" onClick={() => onNavigateMonth(-1)} aria-label="Предыдущий месяц">‹</button>
          <button type="button" className="icon-button" onClick={() => onNavigateMonth(1)} aria-label="Следующий месяц">›</button>
        </div>
      </header>
      <div className="weekdays" aria-hidden="true">
        {weekdays.map((day) => <span key={day}>{day}</span>)}
      </div>
      <div className="calendar-grid">
        {days.map((date) => {
          const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
          return (
            <DayCard
              key={key}
              date={date}
              isCurrentMonth={date.getMonth() === currentMonth.getMonth()}
              isSelected={key === selectedDate}
              onOpen={onOpenDay}
              record={getDayRecord(key)}
            />
          )
        })}
      </div>
    </section>
  )
}

export default Calendar
