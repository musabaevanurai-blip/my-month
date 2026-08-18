import { useEffect, useState } from 'react'
import { createDayRecord, goals, loadRecords, STORAGE_KEY, toDateKey } from '../../data/calendarData'
import CalendarPage from '../../pages/CalendarPage/CalendarPage'
import Statistics from '../../pages/Statistics/Statistics'

function AppContent() {
  const [activePage, setActivePage] = useState('calendar')
  const [currentMonth, setCurrentMonth] = useState(() => new Date())
  const [records, setRecords] = useState(loadRecords)
  const [selectedDate, setSelectedDate] = useState(null)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
  }, [records])

  const getDayRecord = (dateKey) => records[dateKey] ?? createDayRecord()

  const updateRecord = (dateKey, update) => {
    setRecords((previous) => {
      const record = previous[dateKey] ?? createDayRecord()
      return { ...previous, [dateKey]: update(record) }
    })
  }

  const toggleAction = (dateKey, actionId) => {
    updateRecord(dateKey, (record) => ({
      ...record,
      actions: record.actions.map((action) => (
        action.id === actionId ? { ...action, completed: !action.completed } : action
      )),
    }))
  }

  const saveNote = (dateKey, note) => {
    updateRecord(dateKey, (record) => ({ ...record, note }))
  }

  const navigateMonth = (amount) => {
    setCurrentMonth((date) => new Date(date.getFullYear(), date.getMonth() + amount, 1))
    setSelectedDate(null)
  }

  const openDay = (date) => {
    setSelectedDate(toDateKey(date))
  }

  const goToMonth = (date) => {
    setCurrentMonth(new Date(date.getFullYear(), date.getMonth(), 1))
    setActivePage('calendar')
    setSelectedDate(null)
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <button type="button" className="brand" onClick={() => setActivePage('calendar')}>
          <span className="brand-mark" aria-hidden="true">M</span>
          <span>my month</span>
        </button>
        <nav className="navigation" aria-label="Основная навигация">
          <button
            type="button"
            className={activePage === 'calendar' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActivePage('calendar')}
          >
            Календарь
          </button>
          <button
            type="button"
            className={activePage === 'statistics' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActivePage('statistics')}
          >
            Статистика
          </button>
        </nav>
      </header>

      {activePage === 'calendar' ? (
        <CalendarPage
          currentMonth={currentMonth}
          getDayRecord={getDayRecord}
          goals={goals}
          onCloseDay={() => setSelectedDate(null)}
          onNavigateMonth={navigateMonth}
          onOpenDay={openDay}
          onSaveNote={saveNote}
          onSelectCurrentMonth={() => {
            setCurrentMonth(new Date())
            setSelectedDate(null)
          }}
          onToggleAction={toggleAction}
          selectedDate={selectedDate}
        />
      ) : (
        <Statistics
          currentMonth={currentMonth}
          goals={goals}
          onChooseMonth={goToMonth}
          records={records}
        />
      )}
    </main>
  )
}

export default AppContent
