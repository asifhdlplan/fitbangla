import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Leaf, ArrowRight, Check } from 'lucide-react'

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0)
  const [data, setData] = useState({ name: '', age: '', height: '', startWeight: '', goalWeight: '', goalLoss: 5, remindersOn: true, reminder: '08:00' })

  const next = () => {
    if (step < steps.length - 1) setStep(step + 1)
    else onComplete(data)
  }

  const steps = [
    {
      title: 'Welcome to FitBangla 🌿',
      sub: 'Your healthy living tracker built around Bangladeshi food habits.',
      content: (
        <div className="space-y-3">
          <Feature emoji="📅" title="Daily calendar tracking" desc="Log habits, meals, water & weight each day."/>
          <Feature emoji="🍚" title="Local food suggestions" desc="Healthy bhat, dal, fish, sabji — with calories."/>
          <Feature emoji="📈" title="Visual progress" desc="Charts, streaks, and achievement badges."/>
        </div>
      )
    },
    {
      title: 'What should we call you?',
      sub: 'Just so we can greet you properly.',
      content: (
        <Input label="Your name" value={data.name} onChange={v=>setData({...data, name: v})} placeholder="e.g. Rahim"/>
      )
    },
    {
      title: 'Tell us about yourself',
      sub: 'We use this only for BMI & goals.',
      content: (
        <div className="grid grid-cols-2 gap-3">
          <Input label="Age" type="number" value={data.age} onChange={v=>setData({...data, age: v})} placeholder="28"/>
          <Input label="Height (cm)" type="number" value={data.height} onChange={v=>setData({...data, height: v})} placeholder="170"/>
          <Input label="Current Weight (kg)" type="number" value={data.startWeight} onChange={v=>setData({...data, startWeight: v})} placeholder="80"/>
          <Input label="Goal Weight (kg)" type="number" value={data.goalWeight} onChange={v=>setData({...data, goalWeight: v})} placeholder="70"/>
        </div>
      )
    },
    {
      title: 'Set a daily reminder',
      sub: 'Pick a time to be nudged to log your day.',
      content: (
        <div className="grid grid-cols-2 gap-3">
          <Input label="Reminder time" type="time" value={data.reminder} onChange={v=>setData({...data, reminder: v})}/>
          <button onClick={() => setData({...data, remindersOn: !data.remindersOn})}
            className={`p-3 rounded-2xl border text-sm font-semibold ${data.remindersOn ? 'bg-emerald-500 text-white border-emerald-500' : 'btn-ghost'}`}>
            Reminders: {data.remindersOn ? 'On' : 'Off'}
          </button>
        </div>
      )
    }
  ]

  const s = steps[step]
  const goalLoss = (parseFloat(data.startWeight) - parseFloat(data.goalWeight)) || 5

  return (
    <div className="min-h-screen app-bg flex items-center justify-center p-4 sm:p-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl max-w-2xl w-full p-6 sm:p-10 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-gradient-to-br from-emerald-400/30 to-cyan-400/20 blur-3xl pointer-events-none"/>

        <div className="flex items-center gap-2 mb-6 relative">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg">
            <Leaf className="text-white" size={20}/>
          </div>
          <div className="font-display font-extrabold text-lg">FitBangla</div>
          <div className="ml-auto flex gap-1">
            {steps.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all ${i===step ? 'w-8 bg-emerald-500' : 'w-4 bg-slate-300 dark:bg-white/10'}`}/>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={step}
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl">{s.title}</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">{s.sub}</p>
            <div className="mt-6">{s.content}</div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between relative">
          <button onClick={() => setStep(Math.max(0, step - 1))} className="btn-ghost text-sm" disabled={step===0}>Back</button>
          <button
            onClick={() => {
              if (step === steps.length - 1) onComplete({ ...data, goalLoss })
              else next()
            }}
            className="btn-primary inline-flex items-center gap-2"
          >
            {step === steps.length - 1 ? <>Get Started <Check size={16}/></> : <>Continue <ArrowRight size={16}/></>}
          </button>
        </div>
      </motion.div>
    </div>
  )
}

function Feature({ emoji, title, desc }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-2xl bg-white/40 dark:bg-white/[0.04] border border-white/40 dark:border-white/10">
      <div className="text-2xl">{emoji}</div>
      <div>
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-slate-500 dark:text-slate-400">{desc}</div>
      </div>
    </div>
  )
}

function Input({ label, value, onChange, placeholder, type='text' }) {
  return (
    <label className="block p-3 rounded-2xl bg-white/60 dark:bg-white/[0.05] border border-white/40 dark:border-white/10">
      <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">{label}</div>
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        className="w-full bg-transparent outline-none font-display font-bold text-lg"/>
    </label>
  )
}
