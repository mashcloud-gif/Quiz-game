import { motion } from 'framer-motion'

interface ProgressBarProps {
  current: number
  total: number
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = ((current + 1) / total) * 100

  return (
    <div className="h-1 w-full bg-military-card-border">
      <motion.div
        className="h-full rounded-r-sm"
        style={{ background: 'linear-gradient(90deg, #4b5320, #7a8850)' }}
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      />
    </div>
  )
}
