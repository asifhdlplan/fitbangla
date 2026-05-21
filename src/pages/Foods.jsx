import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { FOODS, CATEGORIES } from '../data/foods'

export default function Foods() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')

  const items = useMemo(() => {
    return FOODS.filter(f => {
      const matchQ = !q || f.name.toLowerCase().includes(q.toLowerCase()) || f.bn.includes(q)
      const matchCat = cat === 'All' || f.category === cat
      return matchQ && matchCat
    })
  }, [q, cat])

  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-6">
        <div className="chip">Bangladeshi Diet</div>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl mt-2">Healthy Foods for Weight Loss</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Calorie-friendly local options with benefits to help you eat smart.</p>

        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/60 dark:bg-white/[0.05] border border-white/40 dark:border-white/10 flex-1">
            <Search size={16} className="text-slate-400"/>
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search foods (e.g. dal, ডাল)" className="bg-transparent outline-none text-sm flex-1"/>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map(c => (
              <button key={c} onClick={()=>setCat(c)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap ${cat===c ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white' : 'btn-ghost'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {items.map((f, i) => (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            whileHover={{ y: -4 }}
            className="glass rounded-3xl overflow-hidden relative"
          >
            <div className={`h-28 bg-gradient-to-br ${f.color} flex items-center justify-center text-6xl`}>
              {f.emoji}
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold leading-tight">{f.name}</h3>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{f.bn}</div>
                </div>
                <span className="chip whitespace-nowrap">{f.calories} kcal</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2">{f.benefits}</p>
              <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">
                #{f.category}
              </div>
            </div>
          </motion.div>
        ))}
        {items.length === 0 && (
          <div className="col-span-full glass rounded-3xl p-10 text-center text-slate-500 dark:text-slate-400">
            No foods matched your search.
          </div>
        )}
      </div>

      <div className="glass rounded-3xl p-6 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10">
        <h3 className="font-display font-bold text-lg">🍽️ Sample Bangladeshi Weight-Loss Day</h3>
        <div className="grid md:grid-cols-4 gap-3 mt-4 text-sm">
          <Meal title="Breakfast" items={['🥣 Oats with milk', '🥚 1 boiled egg', '🍵 Green tea']}/>
          <Meal title="Lunch" items={['🍚 ½ cup red rice', '🥦 Mixed sabji', '🐟 Grilled fish', '🥗 Salad']}/>
          <Meal title="Snack" items={['🥣 Chola', '🍎 1 fruit', '💧 Water']}/>
          <Meal title="Dinner" items={['🫓 1 atta roti', '🍲 Dal', '🥬 Shak', '🥛 Plain doi']}/>
        </div>
      </div>
    </div>
  )
}

function Meal({ title, items }) {
  return (
    <div className="p-4 rounded-2xl bg-white/50 dark:bg-white/[0.04] border border-white/40 dark:border-white/10">
      <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-300 uppercase tracking-wider">{title}</div>
      <ul className="mt-2 space-y-1">
        {items.map((it, i) => <li key={i}>{it}</li>)}
      </ul>
    </div>
  )
}
