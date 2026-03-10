import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { useState } from 'react'
import type { Question } from '../data/questions'
import AnswerButton from './AnswerButton'
import IntelBox from './IntelBox'
import ProgressBar from './ProgressBar'

interface QuizScreenProps {
  questions: Question[]
  onFinish: (score: number) => void
}

export default function QuizScreen({ questions, onFinish }: QuizScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)

  const question = questions[currentIndex]
  const isRevealed = selectedAnswer !== null

  function handleAnswer(index: number) {
    if (isRevealed) return
    setSelectedAnswer(index)
    if (index === question.correctAnswer) {
      setScore((s) => s + 1)
    }
  }

  function handleNext() {
    const finalScore =
      currentIndex + 1 >= questions.length
        ? selectedAnswer === question.correctAnswer
          ? score
          : score
        : score

    if (currentIndex + 1 >= questions.length) {
      onFinish(finalScore)
    } else {
      setCurrentIndex((i) => i + 1)
      setSelectedAnswer(null)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex min-h-screen flex-col"
    >
      <ProgressBar current={currentIndex} total={questions.length} />

      <div
        className="flex items-center justify-between px-4 py-3 text-sm text-military-muted sm:px-6"
        style={{ textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}
      >
        <span>
          Вопрос {currentIndex + 1} / {questions.length}
        </span>
        <span>Счёт: {score}</span>
      </div>

      <div className="flex flex-1 items-start justify-center px-4 pb-8 sm:px-6">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={question.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <h2
                className="mb-6 font-serif text-lg leading-relaxed text-military-text sm:text-xl"
                style={{ textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}
              >
                {question.question}
              </h2>

              <div className="flex flex-col gap-2 sm:gap-3">
                {question.options.map((option, index) => (
                  <AnswerButton
                    key={index}
                    text={option}
                    index={index}
                    isSelected={selectedAnswer === index}
                    isCorrect={index === question.correctAnswer}
                    isRevealed={isRevealed}
                    onClick={() => handleAnswer(index)}
                  />
                ))}
              </div>

              {isRevealed && <IntelBox text={question.intel} />}

              {isRevealed && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-6 flex justify-end"
                >
                  <button
                    onClick={handleNext}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-military-olive-light bg-military-olive/80 px-6 py-3 text-military-text transition-colors hover:bg-military-olive"
                  >
                    {currentIndex + 1 >= questions.length ? 'Результаты' : 'Далее'}
                    <ChevronRight size={18} />
                  </button>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}
