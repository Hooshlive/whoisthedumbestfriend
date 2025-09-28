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
  charges: number
  isEliminated: boolean
  lastAnswerCorrect?: boolean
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
  
  // Mock players data - todo: remove mock functionality
  const [players, setPlayers] = useState<Player[]>([
    { id: "player1", name: "You", health: 85, maxHealth: 100, charges: 2, isEliminated: false, lastAnswerCorrect: true },
    { id: "player2", name: "Alice", health: 60, maxHealth: 100, charges: 1, isEliminated: false, lastAnswerCorrect: false },
    { id: "player3", name: "Bob", health: 90, maxHealth: 100, charges: 3, isEliminated: false, lastAnswerCorrect: true },
    { id: "player4", name: "Charlie", health: 25, maxHealth: 100, charges: 0, isEliminated: false, lastAnswerCorrect: false },
    { id: "player5", name: "Diana", health: 75, maxHealth: 100, charges: 1, isEliminated: false, lastAnswerCorrect: true },
    { id: "player6", name: "Frank", health: 45, maxHealth: 100, charges: 1, isEliminated: false, lastAnswerCorrect: false },
    { id: "player7", name: "Grace", health: 80, maxHealth: 100, charges: 2, isEliminated: false, lastAnswerCorrect: true },
    { id: "player8", name: "Henry", health: 30, maxHealth: 100, charges: 0, isEliminated: false, lastAnswerCorrect: false },
    { id: "player9", name: "Ivy", health: 95, maxHealth: 100, charges: 3, isEliminated: false, lastAnswerCorrect: true },
    { id: "player10", name: "Jack", health: 0, maxHealth: 100, charges: 0, isEliminated: true, lastAnswerCorrect: false },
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

  const handleJoinGame = () => {
    if (playerName.trim()) {
      setIsJoined(true)
      console.log('Joined game with name:', playerName)
    }
  }

  const handleStartGame = () => {
    console.log('Starting game...')
    setPhase("question")
    setTimeLeft(30)
  }

  const handleAnswer = (answerIndex: number) => {
    console.log('Answer selected:', answerIndex)
    setSelectedAnswer(answerIndex)
    
    // Simulate showing results
    setTimeout(() => {
      setShowResults(true)
      const isCorrect = answerIndex === currentQuestion.correctAnswer
      
      // Update player charges and last answer status
      setPlayers(prev => prev.map(p => {
        if (p.id === currentPlayerId) {
          return {
            ...p,
            charges: isCorrect ? p.charges + 1 : p.charges,
            lastAnswerCorrect: isCorrect
          }
        }
        return p
      }))
      
      // Move to attack phase after delay
      setTimeout(() => {
        setPhase("attacking")
      }, 2000)
    }, 1000)
  }

  const handleAttack = (targetId: string) => {
    console.log('Attacking player:', targetId)
    const currentPlayer = players.find(p => p.id === currentPlayerId)
    if (!currentPlayer || currentPlayer.charges === 0) return

    // Reduce attacker's charges and target's health
    setPlayers(prev => prev.map(p => {
      if (p.id === currentPlayerId) {
        return { ...p, charges: p.charges - 1 }
      }
      if (p.id === targetId) {
        const newHealth = Math.max(0, p.health - 10)
        return { 
          ...p, 
          health: newHealth,
          isEliminated: newHealth === 0
        }
      }
      return p
    }))
  }

  const handleNextRound = () => {
    console.log('Next round starting...')
    setRoundNumber(prev => prev + 1)
    setPhase("question")
    setSelectedAnswer(undefined)
    setShowResults(false)
    setTimeLeft(30)
    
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
      charges: 0,
      isEliminated: false,
      lastAnswerCorrect: undefined
    })))
  }

  const copyRoomCode = () => {
    navigator.clipboard.writeText(roomCode)
    console.log('Room code copied:', roomCode)
  }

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
                charges={player.charges}
                isEliminated={player.isEliminated}
                isCurrentPlayer={player.id === currentPlayerId}
                canBeAttacked={canAttackPlayers.some(p => p.id === player.id) && players.find(p => p.id === currentPlayerId)?.charges! > 0}
                onAttack={() => handleAttack(player.id)}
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
                    Use your charges to attack players who answered incorrectly!
                  </p>
                  <div className="flex justify-center gap-4 mb-6">
                    <Badge variant="outline" className="font-display text-lg p-3">
                      Your Charges: {players.find(p => p.id === currentPlayerId)?.charges || 0}
                    </Badge>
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
                charges={player.charges}
                isEliminated={player.isEliminated}
                isCurrentPlayer={player.id === currentPlayerId}
                canBeAttacked={canAttackPlayers.some(p => p.id === player.id) && players.find(p => p.id === currentPlayerId)?.charges! > 0}
                onAttack={() => handleAttack(player.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}