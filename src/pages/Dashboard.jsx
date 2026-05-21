import { motion } from 'framer-motion'
import { Flame, Droplet, Footprints, Target, TrendingDown, Award, Sparkles, Quote } from 'lucide-react'
import ProgressRing from '../components/ProgressRing'
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, AreaChart, Area } from 'recharts'
import { fmtDate, todayKey, computeProgress, calcStreak } from '../utils'
import { BADGES, QUOTES, TIPS, CHALLENGES } from '../data/content'

export default function Dashboard({ logs, habits, profile, onOpenToday, onPickDate, setPage }) {
  const tkey = todayKey()
  const today = logs[tkey]
  const todayProgress = computeProgress(today, habits.length)
  const streak = calcStreak(logs)

  // Last 7 days
  const last7 = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const k = fmtDate(d)
    return {
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      date: k,
      progress: computeProgress(logs[k], habits.length),
      weight: parseFloat(logs[k]?.weight) || null,
      water: logs[k]?.water || 0,
      steps: logs[k]?.steps || 0
    }
  })

  // Weight progress chart (last 30 days where weight logged)
  const weightSeries = Array.from({ length: 30 }).map((_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (29 - i))
    const k = fmtDate(d)
    const w = parseFloat(logs[k]?.weight)
    return { date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), weight: isNaN(w) ? null : w }
  }).filter(p => p.weight !== null)

  const startW = profile?.startWeight ? parseFloat(profile.startWeight) : null
  const currentW = weightSeries.length ? weightSeries[weightSeries.length - 1].weight : startW
  const totalLoss = (startW && currentW) ? +(startW - currentW).toFixed(1) : 0

  const daysLogged = Object.keys(logs).length
  const hydrationDays = Object.values(logs).filter(d => (d.water || 0) >= 12).length
  const walkDays = Object.values(logs).filter(d => (d.steps || 0) >= 8000).length

  const earned = BADGES.filter(b => b.condition({ daysLogged, streak, hydrationDays, walkDays, totalLoss }))

  const quote = QUOTES[new Date().getDate() % QUOTES.length]
  const tip = TIPS[new Date().getDate() % TIPS.length]
  const challenge = CHALLENGES[new Date().getDate() % CHALLENGES.length]

  return (
    <div className="space-y-6">
      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-3xl p-6 sm:p-8 overflow-hidden relative">
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-gradient-to-br from-emerald-400/30 to-cyan-400/20 blur-3xl" />
        <div className="relative grid lg:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <div className="chip">Welcome back</div>
            <h1 className="font-display font-extrabold text-2xl sm:text-4xl mt-2 leading-tight">
              Hi {profile?.name || 'friend'}, <span className="grad-text">stay consistent today</span> 🌱
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-xl text-sm sm:text-base">
              Track your habits, log your meals, and watch your weight drop. Small daily wins → big life change.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button onClick={onOpenToday} className="btn-primary inline-flex items-center gap-2"><Target size={16}/> Log Today</button>
              <button onClick={() => setPage('calendar')} className="btn-ghost text-sm">Open Calendar</button>
              <button onClick={() => setPage('foods')} className="btn-ghost text-sm">Browse Foods</button>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <ProgressRing value={todayProgress} size={140} stroke={12} sub="Today" gradientId="hero-pg" />
            <div className="space-y-3">
              <Stat icon={<Flame size={16}/>} label="Streak" value={`${streak} 🔥`} accent="from-amber-400 to-rose-500"/>
              <Stat icon={<TrendingDown size={16}/>} label="Lost" value={`${totalLoss} kg`} accent="from-emerald-400 to-teal-500"/>
              <Stat icon={<Award size={16}/>} label="Badges" value={`${earned.length}/${BADGES.length}`} accent="from-violet-400 to-fuchsia-500"/>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stat grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <BigStat label="Water Today" value={`${today?.water || 0} / 12`} unit="glasses" icon={<Droplet/>} accent="from-sky-400 to-cyan-500" pct={Math.min(100, ((today?.water || 0) / 12) * 100)} />
        <BigStat label="Steps Today" value={(today?.steps || 0).toLocaleString()} unit="/ 8,000" icon={<Footprints/>} accent="from-violet-400 to-fuchsia-500" pct={Math.min(100, ((today?.steps || 0) / 8000) * 100)} />
        <BigStat label="Current Weight" value={currentW ? `${currentW} kg` : '—'} unit={startW ? `start ${startW}kg` : 'set start weight'} icon={<TrendingDown/>} accent="from-emerald-400 to-teal-500" pct={Math.min(100, totalLoss > 0 ? Math.min(100, (totalLoss / (profile?.goalLoss || 5)) * 100) : 0)} />
        <BigStat label="Habits Done" value={`${Object.values(today?.habits || {}).filter(Boolean).length}/${habits.length}`} unit="today" icon={<Target/>} accent="from-amber-400 to-orange-500" pct={Math.min(100, (Object.values(today?.habits || {}).filter(Boolean).length / habits.length) * 100)} />
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="glass rounded-3xl p-5 lg:col-span-2">
          <div className="flex items-end justify-between mb-3">
            <div>
              <h3 className="font-display font-bold">Weekly Progress</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Completion % over the past 7 days</p>
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={last7} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.5}/>
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(148,163,184,0.15)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 6px 20px rgba(0,0,0,0.15)' }} />
                <Area type="monotone" dataKey="progress" stroke="#10b981" strokeWidth={2.5} fill="url(#gradA)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-3xl p-5">
          <div className="flex items-end justify-between mb-3">
            <div>
              <h3 className="font-display font-bold">Weight Trend</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{weightSeries.length} logged points</p>
            </div>
          </div>
          <div className="h-56">
            {weightSeries.length > 1 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weightSeries} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(148,163,184,0.15)" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={['dataMin - 1', 'dataMax + 1']} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: 'none' }} />
                  <Line type="monotone" dataKey="weight" stroke="#06b6d4" strokeWidth={2.5} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-sm text-slate-500 dark:text-slate-400">
                <Sparkles className="mb-2 text-emerald-500" />
                Log weight on at least 2 days to see your trend.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lower section: Goal + Tip + Challenge + Badges */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="glass rounded-3xl p-5 lg:col-span-2 bg-gradient-to-br from-emerald-500/10 via-transparent to-cyan-500/10">
          <div className="flex items-start gap-3">
            <Quote className="text-emerald-500 shrink-0" />
            <div>
              <div className="chip mb-1">Daily Motivation</div>
              <p className="font-display font-semibold text-lg leading-snug">{quote}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-3"><b>Tip:</b> {tip}</p>
            </div>
          </div>
        </div>

        <div className="glass rounded-3xl p-5">
          <div className="chip mb-2">Weekly Challenge</div>
          <h4 className="font-display font-bold text-lg">{challenge.title}</h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{challenge.detail}</p>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1 h-2 rounded-full bg-slate-500/10 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400" style={{ width: `${Math.min(100, (streak / challenge.days) * 100)}%` }}/>
            </div>
            <span className="text-xs font-semibold">{Math.min(streak, challenge.days)}/{challenge.days}d</span>
          </div>
        </div>
      </div>

      <div className="glass rounded-3xl p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display font-bold">Achievements</h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">{earned.length} of {BADGES.length} unlocked</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {BADGES.map(b => {
            const unlocked = earned.find(e => e.id === b.id)
            return (
              <motion.div
                key={b.id}
                whileHover={{ y: -3 }}
                className={`p-4 rounded-2xl text-center border ${unlocked
                  ? 'bg-gradient-to-br from-amber-400/15 to-rose-400/10 border-amber-400/40'
                  : 'bg-white/30 dark:bg-white/[0.03] border-white/30 dark:border-white/10 opacity-60'}`}
              >
                <div className={`text-3xl ${unlocked ? '' : 'grayscale'}`}>{b.icon}</div>
                <div className="text-sm font-semibold mt-1">{b.title}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{b.desc}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function Stat({ icon, label, value, accent }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${accent} text-white flex items-center justify-center shadow-md`}>{icon}</div>
      <div>
        <div className="text-[11px] text-slate-500 dark:text-slate-400">{label}</div>
        <div className="font-display font-bold">{value}</div>
      </div>
    </div>
  )
}

function BigStat({ label, value, unit, icon, accent, pct }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-3xl p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
          <div className="font-display font-extrabold text-2xl mt-1">{value}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">{unit}</div>
        </div>
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${accent} text-white flex items-center justify-center shadow-md`}>
          {icon}
        </div>
      </div>
      <div className="mt-3 h-1.5 rounded-full bg-slate-500/10 overflow-hidden">
        <div className={`h-full bg-gradient-to-r ${accent} rounded-full transition-all`} style={{ width: `${pct}%` }} />
      </div>
    </motion.div>
  )
}
