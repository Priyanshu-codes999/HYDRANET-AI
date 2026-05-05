import { CloudDrizzle } from 'lucide-react'

export function EmptyState() {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center rounded-[32px] border border-dashed border-white/20 bg-white/6 p-8 text-center">
      <div className="mb-4 rounded-full bg-white/10 p-4 text-cyan-200">
        <CloudDrizzle className="h-8 w-8" />
      </div>
      <h3 className="text-xl font-semibold text-white">No hydration logs yet</h3>
      <p className="mt-2 max-w-sm text-sm text-sky-100/75">Start tracking your first glass to unlock AI forecasts, streaks, and your hydration score.</p>
    </div>
  )
}
