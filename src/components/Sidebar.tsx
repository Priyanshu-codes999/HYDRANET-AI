import { Droplets, Gauge, Sparkles, Trophy, UserRound } from 'lucide-react'
import { motion } from 'framer-motion'

export type AppView = 'dashboard' | 'insights' | 'profile'

interface SidebarProps {
  activeView: AppView
  onChange: (view: AppView) => void
}

const navItems = [
  { id: 'dashboard' as const, label: 'Dashboard', icon: Gauge },
  { id: 'insights' as const, label: 'Insights', icon: Sparkles },
  { id: 'profile' as const, label: 'Profile', icon: UserRound },
]

export function Sidebar({ activeView, onChange }: SidebarProps) {
  return (
    <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:rounded-[32px] lg:border lg:border-white/20 lg:bg-white/10 lg:p-6 lg:backdrop-blur-2xl">
      <div className="flex items-center gap-4 rounded-3xl bg-white/10 p-4 shadow-[0_20px_60px_rgba(15,23,42,0.12)]">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 via-sky-400 to-blue-500 text-white shadow-lg shadow-cyan-500/30">
          <Droplets className="h-7 w-7" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-sky-100/70">AUTO Hydrate ML</p>
          <h1 className="text-xl font-semibold text-white">Hydration OS</h1>
        </div>
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-3">
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = activeView === id
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className={`group relative overflow-hidden rounded-2xl px-4 py-3 text-left transition-all duration-300 ${
                active
                  ? 'bg-white text-slate-900 shadow-[0_20px_50px_rgba(255,255,255,0.18)]'
                  : 'bg-white/5 text-sky-50 hover:bg-white/12'
              }`}
            >
              <motion.div
                layoutId="active-nav"
                className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-100/80 to-white/90 ${active ? 'opacity-100' : 'opacity-0'}`}
              />
              <div className="relative flex items-center gap-3">
                <Icon className={`h-5 w-5 ${active ? 'text-sky-500' : 'text-cyan-200'}`} />
                <span className="font-medium">{label}</span>
              </div>
            </button>
          )
        })}
      </nav>

      <div className="rounded-3xl border border-cyan-200/20 bg-gradient-to-br from-cyan-300/20 to-blue-500/20 p-5 text-white">
        <div className="mb-3 flex items-center gap-2 text-cyan-100">
          <Trophy className="h-5 w-5" />
          <span className="text-sm font-medium">Hydration Quest</span>
        </div>
        <p className="text-3xl font-semibold">7 days</p>
        <p className="mt-2 text-sm text-sky-100/80">Keep your streak alive to unlock the Aqua Guardian badge.</p>
      </div>
    </aside>
  )
}
