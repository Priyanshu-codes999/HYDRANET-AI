import { motion } from 'framer-motion'

interface CircularProgressProps {
  value: number
  goal: number
}

export function CircularProgress({ value, goal }: CircularProgressProps) {
  const progress = Math.min((value / goal) * 100, 100)
  const radius = 92
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (progress / 100) * circumference

  return (
    <div className="relative flex h-60 w-60 items-center justify-center">
      <svg className="absolute h-full w-full -rotate-90" viewBox="0 0 220 220">
        <defs>
          <linearGradient id="waterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <circle cx="110" cy="110" r={radius} stroke="rgba(255,255,255,0.14)" strokeWidth="16" fill="transparent" />
        <motion.circle
          cx="110"
          cy="110"
          r={radius}
          stroke="url(#waterGradient)"
          strokeWidth="16"
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          style={{ filter: 'drop-shadow(0 0 16px rgba(56,189,248,0.45))' }}
        />
      </svg>

      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative flex h-44 w-44 flex-col items-center justify-center rounded-full border border-white/20 bg-white/10 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-2xl"
      >
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-100/70">Today</p>
        <h3 className="mt-3 text-5xl font-semibold text-white">{Math.round(progress)}%</h3>
        <p className="mt-2 text-sm text-sky-100/80">{value} / {goal} ml</p>
      </motion.div>
    </div>
  )
}
