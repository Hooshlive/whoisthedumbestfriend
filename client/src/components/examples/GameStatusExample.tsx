import { GameStatus } from '../GameStatus'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function GameStatusExample() {
  const [phase, setPhase] = useState<'lobby' | 'question' | 'attacking' | 'results' | 'ended'>('lobby')
  const [playersAlive, setPlayersAlive] = useState(8)
  
  const phases: Array<'lobby' | 'question' | 'attacking' | 'results' | 'ended'> = [
    'lobby', 'question', 'attacking', 'results', 'ended'
  ]
  
  const nextPhase = () => {
    const currentIndex = phases.indexOf(phase)
    const nextIndex = (currentIndex + 1) % phases.length
    setPhase(phases[nextIndex])
    
    if (phases[nextIndex] === 'ended') {
      setPlayersAlive(1)
    }
  }
  
  const resetDemo = () => {
    setPhase('lobby')
    setPlayersAlive(8)
  }

  return (
    <div className="p-6 bg-background space-y-6">
      <GameStatus
        phase={phase}
        playersTotal={10}
        playersAlive={playersAlive}
        roomCode="ABC123"
        roundNumber={3}
        winner={phase === 'ended' ? 'Alice' : undefined}
        dumbest={phase === 'ended' ? 'Bob' : undefined}
        smartest={phase === 'ended' ? 'Alice' : undefined}
      />
      
      <div className="flex gap-2 justify-center">
        <Button onClick={nextPhase} variant="outline">
          Next Phase
        </Button>
        <Button onClick={resetDemo} variant="outline">
          Reset
        </Button>
      </div>
    </div>
  )
}