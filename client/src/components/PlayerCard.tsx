import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Zap, Skull } from "lucide-react"
import { HealthBar } from "./HealthBar"

interface PlayerCardProps {
  id: string
  name: string
  health: number
  maxHealth: number
  charges: number
  isEliminated: boolean
  isCurrentPlayer: boolean
  canBeAttacked: boolean
  onAttack?: () => void
}

export function PlayerCard({
  id,
  name,
  health,
  maxHealth,
  charges,
  isEliminated,
  isCurrentPlayer,
  canBeAttacked,
  onAttack
}: PlayerCardProps) {
  return (
    <Card 
      className={cn(
        "p-4 transition-all duration-200 relative",
        isEliminated && "opacity-50 grayscale",
        isCurrentPlayer && "ring-2 ring-player-self border-player-self/50",
        canBeAttacked && "hover-elevate cursor-pointer border-attack-available/30",
        !canBeAttacked && !isCurrentPlayer && "opacity-75"
      )}
      onClick={canBeAttacked ? onAttack : undefined}
      data-testid={`player-card-${id}`}
    >
      {/* Player Avatar */}
      <div className="flex items-center gap-3 mb-3">
        <div className={cn(
          "w-12 h-12 rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-200",
          isEliminated ? "bg-player-eliminated text-muted-foreground" :
          isCurrentPlayer ? "bg-player-self text-white" :
          "bg-player-active text-white"
        )}>
          {isEliminated ? <Skull className="w-4 h-4" /> : name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className={cn(
            "font-medium truncate",
            isCurrentPlayer && "text-player-self"
          )}>
            {name}
          </div>
          <div className="text-xs text-muted-foreground">
            {isEliminated ? "Eliminated" : "Active"}
          </div>
        </div>
      </div>

      {/* Health Bar */}
      <div className="mb-3">
        <div className="flex justify-between items-center text-xs mb-1">
          <span className="text-muted-foreground">Health</span>
          <span className="font-mono">{health}/{maxHealth}</span>
        </div>
        <HealthBar current={health} max={maxHealth} />
      </div>

      {/* Charges */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-charge-available" />
          <span className="text-sm font-medium">{charges}</span>
          <span className="text-xs text-muted-foreground">charges</span>
        </div>
        
        {canBeAttacked && (
          <Badge variant="destructive" className="text-xs" data-testid={`attack-${id}`}>
            Attack
          </Badge>
        )}
      </div>

      {/* Attack overlay hint */}
      {canBeAttacked && (
        <div className="absolute inset-0 bg-attack-available/5 rounded-lg pointer-events-none transition-opacity opacity-0 hover:opacity-100" />
      )}
    </Card>
  )
}