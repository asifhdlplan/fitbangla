export const fmtDate = (d) => {
  const dt = d instanceof Date ? d : new Date(d)
  const y = dt.getFullYear()
  const m = String(dt.getMonth() + 1).padStart(2, '0')
  const da = String(dt.getDate()).padStart(2, '0')
  return `${y}-${m}-${da}`
}

export const todayKey = () => fmtDate(new Date())

export const monthLabel = (year, month) =>
  new Date(year, month, 1).toLocaleString('en-US', { month: 'long', year: 'numeric' })

export const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate()
export const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay()

export const blankDay = () => ({
  habits: {},
  foods: [],
  water: 0,        // glasses (250ml)
  steps: 0,
  weight: '',
  sleep: '',
  notes: '',
  cheatMeal: false,
  mood: null,
  motivation: 5
})

export const computeProgress = (day, totalHabits) => {
  if (!day) return 0
  const habitCount = Object.values(day.habits || {}).filter(Boolean).length
  const habitScore = totalHabits ? (habitCount / totalHabits) * 60 : 0
  const waterScore = Math.min((day.water || 0) / 12, 1) * 20
  const stepsScore = Math.min((day.steps || 0) / 8000, 1) * 20
  return Math.round(habitScore + waterScore + stepsScore)
}

export const calcStreak = (logs) => {
  let streak = 0
  let d = new Date()
  while (true) {
    const k = fmtDate(d)
    const day = logs[k]
    const filled = day && (
      Object.values(day.habits || {}).some(Boolean) ||
      day.water > 0 || day.steps > 0 || day.weight || day.notes
    )
    if (filled) {
      streak += 1
      d.setDate(d.getDate() - 1)
    } else break
    if (streak > 365) break
  }
  return streak
}

export const calcBMI = (weightKg, heightCm) => {
  if (!weightKg || !heightCm) return null
  const h = heightCm / 100
  return +(weightKg / (h * h)).toFixed(1)
}

export const bmiCategory = (bmi) => {
  if (bmi == null) return { label: '—', color: 'text-slate-400' }
  if (bmi < 18.5) return { label: 'Underweight', color: 'text-sky-500' }
  if (bmi < 25) return { label: 'Normal', color: 'text-emerald-500' }
  if (bmi < 30) return { label: 'Overweight', color: 'text-amber-500' }
  return { label: 'Obese', color: 'text-rose-500' }
}
