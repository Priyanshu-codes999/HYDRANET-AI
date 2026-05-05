import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

interface ToastProps {
  message: string
  visible: boolean
}

export function Toast({ message, visible }: ToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.96 }}
          className="fixed right-4 top-4 z-50 flex items-center gap-3 rounded-2xl border border-emerald-200/30 bg-emerald-400/15 px-4 py-3 text-white shadow-[0_24px_60px_rgba(16,185,129,0.25)] backdrop-blur-2xl"
        >
          <CheckCircle2 className="h-5 w-5 text-emerald-200" />
          <span className="text-sm font-medium">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
