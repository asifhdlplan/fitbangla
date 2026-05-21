import { useState } from 'react'
import { Plus, Trash2, Bell, Download, RefreshCw, User2 } from 'lucide-react'
import { DEFAULT_HABITS } from '../data/content'

export default function Settings({ profile, setProfile, habits, setHabits, onExport, onReset }) {
  const [newHabit, setNewHabit] = useState('')

  const addHabit = () => {
    const text = newHabit.trim()
    if (!text) return
    setHabits([...habits, { id: 'h_' + Date.now(), label: text, emoji: '✅' }])
    setNewHabit('')
  }

  const removeHabit = (id) => setHabits(habits.filter(h => h.id !== id))

  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-6">
        <div className="chip">Settings</div>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl mt-2">Personalize your experience</h1>
      </div>

      {/* Profile */}
      <div className="glass rounded-3xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <User2 size={18} className="text-emerald-500"/>
          <h2 className="font-display font-bold">Profile & Goals</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Field label="Name" value={profile.name} onChange={v=>setProfile({...profile, name: v})} placeholder="Your name"/>
          <Field label="Age" type="number" value={profile.age} onChange={v=>setProfile({...profile, age: v})} placeholder="e.g. 28"/>
          <Field label="Height (cm)" type="number" value={profile.height} onChange={v=>setProfile({...profile, height: v})} placeholder="e.g. 170"/>
          <Field label="Start Weight (kg)" type="number" value={profile.startWeight} onChange={v=>setProfile({...profile, startWeight: v})} placeholder="e.g. 80"/>
          <Field label="Goal Weight (kg)" type="number" value={profile.goalWeight} onChange={v=>setProfile({...profile, goalWeight: v})} placeholder="e.g. 70"/>
          <Field label="Goal Loss (kg)" type="number" value={profile.goalLoss} onChange={v=>setProfile({...profile, goalLoss: v})} placeholder="e.g. 10"/>
          <Field label="Daily Reminder Time" type="time" value={profile.reminder} onChange={v=>setProfile({...profile, reminder: v})}/>
          <div className="p-3 rounded-2xl bg-white/40 dark:bg-white/[0.04] border border-white/40 dark:border-white/10">
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">Reminders</div>
            <button onClick={() => setProfile({...profile, remindersOn: !profile.remindersOn})}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold ${profile.remindersOn ? 'bg-emerald-500 text-white' : 'btn-ghost'}`}>
              <Bell size={14}/> {profile.remindersOn ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        </div>
      </div>

      {/* Habits */}
      <div className="glass rounded-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold">Custom Habits</h2>
          <button onClick={() => setHabits(DEFAULT_HABITS)} className="btn-ghost text-sm inline-flex items-center gap-1"><RefreshCw size={14}/> Reset to default</button>
        </div>
        <div className="space-y-2">
          {habits.map(h => (
            <div key={h.id} className="flex items-center gap-3 p-3 rounded-2xl bg-white/40 dark:bg-white/[0.04] border border-white/40 dark:border-white/10">
              <span className="text-xl">{h.emoji}</span>
              <span className="flex-1 text-sm font-medium">{h.label}</span>
              <button onClick={() => removeHabit(h.id)} className="btn-ghost !p-2"><Trash2 size={14}/></button>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <input value={newHabit} onChange={e=>setNewHabit(e.target.value)} onKeyDown={e=>e.key==='Enter'&&addHabit()}
            placeholder="Add new habit (e.g. Skip rice at dinner)"
            className="flex-1 px-4 py-3 rounded-2xl bg-white/60 dark:bg-white/[0.05] border border-white/40 dark:border-white/10 outline-none text-sm"/>
          <button onClick={addHabit} className="btn-primary inline-flex items-center gap-2"><Plus size={16}/> Add</button>
        </div>
      </div>

      {/* Data */}
      <div className="glass rounded-3xl p-6">
        <h2 className="font-display font-bold mb-3">Data</h2>
        <div className="flex flex-wrap gap-2">
          <button onClick={onExport} className="btn-primary inline-flex items-center gap-2"><Download size={16}/> Export Progress as PDF</button>
          <button onClick={onReset} className="btn-ghost inline-flex items-center gap-2 text-rose-500"><Trash2 size={14}/> Clear all my data</button>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">All data is stored locally in your browser (no backend). Clearing browser data will remove it.</p>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <label className="p-3 rounded-2xl bg-white/40 dark:bg-white/[0.04] border border-white/40 dark:border-white/10 block">
      <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">{label}</div>
      <input
        type={type}
        value={value || ''}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent outline-none font-display font-bold"
      />
    </label>
  )
}
