import { motion } from 'framer-motion'
import { Award, RotateCcw, Shield, Star, Trophy } from 'lucide-react'

interface ResultScreenProps {
  score: number
  total: number
  onRestart: () => void
}

function getRank(score: number) {
  if (score <= 3)
    return { title: 'Рядовой', description: 'Нужно подтянуть матчасть!', icon: Shield }
  if (score <= 6) return { title: 'Сержант', description: 'Неплохие знания!', icon: Award }
  if (score <= 9) return { title: 'Капитан', description: 'Отличный тактик!', icon: Star }
  return { title: 'Маршал Победы', description: 'Исторический гений!', icon: Trophy }
}

export default function ResultScreen({ score, total, onRestart }: ResultScreenProps) {
  const rank = getRank(score)
  const RankIcon = rank.icon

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
        transition={{ type: 'spring', stiffness: 150, damping: 12, delay: 0.2 }}
        className="mb-5 flex h-24 w-24 items-center justify-center rounded-full border-[3px] border-military-gold"
        style={{
          background: 'linear-gradient(135deg, #8a7830, #c8b060)',
          boxShadow: '0 0 40px rgba(200, 184, 136, 0.3)',
        }}
      >
        <RankIcon size={44} className="text-military-dark" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-2 text-2xl font-bold text-military-gold sm:text-3xl"
        style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}
      >
        {rank.title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-2 text-lg text-military-muted"
      >
        {score} / {total} правильных
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mb-8 text-sm text-military-muted/70"
      >
        {rank.description}
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onRestart}
        className="flex cursor-pointer items-center gap-2 rounded-lg border border-military-olive bg-military-olive/20 px-7 py-3 text-military-gold backdrop-blur-sm transition-colors hover:bg-military-olive/40"
      >
        <RotateCcw size={18} />
        Пройти снова
      </motion.button>
    </motion.div>
  )
}
