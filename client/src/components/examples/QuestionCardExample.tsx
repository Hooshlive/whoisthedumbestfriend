import { QuestionCard } from '../QuestionCard'
import { useState } from 'react'

export default function QuestionCardExample() {
  const [selectedAnswer, setSelectedAnswer] = useState<number | undefined>()
  const [showResults, setShowResults] = useState(false)
  const [timeLeft, setTimeLeft] = useState(15)
  
  const handleAnswer = (index: number) => {
    console.log('Answer selected:', index)
    setSelectedAnswer(index)
    setTimeout(() => setShowResults(true), 500)
  }
  
  const resetDemo = () => {
    setSelectedAnswer(undefined)
    setShowResults(false)
    setTimeLeft(15)
  }

  return (
    <div className="p-6 bg-background min-h-screen flex flex-col items-center justify-center">
      <div className="w-full max-w-4xl space-y-6">
        <QuestionCard
          question="Which planet is known as the 'Red Planet' due to its reddish appearance?"
          options={[
            "Venus",
            "Mars", 
            "Jupiter",
            "Saturn"
          ]}
          timeLeft={timeLeft}
          totalTime={30}
          onAnswer={handleAnswer}
          selectedAnswer={selectedAnswer}
          correctAnswer={1}
          showResults={showResults}
        />
        
        <div className="flex justify-center">
          <button 
            onClick={resetDemo}
            className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover-elevate"
          >
            Reset Demo
          </button>
        </div>
      </div>
    </div>
  )
}