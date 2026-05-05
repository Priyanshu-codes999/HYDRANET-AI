import { motion } from 'framer-motion'

export function MascotCard() {
  return (
    <div className="relative overflow-hidden rounded-[32px] border border-white/20 bg-gradient-to-br from-cyan-300/20 via-sky-400/12 to-blue-500/20 p-6 shadow-[0_20px_80px_rgba(14,165,233,0.15)] backdrop-blur-2xl">
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-200/20 blur-3xl" />
      <div className="flex items-center gap-5">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
          className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white/18"
        >
          <div className="absolute h-16 w-16 rounded-full bg-cyan-200/60 blur-md" />
          <div className="relative text-5xl">💧</div>
        </motion.div>
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-100/70">Mascot</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Aqua Buddy</h3>
          <p className="mt-2 text-sm leading-6 text-sky-100/80">Your cheerful hydration companion celebrates every sip and keeps your routine flowing.</p>
        </div>
      </div>
    </div>
  )
}
