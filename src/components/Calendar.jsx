import { ChevronLeft, ChevronRight, Flame } from 'lucide-react'
import { motion } from 'framer-motion'
import { daysInMonth, firstDayOfMonth, fmtDate, monthLabel, todayKey, computeProgress } from '../utils'

const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function Calendar({ year, month, setYearMonth, logs, onPick, totalHabits }) {
  const total = daysInMonth(year, month)
  const start = firstDayOfMonth(year, month)
  const cells = []
  for (let i = 0; i < start; i++) cells.push(null)
  for (let d = 1; d <= total; d++) cells.push(d)
  while (cells.length % 7 !== 0) cells.push(null)

  const tkey = todayKey()

  const prev = () => {
    const m = month - 1
    if (m < 0) setYearMonth(year - 1, 11)
    else setYearMonth(year, m)
  }
  const next = () => {
    const m = month + 1
    if (m > 11) setYearMonth(year + 1, 0)
    else setYearMonth(year, m)
  }

  return (
    <div className="glass rounded-3xl p-5 sm:p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">Tracker</div>
          <h2 className="text-xl sm:text-2xl font-display font-bold">{monthLabel(year, month)}</h2>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-ghost !p-2" onClick={prev} aria-label="Previous month"><ChevronLeft size={18} /></button>
          <button
            className="btn-ghost text-sm"
            onClick={() => {
              const d = new Date()
              setYearMonth(d.getFullYear(), d.getMonth())
            }}
          >Today</button>
          <button className="btn-ghost !p-2" onClick={next} aria-label="Next month"><ChevronRight size={18} /></button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2">
        {WEEK.map(d => (
          <div key={d} className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400 text-center py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {cells.map((d, i) => {
          if (d === null) return <div key={i} className="aspect-square" />
          const key = fmtDate(new Date(year, month, d))
          const day = logs[key]
          const progress = computeProgress(day, totalHabits)
          const isToday = key === tkey
          const has = !!day && progress > 0
          const cheat = day?.cheatMeal

          return (
            <motion.button
              key={i}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onPick(key)}
              className={`day-cell relative aspect-square rounded-xl sm:rounded-2xl flex flex-col items-center justify-center
                ${isToday ? 'ring-2 ring-emerald-500 shadow-lg shadow-emerald-500/20' : ''}
                ${has ? 'bg-gradient-to-br from-emerald-400/15 to-cyan-400/10 border border-emerald-400/30'
                     : 'bg-white/40 dark:bg-white/[0.03] border border-white/40 dark:border-white/5'}
              `}
            >
              <span className={`text-sm sm:text-base font-semibold ${isToday ? 'text-emerald-600 dark:text-emerald-300' : ''}`}>{d}</span>
              {has && (
                <div className="absolute bottom-1.5 left-2 right-2 h-1 rounded-full bg-slate-300/40 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}
              {cheat && (
                <span className="absolute top-1 right-1 text-[10px]">🍕</span>
              )}
              {progress >= 80 && (
                <span className="absolute top-1 left-1 text-amber-500"><Flame size={11} /></span>
              )}
            </motion.button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-5 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-gradient-to-br from-emerald-400/40 to-cyan-400/30 border border-emerald-400/30"/> Logged</div>
        <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded ring-2 ring-emerald-500"/> Today</div>
        <div className="flex items-center gap-1.5"><Flame size={12} className="text-amber-500"/> 80%+ goal</div>
        <div className="flex items-center gap-1.5">🍕 Cheat meal</div>
      </div>
    </div>
  )
}
