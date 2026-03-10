import { AnimatePresence } from 'framer-motion'
import { useCallback, useState } from 'react'
import BackgroundVideo from './components/BackgroundVideo'
import QuizScreen from './components/QuizScreen'
import ResultScreen from './components/ResultScreen'
import StartScreen from './components/StartScreen'
import { getRandomQuestions } from './data/questions'
import type { Question } from './data/questions'

type GamePhase = 'start' | 'quiz' | 'result'

function App() {
  const [phase, setPhase] = useState<GamePhase>('start')
  const [questions, setQuestions] = useState<Question[]>([])
  const [finalScore, setFinalScore] = useState(0)

  const handleStart = useCallback(() => {
    setQuestions(getRandomQuestions(10))
    setPhase('quiz')
  }, [])

  const handleFinish = useCallback((score: number) => {
    setFinalScore(score)
    setPhase('result')
  }, [])

  const handleRestart = useCallback(() => {
    setQuestions(getRandomQuestions(10))
    setFinalScore(0)
    setPhase('start')
  }, [])

  return (
    <div className="relative min-h-screen">
      <BackgroundVideo />

      <AnimatePresence mode="wait">
        {phase === 'start' && <StartScreen key="start" onStart={handleStart} />}
        {phase === 'quiz' && (
          <QuizScreen key="quiz" questions={questions} onFinish={handleFinish} />
        )}
        {phase === 'result' && (
          <ResultScreen key="result" score={finalScore} total={10} onRestart={handleRestart} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
