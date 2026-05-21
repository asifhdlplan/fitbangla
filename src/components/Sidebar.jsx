import { motion } from 'framer-motion'
import { LayoutDashboard, CalendarDays, BarChart3, Utensils, Settings, Leaf, X } from 'lucide-react'

const links = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'foods', label: 'Foods', icon: Utensils },
  { id: 'settings', label: 'Settings', icon: Settings }
]

export default function Sidebar({ page, setPage, open, setOpen }) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setOpen(false)} />
      )}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 p-5 transition-transform duration-300
          ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div className="glass rounded-3xl h-full p-5 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg">
                <Leaf className="text-white" size={20} />
              </div>
              <div>
                <div className="font-display font-extrabold text-lg leading-tight">FitBangla</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Healthy Living Tracker</div>
              </div>
            </div>
            <button className="lg:hidden btn-ghost !p-2" onClick={() => setOpen(false)} aria-label="Close menu">
              <X size={18} />
            </button>
          </div>

          <nav className="flex-1 flex flex-col gap-1">
            {links.map((l) => {
              const Icon = l.icon
              const active = page === l.id
              return (
                <button
                  key={l.id}
                  onClick={() => { setPage(l.id); setOpen(false) }}
                  className={`relative flex items-center gap-3 px-4 py-3 rounded-2xl text-left font-medium transition
                    ${active ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-500/5'}`}
                >
                  {active && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-400/20 to-cyan-400/20 border border-emerald-400/30"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    />
                  )}
                  <Icon size={18} className="relative z-10" />
                  <span className="relative z-10">{l.label}</span>
                </button>
              )
            })}
          </nav>

          <div className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white">
            <div className="text-xs opacity-90">Today's tip</div>
            <div className="text-sm font-semibold mt-1">
              Replace 1 cup of rice with a bowl of mixed sabji 🥦
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
