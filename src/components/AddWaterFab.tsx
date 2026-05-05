import { AnimatePresence, motion } from 'framer-motion'
import { Droplets, Plus } from 'lucide-react'

interface AddWaterFabProps {
  open: boolean
  onToggle: () => void
  onAdd: (amount: number) => void
}

const quickAdds = [250, 500, 1000]

export function AddWaterFab({ open, onToggle, onAdd }: AddWaterFabProps) {
  return (
    <div className="fixed bottom-24 right-4 z-40 flex flex-col items-end gap-3 lg:bottom-8 lg:right-8">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            className="flex flex-col gap-3"
          >
            {quickAdds.map((amount, index) => (
              <motion.button
                key={amount}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onAdd(amount)}
                className="flex items-center gap-3 rounded-2xl border border-white/25 bg-white/14 px-4 py-3 text-sm font-medium text-white shadow-[0_20px_50px_rgba(14,165,233,0.22)] backdrop-blur-2xl hover:bg-white/20"
              >
                <Droplets className="h-4 w-4 text-cyan-200" />
                {amount >= 1000 ? `${amount / 1000}L` : `${amount}ml`}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.94 }}
        onClick={onToggle}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-blue-500 text-white shadow-[0_24px_60px_rgba(14,165,233,0.45)]"
      >
        <Plus className={`h-7 w-7 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
      </motion.button>
    </div>
  )
}
