import { Award, Flame, ShieldCheck, Star } from 'lucide-react'

const badges = [
  { icon: Flame, label: '7-Day Streak', tone: 'from-orange-300/30 to-rose-400/20' },
  { icon: ShieldCheck, label: '98% Goal Accuracy', tone: 'from-cyan-300/30 to-sky-400/20' },
  { icon: Award, label: 'Aqua Guardian', tone: 'from-violet-300/30 to-fuchsia-400/20' },
  { icon: Star, label: 'Early Hydrator', tone: 'from-emerald-300/30 to-cyan-400/20' },
]

export function BadgeStrip() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {badges.map(({ icon: Icon, label, tone }) => (
        <div key={label} className={`rounded-2xl border border-white/15 bg-gradient-to-br ${tone} p-4 text-white`}>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/14 p-2">
              <Icon className="h-5 w-5 text-cyan-100" />
            </div>
            <span className="text-sm font-medium">{label}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
