import Calendar from '../../components/Calendar/Calendar'

function CalendarPage({
  currentMonth,
  getDayRecord,
  goals,
  onCloseDay,
  onNavigateMonth,
  onOpenDay,
  onSaveNote,
  onSelectCurrentMonth,
  onToggleAction,
  selectedDate,
}) {
  const selected = selectedDate ? new Date(`${selectedDate}T12:00:00`) : null
  const record = selectedDate ? getDayRecord(selectedDate) : null
  const title = selected?.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })
  const weekday = selected?.toLocaleDateString('ru-RU', { weekday: 'long' })

  return (
    <>
      <section className="page-intro">
        <div>
          <p className="eyebrow">План на каждый день</p>
          <h1>Мой календарь</h1>
        </div>
        <p>Открывайте день, отмечайте выполненное и оставляйте короткие заметки для себя.</p>
      </section>

      <div className="calendar-layout">
        <Calendar
          currentMonth={currentMonth}
          getDayRecord={getDayRecord}
          onNavigateMonth={onNavigateMonth}
          onOpenDay={onOpenDay}
          onSelectCurrentMonth={onSelectCurrentMonth}
          selectedDate={selectedDate}
        />
        <aside className={record ? 'day-panel' : 'day-panel day-panel-empty'} aria-live="polite">
          {!record ? (
            <div>
              <div className="empty-symbol" aria-hidden="true">✦</div>
              <h2>Выберите день</h2>
              <p>Здесь появятся действия и заметка для выбранной даты.</p>
            </div>
          ) : (
            <>
              <header className="day-panel-header">
                <div>
                  <h2>{title}</h2>
                  <p>{weekday}</p>
                </div>
                <button type="button" className="close-button" aria-label="Закрыть день" onClick={onCloseDay}>×</button>
              </header>

              <span className="panel-label">Действия на день</span>
              <div className="actions-list">
                {record.actions.map((action) => {
                  const goal = goals.find((item) => item.id === action.goalId)
                  return (
                    <label className={action.completed ? 'action-item done' : 'action-item'} key={action.id}>
                      <input type="checkbox" checked={action.completed} onChange={() => onToggleAction(selectedDate, action.id)} />
                      <span>{action.label}</span>
                      <i className="goal-badge" style={{ background: goal?.color }} aria-hidden="true" />
                    </label>
                  )
                })}
              </div>

              <label className="panel-label" htmlFor="daily-note">Заметка</label>
              <textarea
                id="daily-note"
                className="note-area"
                value={record.note}
                placeholder="Что было важного сегодня?"
                onChange={(event) => onSaveNote(selectedDate, event.target.value)}
              />
              <p className="note-status">Заметка сохраняется автоматически</p>
            </>
          )}
        </aside>
      </div>
    </>
  )
}

export default CalendarPage
