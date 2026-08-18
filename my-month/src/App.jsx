import { useEffect, useState } from 'react'
import CalendarPage from './pages/CalendarPage/CalendarPage'
import Statistics from './pages/Statistics/Statistics'
import './App.css'

const STORAGE_KEY = 'my-month-calendar-data-v1'

const goals = [
  { id: 'health', title: 'Здоровье', description: 'Движение и энергия', target: 6, color: '#8b78f6' },
  { id: 'study', title: 'Учёба', description: 'Новые знания', target: 8, color: '#52b788' },
  { id: 'reading', title: 'Чтение', description: 'Время для себя', target: 10, color: '#f4a261' },
  { id: 'sleep', title: 'Режим', description: 'Здоровый сон', target: 12, color: '#e76f9d' },
]

const taskTemplates = [
  { id: 'health', label: 'Тренировка или прогулка', goalId: 'health' },
  { id: 'study', label: 'Занятие по курсу', goalId: 'study' },
  { id: 'reading', label: 'Чтение 20 минут', goalId: 'reading' },
  { id: 'sleep', label: 'Лечь до 23:00', goalId: 'sleep' },
]

const pad = (value) => String(value).padStart(2, '0')
const toDateKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
const createDayRecord = (completed = []) => ({
  note: '',
  actions: taskTemplates.map((task) => ({ ...task, completed: completed.includes(task.id) })),
})

function createSampleRecords() {
  const today = new Date()
  const records = {}
  const seeds = [
    { offset: -2, days: 8 },
    { offset: -1, days: 10 },
    { offset: 0, days: Math.max(4, Math.min(today.getDate(), 12)) },
  ]

  seeds.forEach(({ offset, days }) => {
    const month = new Date(today.getFullYear(), today.getMonth() + offset, 1)
    for (let day = 1; day <= days; day += 1) {
      const date = new Date(month.getFullYear(), month.getMonth(), day)
      const completed = ['health']
      if (day % 5 !== 0) completed.push('study')
      if (day % 3 !== 0) completed.push('reading')
      if (day % 2 === 0) completed.push('sleep')
      records[toDateKey(date)] = createDayRecord(completed)
    }
  })

  return records
}

function loadRecords() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : createSampleRecords()
  } catch {
    return createSampleRecords()
  }
}

function App() {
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
      actions: record.actions.map((action) =>
        action.id === actionId ? { ...action, completed: !action.completed } : action,
      ),
    }))
  }

  const saveNote = (dateKey, note) => {
    updateRecord(dateKey, (record) => ({ ...record, note }))
  }

  const navigateMonth = (amount) => {
    setCurrentMonth((date) => new Date(date.getFullYear(), date.getMonth() + amount, 1))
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
          onSelectCurrentMonth={() => setCurrentMonth(new Date())}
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

export default App