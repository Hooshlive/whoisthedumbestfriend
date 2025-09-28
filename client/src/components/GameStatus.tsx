import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Trophy, Skull, Users, Timer, Zap } from "lucide-react"

type GamePhase = "lobby" | "question" | "attacking" | "results" | "ended"

interface GameStatusProps {
  phase: GamePhase
  playersTotal: number
  playersAlive: number
  roomCode: string
  roundNumber?: number
  winner?: string
  dumbest?: string
  smartest?: string
}

export function GameStatus({
  phase,
  playersTotal,
  playersAlive,
  roomCode,
  roundNumber = 1,
  winner,
  dumbest,
  smartest
}: GameStatusProps) {
  const getPhaseInfo = () => {
    switch (phase) {
      case "lobby":
        return { 
          label: "Waiting for Players", 
          icon: Users, 
          color: "bg-muted",
          description: "Share room code with friends to join"
        }
      case "question":
        return { 
          label: "Answering Question", 
          icon: Timer, 
          color: "bg-primary",
          description: "Answer correctly to earn charges"
        }
      case "attacking":
        return { 
          label: "Attack Phase", 
          icon: Zap, 
          color: "bg-attack-available",
          description: "Use charges to attack players who answered wrong"
        }
      case "results":
        return { 
          label: "Round Results", 
          icon: Trophy, 
          color: "bg-accent",
          description: "Preparing next question..."
        }
      case "ended":
        return { 
          label: "Game Over", 
          icon: Trophy, 
          color: "bg-primary",
          description: "Champion crowned!"
        }
    }
  }

  const phaseInfo = getPhaseInfo()
  const PhaseIcon = phaseInfo.icon

  return (
    <Card className="w-full" data-testid="game-status">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center",
              phaseInfo.color,
              "text-white"
            )}>
              <PhaseIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display text-lg font-bold">{phaseInfo.label}</div>
              <div className="text-sm text-muted-foreground">{phaseInfo.description}</div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="font-display text-2xl font-bold text-primary">
              #{roomCode}
            </div>
            <div className="text-xs text-muted-foreground">Room Code</div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold font-display">{roundNumber}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wide">Round</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold font-display">{playersTotal}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wide">Total</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold font-display text-primary">{playersAlive}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wide">Alive</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold font-display text-destructive">{playersTotal - playersAlive}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wide">Eliminated</div>
          </div>
        </div>

        {/* Game Results */}
        {phase === "ended" && (winner || dumbest || smartest) && (
          <div className="mt-6 pt-4 border-t space-y-3">
            {smartest && (
              <div className="flex items-center gap-3 justify-center">
                <Trophy className="w-5 h-5 text-primary" />
                <span className="font-display text-lg font-bold text-primary">Smartest Friend: {smartest}</span>
              </div>
            )}
            {dumbest && (
              <div className="flex items-center gap-3 justify-center">
                <Skull className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Dumbest Friend: {dumbest}</span>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}