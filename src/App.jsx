import { useState, useEffect, useMemo } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useTheme } from './hooks/useTheme'
import { DEFAULT_HABITS } from './data/content'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Calendar from './components/Calendar'
import DayModal from './components/DayModal'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import Foods from './pages/Foods'
import Settings from './pages/Settings'
import Onboarding from './pages/Onboarding'
import { blankDay, todayKey, calcStreak, computeProgress } from './utils'
import { FOODS } from './data/foods'

export default function App() {
  useTheme() // initializes theme class

  const [profile, setProfile, resetProfile] = useLocalStorage('fb_profile', null)
  const [habits, setHabits, resetHabits] = useLocalStorage('fb_habits', DEFAULT_HABITS)
  const [logs, setLogs, resetLogs] = useLocalStorage('fb_logs', {})

  const [page, setPage] = useState('dashboard')
  const [menuOpen, setMenuOpen] = useState(false)
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const [modalDate, setModalDate] = useState(null)

  const setYearMonth = (y, m) => { setYear(y); setMonth(m) }

  const openDate = (key) => setModalDate(key)
  const closeModal = () => setModalDate(null)

  const updateDay = (key, data) => {
    setLogs(prev => ({ ...prev, [key]: data }))
  }

  const handleExport = () => {
    // Build a printable view and trigger window.print -> Save as PDF
    const win = window.open('', '_blank')
    if (!win) return
    const streak = calcStreak(logs)
    const days = Object.keys(logs).sort()
    const rows = days.map(k => {
      const d = logs[k]
      const habitCount = Object.values(d.habits || {}).filter(Boolean).length
      const foodNames = (d.foods || []).map(fid => FOODS.find(f=>f.id===fid)?.name).filter(Boolean).join(', ')
      return `
        <tr>
          <td>${k}</td>
          <td>${computeProgress(d, habits.length)}%</td>
          <td>${d.weight || '-'}</td>
          <td>${d.water || 0}</td>
          <td>${d.steps || 0}</td>
          <td>${d.sleep || '-'}</td>
          <td>${habitCount}/${habits.length}</td>
          <td>${d.cheatMeal ? 'Yes' : 'No'}</td>
          <td>${foodNames || '-'}</td>
          <td>${(d.notes || '').replace(/</g,'&lt;')}</td>
        </tr>
      `
    }).join('')

    win.document.write(`
      <html>
      <head>
        <title>FitBangla Progress Report</title>
        <style>
          body { font-family: Inter, system-ui, sans-serif; padding: 32px; color: #0f172a; }
          h1 { background: linear-gradient(135deg,#10b981,#06b6d4); -webkit-background-clip:text; background-clip:text; color:transparent; font-size: 28px; }
          .meta { color: #475569; margin-bottom: 24px; }
          table { width: 100%; border-collapse: collapse; font-size: 12px; }
          th, td { padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: left; vertical-align: top; }
          th { background: #f1f5f9; }
          .summary { display: flex; gap: 16px; margin-bottom: 24px; flex-wrap: wrap;}
          .card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px 16px; }
          .card b { display:block; font-size: 20px; }
        </style>
      </head>
      <body>
        <h1>FitBangla — Progress Report</h1>
        <div class="meta">For ${profile?.name || 'you'} · Generated ${new Date().toLocaleString()}</div>
        <div class="summary">
          <div class="card">Days logged<b>${days.length}</b></div>
          <div class="card">Current streak<b>${streak} days</b></div>
          <div class="card">Start weight<b>${profile?.startWeight || '-'} kg</b></div>
          <div class="card">Goal weight<b>${profile?.goalWeight || '-'} kg</b></div>
          <div class="card">Height<b>${profile?.height || '-'} cm</b></div>
        </div>
        <table>
          <thead><tr>
            <th>Date</th><th>Progress</th><th>Weight</th><th>Water</th><th>Steps</th><th>Sleep</th><th>Habits</th><th>Cheat</th><th>Foods</th><th>Notes</th>
          </tr></thead>
          <tbody>${rows || '<tr><td colspan="10">No data logged yet.</td></tr>'}</tbody>
        </table>
        <script>window.onload = () => setTimeout(() => window.print(), 300);</script>
      </body>
      </html>
    `)
    win.document.close()
  }

  const handleReset = () => {
    if (!confirm('This will delete ALL your logs, profile and habits. Continue?')) return
    resetLogs(); resetProfile(); resetHabits()
    setPage('dashboard')
  }

  // Onboarding
  if (!profile) {
    return <Onboarding onComplete={(data) => setProfile({ ...data, remindersOn: data.remindersOn ?? true })} />
  }

  const renderPage = () => {
    switch (page) {
      case 'dashboard':
        return <Dashboard
          logs={logs} habits={habits} profile={profile}
          onOpenToday={() => openDate(todayKey())}
          onPickDate={openDate}
          setPage={setPage}
        />
      case 'calendar':
        return (
          <div className="space-y-6">
            <div className="glass rounded-3xl p-6">
              <div className="chip">Calendar Tracker</div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl mt-2">Pick a day to track</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Click any date to open the daily tracking modal.</p>
            </div>
            <Calendar year={year} month={month} setYearMonth={setYearMonth} logs={logs} onPick={openDate} totalHabits={habits.length}/>
          </div>
        )
      case 'analytics':
        return <Analytics logs={logs} habits={habits} profile={profile}/>
      case 'foods':
        return <Foods/>
      case 'settings':
        return <Settings profile={profile} setProfile={setProfile} habits={habits} setHabits={setHabits} onExport={handleExport} onReset={handleReset}/>
      default: return null
    }
  }

  return (
    <div className="app-bg min-h-screen">
      <div className="lg:grid lg:grid-cols-[288px_1fr] min-h-screen">
        <Sidebar page={page} setPage={setPage} open={menuOpen} setOpen={setMenuOpen}/>
        <div className="min-w-0 flex flex-col">
          <Topbar profile={profile} onMenu={() => setMenuOpen(true)} onExport={handleExport}/>
          <main className="p-4 sm:p-6 flex-1 max-w-6xl w-full mx-auto">
            {renderPage()}
          </main>
          <footer className="px-6 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
            Made with 💚 in Bangladesh · All data stored locally on your device
          </footer>
        </div>
      </div>

      <DayModal
        open={!!modalDate}
        dateKey={modalDate}
        day={modalDate ? (logs[modalDate] || blankDay()) : null}
        onClose={closeModal}
        onChange={(d) => updateDay(modalDate, d)}
        habits={habits}
      />
    </div>
  )
}
