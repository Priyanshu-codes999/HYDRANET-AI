import { Gauge, Sparkles, UserRound } from 'lucide-react'
import type { AppView } from './Sidebar'

interface BottomNavProps {
  activeView: AppView
  onChange: (view: AppView) => void
}

const items = [
  { id: 'dashboard' as const, label: 'Home', icon: Gauge },
  { id: 'insights' as const, label: 'AI', icon: Sparkles },
  { id: 'profile' as const, label: 'Profile', icon: UserRound },
]

export function BottomNav({ activeView, onChange }: BottomNavProps) {
  return (
    <div className="fixed inset-x-4 bottom-4 z-40 lg:hidden">
      <div className="grid grid-cols-3 rounded-[28px] border border-white/25 bg-slate-950/70 p-2 shadow-[0_30px_80px_rgba(15,23,42,0.35)] backdrop-blur-2xl">
        {items.map(({ id, label, icon: Icon }) => {
          const active = activeView === id
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className={`flex flex-col items-center gap-1 rounded-2xl px-3 py-2 text-xs transition ${
                active ? 'bg-white text-slate-900' : 'text-sky-100/75'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
