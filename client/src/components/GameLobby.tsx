import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PlayerCard } from "./PlayerCard"
import { QuestionCard } from "./QuestionCard"
import { GameStatus } from "./GameStatus"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Users, Play, RotateCcw, Share2 } from "lucide-react"

type GamePhase = "lobby" | "question" | "attacking" | "results" | "ended"

interface Player {
  id: string
  name: string
  health: number
  maxHealth: number
  points: number
  isEliminated: boolean
  lastAnswerCorrect?: boolean
  isBeingAttacked?: boolean
  attackerId?: string
  animationState?: 'idle' | 'attacking' | 'hit' | 'eliminated'
  attackType?: 'tomato' | 'fart'
  hitByAttackType?: 'tomato' | 'fart'
  showImpact?: boolean
}

interface GameLogEntry {
  id: string
  message: string
  timestamp: number
  type: 'answer' | 'attack' | 'elimination'
}

interface GameLobbyProps {
  roomCode?: string
  currentPlayerId?: string
}

export function GameLobby({ roomCode = "ABC123", currentPlayerId = "player1" }: GameLobbyProps) {
  const [phase, setPhase] = useState<GamePhase>("lobby")
  const [playerName, setPlayerName] = useState("")
  const [isJoined, setIsJoined] = useState(true) // Set to true to skip join screen for demo
  const [roundNumber, setRoundNumber] = useState(1)
  const [timeLeft, setTimeLeft] = useState(30)
  const [selectedAnswer, setSelectedAnswer] = useState<number | undefined>()
  const [showResults, setShowResults] = useState(false)
  const [attackAnimations, setAttackAnimations] = useState<Record<string, boolean>>({})
  const [playersAnswered, setPlayersAnswered] = useState<Set<string>>(new Set())
  const [isTimerActive, setIsTimerActive] = useState(false)
  const [simulationTimeouts, setSimulationTimeouts] = useState<NodeJS.Timeout[]>([])
  
  // Game log for tracking actions
  const [gameLog, setGameLog] = useState<GameLogEntry[]>([])
  
  // Mock players data - todo: remove mock functionality
  const [players, setPlayers] = useState<Player[]>([
    { id: "player1", name: "You", health: 85, maxHealth: 100, points: 20, isEliminated: false, lastAnswerCorrect: true },
    { id: "player2", name: "Alice", health: 60, maxHealth: 100, points: 10, isEliminated: false, lastAnswerCorrect: false },
    { id: "player3", name: "Bob", health: 90, maxHealth: 100, points: 30, isEliminated: false, lastAnswerCorrect: true },
    { id: "player4", name: "Charlie", health: 25, maxHealth: 100, points: 0, isEliminated: false, lastAnswerCorrect: false },
    { id: "player5", name: "Diana", health: 75, maxHealth: 100, points: 10, isEliminated: false, lastAnswerCorrect: true },
    { id: "player6", name: "Frank", health: 45, maxHealth: 100, points: 5, isEliminated: false, lastAnswerCorrect: false },
    { id: "player7", name: "Grace", health: 80, maxHealth: 100, points: 20, isEliminated: false, lastAnswerCorrect: true },
    { id: "player8", name: "Henry", health: 30, maxHealth: 100, points: 0, isEliminated: false, lastAnswerCorrect: false },
    { id: "player9", name: "Ivy", health: 95, maxHealth: 100, points: 30, isEliminated: false, lastAnswerCorrect: true },
    { id: "player10", name: "Jack", health: 0, maxHealth: 100, points: 0, isEliminated: true, lastAnswerCorrect: false },
  ])
  
  // Mock question data - todo: remove mock functionality
  const currentQuestion = {
    question: "Which programming language was created by Brendan Eich in 1995?",
    options: ["Python", "JavaScript", "Java", "C++"],
    correctAnswer: 1
  }

  const activePlayers = players.filter(p => !p.isEliminated)
  const canAttackPlayers = phase === "attacking" ? players.filter(p => 
    !p.isEliminated && 
    p.id !== currentPlayerId && 
    p.lastAnswerCorrect === false
  ) : []
  
  // Helper function to add game log entries
  const addGameLog = (message: string, type: GameLogEntry['type']) => {
    const entry: GameLogEntry = {
      id: `${Date.now()}-${Math.random()}`,
      message,
      timestamp: Date.now(),
      type
    }
    setGameLog(prev => [...prev, entry].slice(-10)) // Keep last 10 entries
  }

  const handleJoinGame = () => {
    if (playerName.trim()) {
      setIsJoined(true)
      console.log('Joined game with name:', playerName)
    }
  }

  const handleStartGame = () => {
    console.log('Starting game...')
    clearSimulationTimeouts()
    setPhase("question")
    setTimeLeft(30)
    setIsTimerActive(true)
    setPlayersAnswered(new Set())
  }

  const handleAnswer = (answerIndex: number) => {
    console.log('Answer selected:', answerIndex)
    setSelectedAnswer(answerIndex)
    
    // Mark current player as answered
    setPlayersAnswered(prev => new Set(Array.from(prev).concat(currentPlayerId)))
    
    // Simulate showing results immediately
    setShowResults(true)
    const isCorrect = answerIndex === currentQuestion.correctAnswer
    
    // Update player points and last answer status for current player
    setPlayers(prev => prev.map(p => {
      if (p.id === currentPlayerId) {
        const pointsGained = isCorrect ? 10 : 0
        if (isCorrect) {
          addGameLog(`${p.name} got it right! +${pointsGained} points`, 'answer')
        } else {
          addGameLog(`${p.name} got it wrong!`, 'answer')
        }
        return {
          ...p,
          points: p.points + pointsGained,
          lastAnswerCorrect: isCorrect
        }
      }
      return p
    }))
    
    // Simulate other players answering over time
    simulateOtherPlayersAnswering()
  }
  
  const simulateOtherPlayersAnswering = () => {
    const activePlayers = players.filter(p => !p.isEliminated && p.id !== currentPlayerId)
    const newTimeouts: NodeJS.Timeout[] = []
    
    activePlayers.forEach((player, index) => {
      // Simulate players answering at random intervals
      const timeout = setTimeout(() => {
        const otherPlayerCorrect = Math.random() > 0.4 // 60% chance of correct answer
        const pointsGained = otherPlayerCorrect ? 10 : 0
        
        if (otherPlayerCorrect) {
          addGameLog(`${player.name} got it right! +${pointsGained} points`, 'answer')
        } else {
          addGameLog(`${player.name} got it wrong!`, 'answer')
        }
        
        setPlayers(prev => prev.map(p => {
          if (p.id === player.id) {
            return {
              ...p,
              points: p.points + pointsGained,
              lastAnswerCorrect: otherPlayerCorrect
            }
          }
          return p
        }))
        
        // Mark this player as answered
        setPlayersAnswered(prev => new Set(Array.from(prev).concat(player.id)))
      }, Math.random() * 15000) // Random delay up to 15 seconds
      
      newTimeouts.push(timeout)
    })
    
    setSimulationTimeouts(prev => [...prev, ...newTimeouts])
  }
  
  const clearSimulationTimeouts = () => {
    simulationTimeouts.forEach(timeout => clearTimeout(timeout))
    setSimulationTimeouts([])
  }

  const handleAttack = (targetId: string, attackType: 'tomato' | 'fart') => {
    const attackCost = 10 // Both attacks cost 10 points
    const currentPlayer = players.find(p => p.id === currentPlayerId)
    const targetPlayer = players.find(p => p.id === targetId)
    
    if (!currentPlayer || !targetPlayer || currentPlayer.points < attackCost) return
    
    console.log(`Attacking ${targetPlayer.name} with ${attackType} attack`)
    addGameLog(`${currentPlayer.name} attacks ${targetPlayer.name} with ${attackType}!`, 'attack')
    
    // Set up attack animation and deduct points immediately
    setPlayers(prev => prev.map(p => {
      if (p.id === currentPlayerId) {
        return { 
          ...p, 
          points: p.points - attackCost,
          animationState: 'attacking' as const,
          attackType
        }
      }
      if (p.id === targetId) {
        return { 
          ...p, 
          isBeingAttacked: true,
          attackerId: currentPlayerId,
          hitByAttackType: attackType,
          showImpact: true
        }
      }
      return p
    }))
    
    // Apply damage after animation delay
    const damageDelay = attackType === 'tomato' ? 1200 : 1500
    const damage = 10 // Both attacks deal 10 damage
    
    setTimeout(() => {
      setPlayers(prev => prev.map(p => {
        if (p.id === targetId) {
          const newHealth = Math.max(0, p.health - damage)
          if (newHealth === 0) {
            addGameLog(`${p.name} has been eliminated!`, 'elimination')
          }
          return { 
            ...p, 
            health: newHealth,
            isEliminated: newHealth === 0,
            isBeingAttacked: false,
            attackerId: undefined,
            hitByAttackType: undefined,
            showImpact: false
          }
        }
        if (p.id === currentPlayerId) {
          return {
            ...p,
            animationState: 'idle' as const,
            attackType: undefined
          }
        }
        return p
      }))
    }, damageDelay)
  }

  const handleNextRound = () => {
    console.log('Next round starting...')
    clearSimulationTimeouts()
    addGameLog(`Round ${roundNumber + 1} starting!`, 'answer')
    setRoundNumber(prev => prev + 1)
    setPhase("question")
    setSelectedAnswer(undefined)
    setShowResults(false)
    setTimeLeft(30)
    setIsTimerActive(true)
    setPlayersAnswered(new Set())
    
    // Reset last answer status
    setPlayers(prev => prev.map(p => ({
      ...p,
      lastAnswerCorrect: undefined
    })))
  }

  const handleRematch = () => {
    console.log('Starting rematch...')
    setPhase("lobby")
    setRoundNumber(1)
    setSelectedAnswer(undefined)
    setShowResults(false)
    setTimeLeft(30)
    
    // Reset all players
    setPlayers(prev => prev.map(p => ({
      ...p,
      health: 100,
      points: 0,
      isEliminated: false,
      lastAnswerCorrect: undefined
    })))
  }

  const copyRoomCode = () => {
    navigator.clipboard.writeText(roomCode)
    console.log('Room code copied:', roomCode)
  }

  const handleAnimationComplete = (playerId: string) => {
    setPlayers(prev => prev.map(p => {
      if (p.id === playerId) {
        return {
          ...p,
          animationState: 'idle' as const,
          isBeingAttacked: false,
          attackerId: undefined,
          attackType: undefined
        }
      }
      return p
    }))
  }

  // Timer countdown effect
  useEffect(() => {
    if (isTimerActive && phase === "question" && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(prev => prev - 1)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [isTimerActive, phase, timeLeft])
  
  // Check if should move to attack phase
  useEffect(() => {
    if (phase === "question" && isTimerActive) {
      const allActivePlayers = players.filter(p => !p.isEliminated)
      const allAnswered = allActivePlayers.every(p => playersAnswered.has(p.id))
      
      if (allAnswered || timeLeft === 0) {
        console.log('Moving to attack phase:', allAnswered ? 'All answered' : 'Time expired')
        setIsTimerActive(false)
        setPhase("attacking")
      }
    } else if (phase !== "question") {
      // Stop timer when not in question phase
      setIsTimerActive(false)
    }
  }, [phase, playersAnswered, timeLeft, players, isTimerActive])
  
  // Check for game end conditions
  useEffect(() => {
    if (activePlayers.length === 1 && phase !== "lobby" && phase !== "ended") {
      setPhase("ended")
    }
  }, [activePlayers.length, phase])

  // Join screen
  if (!isJoined) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="font-display text-2xl">Join Trivia Battle</CardTitle>
            <p className="text-muted-foreground">Room Code: <span className="font-display font-bold text-primary">#{roomCode}</span></p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="playerName">Your Name</Label>
              <Input
                id="playerName"
                type="text"
                placeholder="Enter your name"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleJoinGame()}
                data-testid="input-player-name"
              />
            </div>
            <Button 
              onClick={handleJoinGame}
              className="w-full"
              disabled={!playerName.trim()}
              data-testid="button-join-game"
            >
              <Users className="w-4 h-4 mr-2" />
              Join Game
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Split players into two teams for layout
  const leftPlayers = players.slice(0, 5)
  const rightPlayers = players.slice(5, 10)

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto h-full">
        {/* Game Status Header */}
        <div className="mb-6">
          <GameStatus
            phase={phase}
            playersTotal={players.length}
            playersAlive={activePlayers.length}
            roomCode={roomCode}
            roundNumber={roundNumber}
            smartest={phase === "ended" ? activePlayers[0]?.name : undefined}
            dumbest={phase === "ended" ? players.find(p => p.isEliminated)?.name : undefined}
          />
        </div>

        {/* Game Action Log */}
        {gameLog.length > 0 && (
          <Card className="mb-6">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-display">Game Events</CardTitle>
            </CardHeader>
            <CardContent className="max-h-32 overflow-y-auto">
              <div className="space-y-1">
                {gameLog.slice(-5).map((entry) => (
                  <div key={entry.id} className={cn(
                    "text-sm px-2 py-1 rounded",
                    entry.type === 'answer' && "bg-muted/50",
                    entry.type === 'attack' && "bg-destructive/10 text-destructive",
                    entry.type === 'elimination' && "bg-accent/20 font-medium"
                  )}>
                    {entry.message}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main Game Layout: Players on sides, game board in center */}
        <div className="grid grid-cols-12 gap-6 min-h-[600px]">
          {/* Left Team (5 players) */}
          <div className="col-span-3 space-y-4">
            <div className="text-center mb-4">
              <h3 className="font-display text-lg font-bold text-primary">Team Alpha</h3>
            </div>
            {leftPlayers.map((player) => (
              <PlayerCard
                key={player.id}
                id={player.id}
                name={player.name}
                health={player.health}
                maxHealth={player.maxHealth}
                points={player.points}
                isEliminated={player.isEliminated}
                isCurrentPlayer={player.id === currentPlayerId}
                canBeAttacked={canAttackPlayers.some(p => p.id === player.id)}
                teamSide="left"
                animationState={player.animationState}
                attackType={player.attackType}
                isBeingAttacked={player.isBeingAttacked}
                attackerId={player.attackerId}
                hitByAttackType={player.hitByAttackType}
                showImpact={player.showImpact}
                onAttack={(attackType) => handleAttack(player.id, attackType)}
                onAnimationComplete={() => handleAnimationComplete(player.id)}
              />
            ))}
          </div>

          {/* Center Game Board */}
          <div className="col-span-6 flex flex-col justify-center">
            {/* Phase-specific content */}
            {phase === "lobby" && (
              <Card className="h-full flex flex-col justify-center">
                <CardHeader className="text-center">
                  <CardTitle className="font-display text-3xl mb-4">Trivia Battle Arena</CardTitle>
                  <p className="text-muted-foreground text-lg mb-6">
                    Waiting for players... Need at least 2 players to start.
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Button onClick={copyRoomCode} variant="outline" size="lg">
                      <Share2 className="w-5 h-5 mr-2" />
                      Share Code
                    </Button>
                    <Button onClick={handleStartGame} disabled={activePlayers.length < 2} size="lg" data-testid="button-start-game">
                      <Play className="w-5 h-5 mr-2" />
                      Start Battle
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            )}

            {phase === "question" && (
              <div className="flex justify-center">
                <QuestionCard
                  question={currentQuestion.question}
                  options={currentQuestion.options}
                  timeLeft={timeLeft}
                  totalTime={30}
                  onAnswer={handleAnswer}
                  selectedAnswer={selectedAnswer}
                  correctAnswer={currentQuestion.correctAnswer}
                  showResults={showResults}
                />
              </div>
            )}

            {phase === "attacking" && (
              <Card className="h-full flex flex-col justify-center">
                <CardHeader className="text-center">
                  <CardTitle className="font-display text-3xl mb-4">⚔️ Attack Phase ⚔️</CardTitle>
                  <p className="text-lg text-muted-foreground mb-6">
                    Buy attacks with your points to damage opponents!
                  </p>
                  <div className="flex justify-center gap-4 mb-6">
                    <Badge variant="outline" className="font-display text-lg p-3">
                      Your Points: {players.find(p => p.id === currentPlayerId)?.points || 0}
                    </Badge>
                  </div>
                  {/* Attack Purchase Options */}
                  <div className="flex justify-center gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-sm text-muted-foreground mb-1">Tomato Attack</div>
                      <div className="text-xs text-muted-foreground">10 points • 10 damage</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-muted-foreground mb-1">Fart Attack</div>
                      <div className="text-xs text-muted-foreground">10 points • 10 damage</div>
                    </div>
                  </div>
                  <Button onClick={handleNextRound} size="lg" data-testid="button-next-round">
                    Next Round
                  </Button>
                </CardHeader>
              </Card>
            )}

            {phase === "ended" && (
              <Card className="h-full flex flex-col justify-center">
                <CardHeader className="text-center">
                  <CardTitle className="font-display text-4xl mb-4">🏆 Victory! 🏆</CardTitle>
                  <p className="text-lg text-muted-foreground mb-6">
                    {activePlayers.length > 0 ? `${activePlayers[0].name} is the Smartest Friend!` : "Game ended"}
                  </p>
                  <Button onClick={handleRematch} size="lg" data-testid="button-rematch">
                    <RotateCcw className="w-5 h-5 mr-2" />
                    Rematch
                  </Button>
                </CardHeader>
              </Card>
            )}
          </div>

          {/* Right Team (5 players) */}
          <div className="col-span-3 space-y-4">
            <div className="text-center mb-4">
              <h3 className="font-display text-lg font-bold text-primary">Team Beta</h3>
            </div>
            {rightPlayers.map((player) => (
              <PlayerCard
                key={player.id}
                id={player.id}
                name={player.name}
                health={player.health}
                maxHealth={player.maxHealth}
                points={player.points}
                isEliminated={player.isEliminated}
                isCurrentPlayer={player.id === currentPlayerId}
                canBeAttacked={canAttackPlayers.some(p => p.id === player.id)}
                teamSide="right"
                animationState={player.animationState}
                attackType={player.attackType}
                isBeingAttacked={player.isBeingAttacked}
                attackerId={player.attackerId}
                hitByAttackType={player.hitByAttackType}
                showImpact={player.showImpact}
                onAttack={(attackType) => handleAttack(player.id, attackType)}
                onAnimationComplete={() => handleAnimationComplete(player.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}