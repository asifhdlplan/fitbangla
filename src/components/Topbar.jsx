import { Bell, Menu, Moon, Sun, Search, Download } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export default function Topbar({ profile, onMenu, onExport }) {
  const { theme, toggle } = useTheme()
  return (
    <header className="sticky top-0 z-30 px-4 sm:px-6 pt-4">
      <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3">
        <button className="lg:hidden btn-ghost !p-2" onClick={onMenu} aria-label="Open menu">
          <Menu size={18} />
        </button>

        <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-500/5 dark:bg-white/5 flex-1 max-w-md">
          <Search size={16} className="text-slate-400" />
          <input
            placeholder="Search foods, habits, notes..."
            className="bg-transparent outline-none text-sm flex-1 placeholder:text-slate-400"
          />
        </div>

        <div className="flex-1 sm:hidden" />

        <div className="flex items-center gap-2">
          <button onClick={onExport} className="btn-ghost hidden sm:inline-flex items-center gap-2 text-sm">
            <Download size={16} /> Export PDF
          </button>
          <button onClick={toggle} className="btn-ghost !p-2" aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="btn-ghost !p-2 relative" aria-label="Notifications">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full" />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 text-white flex items-center justify-center font-bold">
            {(profile?.name || 'U').slice(0, 1).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  )
}
