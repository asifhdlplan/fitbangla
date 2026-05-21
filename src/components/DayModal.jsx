import { AnimatePresence, motion } from 'framer-motion'
import { X, Droplet, Footprints, Scale, Moon, NotebookPen, Plus, Minus, Pizza, Sparkles, Check } from 'lucide-react'
import { FOODS } from '../data/foods'
import { MOODS } from '../data/content'
import { blankDay, computeProgress } from '../utils'
import ProgressRing from './ProgressRing'

export default function DayModal({ open, dateKey, day, onClose, onChange, habits }) {
  const d = day || blankDay()

  const setField = (k, v) => onChange({ ...d, [k]: v })
  const toggleHabit = (id) => setField('habits', { ...(d.habits || {}), [id]: !d.habits?.[id] })
  const toggleFood = (id) => {
    const list = d.foods || []
    setField('foods', list.includes(id) ? list.filter(x => x !== id) : [...list, id])
  }

  const progress = computeProgress(d, habits.length)
  const totalCals = (d.foods || []).reduce((sum, fid) => sum + (FOODS.find(f => f.id === fid)?.calories || 0), 0)
  const prettyDate = dateKey ? new Date(dateKey).toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
  }) : ''

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className="relative w-full sm:max-w-4xl max-h-[92vh] glass rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-white/10 flex items-center gap-4">
              <ProgressRing value={progress} size={68} stroke={7} sub="Daily" gradientId="modal-pg" />
              <div className="flex-1 min-w-0">
                <div className="text-[11px] uppercase tracking-wider font-semibold text-emerald-600 dark:text-emerald-300">Daily Log</div>
                <h3 className="font-display font-bold text-lg sm:text-xl truncate">{prettyDate}</h3>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {totalCals} kcal logged · {d.foods?.length || 0} foods · {Object.values(d.habits || {}).filter(Boolean).length}/{habits.length} habits
                </div>
              </div>
              <button onClick={onClose} className="btn-ghost !p-2" aria-label="Close"><X size={18} /></button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
              {/* Quick metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Stepper label="Water" sub="glasses (250ml)" icon={<Droplet size={16} />} value={d.water} onChange={(v) => setField('water', Math.max(0, v))} step={1} max={20} accent="from-sky-400 to-cyan-500" />
                <Stepper label="Steps" sub="x100" icon={<Footprints size={16} />} value={Math.round((d.steps || 0) / 100)} onChange={(v) => setField('steps', Math.max(0, v * 100))} step={5} max={300} display={(v) => (v * 100).toLocaleString()} accent="from-violet-400 to-fuchsia-500" />
                <NumField label="Weight (kg)" icon={<Scale size={16} />} value={d.weight} onChange={(v) => setField('weight', v)} placeholder="e.g. 72.5" accent="from-emerald-400 to-teal-500" />
                <NumField label="Sleep (hrs)" icon={<Moon size={16} />} value={d.sleep} onChange={(v) => setField('sleep', v)} placeholder="e.g. 7.5" accent="from-indigo-400 to-purple-500" />
              </div>

              {/* Habits */}
              <section>
                <SectionTitle title="Habit Checklist" sub="Tap to mark complete" />
                <div className="grid sm:grid-cols-2 gap-2">
                  {habits.map(h => {
                    const done = !!d.habits?.[h.id]
                    return (
                      <button
                        key={h.id}
                        onClick={() => toggleHabit(h.id)}
                        className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition
                          ${done
                            ? 'bg-gradient-to-r from-emerald-400/15 to-cyan-400/10 border-emerald-400/40'
                            : 'bg-white/40 dark:bg-white/[0.03] border-white/40 dark:border-white/10 hover:border-emerald-400/30'}`}
                      >
                        <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition
                          ${done ? 'bg-emerald-500 border-emerald-500' : 'border-slate-400/40'}`}>
                          {done && <Check size={14} className="text-white" />}
                        </div>
                        <span className="text-xl">{h.emoji}</span>
                        <span className="text-sm font-medium flex-1">{h.label}</span>
                      </button>
                    )
                  })}
                </div>
              </section>

              {/* Foods */}
              <section>
                <SectionTitle title="Calorie-Friendly Meals" sub={`Total: ${totalCals} kcal`} />
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                  {FOODS.map(f => {
                    const sel = d.foods?.includes(f.id)
                    return (
                      <button
                        key={f.id}
                        onClick={() => toggleFood(f.id)}
                        className={`relative p-3 rounded-2xl border text-left transition overflow-hidden
                          ${sel ? 'border-emerald-400/50' : 'border-white/40 dark:border-white/10 hover:border-emerald-400/30'}
                        `}
                      >
                        <div className={`absolute inset-0 opacity-${sel ? '20' : '10'} bg-gradient-to-br ${f.color}`} />
                        <div className="relative">
                          <div className="flex items-center justify-between">
                            <span className="text-2xl">{f.emoji}</span>
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-white/80 dark:bg-black/30">{f.calories} kcal</span>
                          </div>
                          <div className="mt-2 text-xs font-semibold leading-tight">{f.name}</div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400">{f.bn}</div>
                          {sel && <div className="mt-1 chip !text-[10px] !py-0.5">Added</div>}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </section>

              {/* Mood + cheat + motivation */}
              <section className="grid sm:grid-cols-2 gap-4">
                <div>
                  <SectionTitle title="Mood" />
                  <div className="flex gap-2 flex-wrap">
                    {MOODS.map(m => {
                      const sel = d.mood === m.id
                      return (
                        <button
                          key={m.id}
                          onClick={() => setField('mood', sel ? null : m.id)}
                          className={`px-3 py-2 rounded-xl flex items-center gap-2 border transition
                            ${sel ? 'border-emerald-400/50 bg-emerald-400/10' : 'border-white/40 dark:border-white/10'}`}
                        >
                          <span className="text-lg">{m.emoji}</span>
                          <span className="text-xs font-medium">{m.label}</span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-4">
                    <SectionTitle title="Motivation level" sub={`${d.motivation}/10`} />
                    <input
                      type="range" min={0} max={10}
                      value={d.motivation} onChange={(e) => setField('motivation', +e.target.value)}
                      className="w-full accent-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <SectionTitle title="Extras" />
                  <button
                    onClick={() => setField('cheatMeal', !d.cheatMeal)}
                    className={`w-full p-3 rounded-2xl border flex items-center gap-3 transition
                      ${d.cheatMeal ? 'border-amber-400/50 bg-amber-400/10' : 'border-white/40 dark:border-white/10'}`}
                  >
                    <Pizza size={18} className="text-amber-500" />
                    <div className="text-left flex-1">
                      <div className="text-sm font-semibold">Cheat Meal</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">Mark if you had one today</div>
                    </div>
                    <div className={`w-10 h-6 rounded-full p-0.5 transition ${d.cheatMeal ? 'bg-amber-500' : 'bg-slate-400/40'}`}>
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform ${d.cheatMeal ? 'translate-x-4' : ''}`} />
                    </div>
                  </button>

                  <div className="mt-3 p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-400/20 flex items-start gap-3">
                    <Sparkles className="text-emerald-500 shrink-0" size={18} />
                    <div className="text-xs">
                      <div className="font-semibold text-emerald-700 dark:text-emerald-300">Daily Goal</div>
                      <div className="text-slate-600 dark:text-slate-300 mt-0.5">Hit at least 80% completion to keep your streak alive 🔥</div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Journal */}
              <section>
                <SectionTitle title="Notes / Journal" icon={<NotebookPen size={14} />} />
                <textarea
                  value={d.notes}
                  onChange={(e) => setField('notes', e.target.value)}
                  rows={4}
                  placeholder="How did your day feel? What worked? What didn't?"
                  className="w-full p-4 rounded-2xl bg-white/60 dark:bg-white/[0.04] border border-white/40 dark:border-white/10 outline-none focus:border-emerald-400/60 resize-none text-sm"
                />
              </section>
            </div>

            <div className="p-4 sm:p-5 border-t border-white/10 flex items-center justify-between gap-3">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Auto-saved to your device.
              </div>
              <button onClick={onClose} className="btn-primary">Done</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function SectionTitle({ title, sub, icon }) {
  return (
    <div className="flex items-end justify-between mb-3">
      <div className="flex items-center gap-2">
        {icon}
        <h4 className="font-display font-bold text-sm sm:text-base">{title}</h4>
      </div>
      {sub && <span className="text-xs text-slate-500 dark:text-slate-400">{sub}</span>}
    </div>
  )
}

function Stepper({ label, sub, icon, value, onChange, step = 1, max = 99, display, accent }) {
  return (
    <div className={`p-3 rounded-2xl border border-white/40 dark:border-white/10 bg-white/40 dark:bg-white/[0.03]`}>
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
        <span className={`w-6 h-6 rounded-lg bg-gradient-to-br ${accent} text-white flex items-center justify-center`}>{icon}</span>
        {label}
      </div>
      <div className="mt-2 flex items-center justify-between">
        <button onClick={() => onChange(value - step)} className="btn-ghost !p-1.5"><Minus size={14} /></button>
        <div className="font-display font-bold text-lg">{display ? display(value) : value}</div>
        <button onClick={() => onChange(Math.min(max, value + step))} className="btn-ghost !p-1.5"><Plus size={14} /></button>
      </div>
      {sub && <div className="text-[10px] text-slate-500 dark:text-slate-400 text-center mt-0.5">{sub}</div>}
    </div>
  )
}

function NumField({ label, icon, value, onChange, placeholder, accent }) {
  return (
    <div className={`p-3 rounded-2xl border border-white/40 dark:border-white/10 bg-white/40 dark:bg-white/[0.03]`}>
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
        <span className={`w-6 h-6 rounded-lg bg-gradient-to-br ${accent} text-white flex items-center justify-center`}>{icon}</span>
        {label}
      </div>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full bg-transparent outline-none font-display font-bold text-lg text-center"
      />
    </div>
  )
}
