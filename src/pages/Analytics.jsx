import { BarChart, Bar, LineChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell, Legend } from 'recharts'
import { fmtDate, computeProgress, calcBMI, bmiCategory } from '../utils'
import { useMemo, useState } from 'react'
import { FOODS } from '../data/foods'

export default function Analytics({ logs, habits, profile }) {
  const [range, setRange] = useState(30)

  const data = useMemo(() => {
    return Array.from({ length: range }).map((_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (range - 1 - i))
      const k = fmtDate(d)
      const l = logs[k]
      return {
        date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        progress: computeProgress(l, habits.length),
        water: l?.water || 0,
        steps: l?.steps || 0,
        weight: parseFloat(l?.weight) || null,
        sleep: parseFloat(l?.sleep) || 0,
        cheat: l?.cheatMeal ? 1 : 0
      }
    })
  }, [logs, habits.length, range])

  const totalDays = Object.keys(logs).length
  const cheatDays = Object.values(logs).filter(d => d.cheatMeal).length
  const avgWater = totalDays ? (Object.values(logs).reduce((s,d)=>s+(d.water||0),0)/totalDays).toFixed(1) : 0
  const avgSteps = totalDays ? Math.round(Object.values(logs).reduce((s,d)=>s+(d.steps||0),0)/totalDays) : 0
  const avgSleep = totalDays ? (Object.values(logs).reduce((s,d)=>s+(parseFloat(d.sleep)||0),0)/totalDays).toFixed(1) : 0

  // Top foods
  const foodCount = {}
  Object.values(logs).forEach(d => (d.foods||[]).forEach(fid => { foodCount[fid] = (foodCount[fid]||0)+1 }))
  const topFoods = Object.entries(foodCount).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([fid,c]) => ({
    name: FOODS.find(f=>f.id===fid)?.name || fid, count: c
  }))

  const COLORS = ['#10b981','#06b6d4','#8b5cf6','#f59e0b','#ef4444']

  // BMI
  const allWeights = Object.values(logs).map(l => parseFloat(l.weight)).filter(n => !isNaN(n))
  const currentWeight = allWeights.length ? allWeights[allWeights.length - 1] : parseFloat(profile?.startWeight) || null
  const bmi = calcBMI(currentWeight, parseFloat(profile?.height))
  const bcat = bmiCategory(bmi)

  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="chip">Analytics</div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl mt-2">Your Progress Insights</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Visualize how your habits and weight evolve over time.</p>
        </div>
        <div className="flex gap-2">
          {[7, 30, 90].map(r => (
            <button key={r} onClick={() => setRange(r)}
              className={`px-3 py-2 rounded-xl text-sm font-semibold ${range===r ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow' : 'btn-ghost'}`}>
              {r} days
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Mini label="Avg Water" value={`${avgWater}`} unit="glasses" />
        <Mini label="Avg Steps" value={avgSteps.toLocaleString()} unit="per day" />
        <Mini label="Avg Sleep" value={`${avgSleep}h`} unit="per night" />
        <Mini label="Cheat Days" value={cheatDays} unit={`of ${totalDays} logged`} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <ChartCard title="Daily Completion %">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid stroke="rgba(148,163,184,0.15)" vertical={false}/>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0,100]}/>
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none' }}/>
              <Bar dataKey="progress" fill="#10b981" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Weight Over Time (kg)">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.filter(d=>d.weight!==null)}>
              <CartesianGrid stroke="rgba(148,163,184,0.15)" vertical={false}/>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={['dataMin - 1','dataMax + 1']}/>
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none' }}/>
              <Line type="monotone" dataKey="weight" stroke="#06b6d4" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Water Intake (glasses)">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid stroke="rgba(148,163,184,0.15)" vertical={false}/>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none' }}/>
              <Bar dataKey="water" fill="#06b6d4" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Steps & Sleep">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid stroke="rgba(148,163,184,0.15)" vertical={false}/>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false}/>
              <YAxis yAxisId="l" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false}/>
              <YAxis yAxisId="r" orientation="right" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none' }}/>
              <Legend wrapperStyle={{ fontSize: 12 }}/>
              <Line yAxisId="l" type="monotone" dataKey="steps" stroke="#8b5cf6" strokeWidth={2.5} dot={false} />
              <Line yAxisId="r" type="monotone" dataKey="sleep" stroke="#f59e0b" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="glass rounded-3xl p-5 lg:col-span-2">
          <h3 className="font-display font-bold mb-3">Most Logged Foods</h3>
          {topFoods.length ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={topFoods} dataKey="count" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={3}>
                    {topFoods.map((_,i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 12, border: 'none' }}/>
                  <Legend wrapperStyle={{ fontSize: 12 }}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">Start logging foods to see your top picks.</p>
          )}
        </div>

        <div className="glass rounded-3xl p-5">
          <h3 className="font-display font-bold mb-3">BMI Calculator</h3>
          <div className="text-center">
            <div className="text-5xl font-display font-extrabold grad-text">{bmi ?? '—'}</div>
            <div className={`mt-1 font-semibold ${bcat.color}`}>{bcat.label}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Based on {currentWeight || '—'}kg & {profile?.height || '—'}cm
            </div>
          </div>
          <div className="mt-4 space-y-2 text-xs">
            <BMIRange label="Underweight" range="< 18.5" color="bg-sky-400"/>
            <BMIRange label="Normal" range="18.5 - 24.9" color="bg-emerald-500"/>
            <BMIRange label="Overweight" range="25 - 29.9" color="bg-amber-500"/>
            <BMIRange label="Obese" range="30+" color="bg-rose-500"/>
          </div>
        </div>
      </div>
    </div>
  )
}

function ChartCard({ title, children }) {
  return (
    <div className="glass rounded-3xl p-5">
      <h3 className="font-display font-bold mb-3">{title}</h3>
      <div className="h-64">{children}</div>
    </div>
  )
}

function Mini({ label, value, unit }) {
  return (
    <div className="glass rounded-3xl p-5">
      <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
      <div className="font-display font-extrabold text-2xl mt-1">{value}</div>
      <div className="text-[11px] text-slate-500 dark:text-slate-400">{unit}</div>
    </div>
  )
}

function BMIRange({ label, range, color }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-2.5 h-2.5 rounded-full ${color}`}/>
      <span className="font-medium flex-1">{label}</span>
      <span className="text-slate-500 dark:text-slate-400">{range}</span>
    </div>
  )
}
