export function LoadingSkeleton() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-6">
        <div className="h-36 animate-pulse rounded-[32px] bg-white/10" />
        <div className="h-72 animate-pulse rounded-[32px] bg-white/10" />
      </div>
      <div className="space-y-6">
        <div className="h-72 animate-pulse rounded-[32px] bg-white/10" />
        <div className="h-48 animate-pulse rounded-[32px] bg-white/10" />
      </div>
    </div>
  )
}
