import { motion } from 'framer-motion'
import { ChevronRight, Star } from 'lucide-react'

interface StartScreenProps {
  onStart: () => void
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
        className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-military-muted shadow-lg shadow-military-olive/30"
        style={{ background: 'linear-gradient(135deg, #4b5320, #6b7340)' }}
      >
        <Star size={36} className="text-military-gold" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-2 text-3xl font-bold text-military-gold sm:text-4xl"
        style={{ textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}
      >
        WWII Chronicles
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-6 text-lg text-military-muted"
      >
        Битва Умов
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mb-8 max-w-md text-sm leading-relaxed text-military-muted/80 sm:text-base"
        style={{ textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}
      >
        Проверь свои знания о ключевых событиях Второй мировой войны. 10 вопросов,
        одна попытка на каждый.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="flex cursor-pointer items-center gap-2 rounded-lg border border-military-olive-light px-8 py-4 text-base uppercase tracking-wider text-military-text shadow-lg shadow-military-olive/20"
        style={{ background: 'linear-gradient(135deg, #4b5320, #5a6330)' }}
      >
        <ChevronRight size={20} />
        Начать операцию
      </motion.button>
    </motion.div>
  )
}
