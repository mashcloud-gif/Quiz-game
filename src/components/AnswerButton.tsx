import { motion } from 'framer-motion'

interface AnswerButtonProps {
  text: string
  index: number
  isSelected: boolean
  isCorrect: boolean
  isRevealed: boolean
  onClick: () => void
}

export default function AnswerButton({
  text,
  index,
  isSelected,
  isCorrect,
  isRevealed,
  onClick,
}: AnswerButtonProps) {
  let className =
    'w-full cursor-pointer rounded-lg border p-3 text-left font-serif text-sm transition-colors backdrop-blur-sm sm:p-4 sm:text-base '

  if (!isRevealed) {
    className +=
      'bg-military-card border-military-card-border text-military-gold hover:border-military-olive-light'
  } else if (isCorrect) {
    className += 'border-green-600 bg-green-900/80 text-green-300'
  } else if (isSelected) {
    className += 'border-red-600 bg-red-900/80 text-red-300'
  } else {
    className +=
      'border-military-card-border bg-military-card text-military-muted opacity-60'
  }

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      className={className}
      onClick={onClick}
      disabled={isRevealed}
    >
      {isRevealed && isCorrect && '✓ '}
      {isRevealed && isSelected && !isCorrect && '✗ '}
      {text}
    </motion.button>
  )
}
