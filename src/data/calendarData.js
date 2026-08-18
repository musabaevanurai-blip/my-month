export const STORAGE_KEY = 'my-month-calendar-data-v2'

export const goals = [
  { id: 'health', title: 'Здоровье', description: 'Движение и энергия', target: 6, color: '#2563eb' },
  { id: 'study', title: 'Учёба', description: 'Новые знания', target: 8, color: '#0ea5e9' },
  { id: 'reading', title: 'Чтение', description: 'Время для себя', target: 10, color: '#6366f1' },
  { id: 'sleep', title: 'Режим', description: 'Здоровый сон', target: 12, color: '#7c3aed' },
]

const taskTemplates = [
  { id: 'health', label: 'Тренировка или прогулка', goalId: 'health' },
  { id: 'study', label: 'Занятие по курсу', goalId: 'study' },
  { id: 'reading', label: 'Чтение 20 минут', goalId: 'reading' },
  { id: 'sleep', label: 'Лечь до 23:00', goalId: 'sleep' },
]

const pad = (value) => String(value).padStart(2, '0')

export const toDateKey = (date) => (
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
)

export const createDayRecord = (completed = []) => ({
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

export function loadRecords() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : createSampleRecords()
  } catch {
    return createSampleRecords()
  }
}
