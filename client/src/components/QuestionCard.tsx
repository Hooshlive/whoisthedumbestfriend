import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Clock } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState, useEffect } from "react"

interface QuestionCardProps {
  question: string
  options: string[]
  timeLeft: number
  totalTime: number
  onAnswer: (answerIndex: number) => void
  selectedAnswer?: number
  correctAnswer?: number
  showResults: boolean
}

export function QuestionCard({
  question,
  options,
  timeLeft,
  totalTime,
  onAnswer,
  selectedAnswer,
  correctAnswer,
  showResults
}: QuestionCardProps) {
  const [animateTimer, setAnimateTimer] = useState(false)
  
  useEffect(() => {
    if (timeLeft <= 5 && timeLeft > 0) {
      setAnimateTimer(true)
    } else {
      setAnimateTimer(false)
    }
  }, [timeLeft])

  const timePercentage = (timeLeft / totalTime) * 100

  return (
    <Card className="w-full max-w-2xl mx-auto" data-testid="question-card">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3 mb-4">
          <Clock className={cn(
            "w-5 h-5",
            animateTimer ? "text-destructive animate-pulse" : "text-muted-foreground"
          )} />
          <div className="flex-1">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Time Remaining</span>
              <span className={cn(
                "text-sm font-mono font-bold",
                animateTimer && "text-destructive"
              )}>
                {timeLeft}s
              </span>
            </div>
            <Progress 
              value={timePercentage} 
              className={cn(
                "h-2",
                animateTimer && "animate-pulse"
              )}
            />
          </div>
        </div>
        
        <CardTitle className="font-display text-lg leading-relaxed">
          {question}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {options.map((option, index) => {
          const isSelected = selectedAnswer === index
          const isCorrect = showResults && correctAnswer === index
          const isIncorrect = showResults && isSelected && correctAnswer !== index
          
          return (
            <Button
              key={index}
              variant={isSelected ? "default" : "outline"}
              className={cn(
                "w-full p-4 h-auto text-left justify-start whitespace-normal",
                "transition-all duration-200",
                !showResults && "hover-elevate",
                isCorrect && "bg-primary border-primary text-primary-foreground",
                isIncorrect && "bg-destructive border-destructive text-destructive-foreground",
                showResults && !isCorrect && !isIncorrect && "opacity-50"
              )}
              onClick={() => !showResults && onAnswer(index)}
              disabled={showResults}
              data-testid={`answer-option-${index}`}
            >
              <div className="flex items-center gap-3 w-full">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0",
                  isSelected ? "bg-background/20" : "bg-muted"
                )}>
                  {String.fromCharCode(65 + index)}
                </div>
                <span className="text-sm leading-relaxed">{option}</span>
              </div>
            </Button>
          )
        })}
        
        {showResults && (
          <div className="pt-4 border-t">
            <div className="text-center text-sm text-muted-foreground">
              {selectedAnswer === correctAnswer ? (
                <span className="text-primary font-medium">Correct! +1 Charge</span>
              ) : (
                <span className="text-destructive font-medium">Incorrect - You can be attacked!</span>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}