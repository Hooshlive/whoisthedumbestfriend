import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Zap, Skull } from "lucide-react"
import { HealthBar } from "./HealthBar"

type AttackType = 'tomato' | 'fart'
type AnimationState = 'idle' | 'attacking' | 'hit' | 'eliminated'
type TeamSide = 'left' | 'right'

interface PlayerCardProps {
  id: string
  name: string
  health: number
  maxHealth: number
  points: number
  isEliminated: boolean
  isCurrentPlayer: boolean
  canBeAttacked: boolean
  teamSide: TeamSide
  animationState?: AnimationState
  attackType?: AttackType
  isBeingAttacked?: boolean
  attackerId?: string
  hitByAttackType?: AttackType
  showImpact?: boolean
  onAttack?: (attackType: AttackType) => void
  onAnimationComplete?: () => void
}

export function PlayerCard({
  id,
  name,
  health,
  maxHealth,
  points,
  isEliminated,
  isCurrentPlayer,
  canBeAttacked,
  teamSide,
  animationState = 'idle',
  attackType = 'tomato',
  isBeingAttacked = false,
  attackerId,
  hitByAttackType,
  showImpact = false,
  onAttack,
  onAnimationComplete
}: PlayerCardProps) {
  const [showHitEffect, setShowHitEffect] = useState(false)
  const [showProjectile, setShowProjectile] = useState(false)
  const [showImpactEffect, setShowImpactEffect] = useState(false)
  
  // Handle hit animation
  useEffect(() => {
    if (isBeingAttacked) {
      setShowHitEffect(true)
      const timer = setTimeout(() => {
        setShowHitEffect(false)
        onAnimationComplete?.()
      }, 600)
      return () => clearTimeout(timer)
    }
  }, [isBeingAttacked, onAnimationComplete])

  // Handle impact animation
  useEffect(() => {
    if (showImpact && hitByAttackType) {
      setShowImpactEffect(true)
      const timer = setTimeout(() => {
        setShowImpactEffect(false)
      }, 1200) // Extended to match impact animation duration
      return () => clearTimeout(timer)
    }
  }, [showImpact, hitByAttackType])
  
  // Handle attack animation
  useEffect(() => {
    if (animationState === 'attacking') {
      setShowProjectile(true)
      const animationDuration = attackType === 'tomato' ? 1200 : 1500
      const timer = setTimeout(() => {
        setShowProjectile(false)
        onAnimationComplete?.()
      }, animationDuration)
      return () => clearTimeout(timer)
    }
  }, [animationState, attackType, onAnimationComplete])
  return (
    <Card 
      className={cn(
        "p-4 transition-all duration-200 relative overflow-visible",
        isEliminated && "opacity-50 grayscale",
        isCurrentPlayer && "ring-2 ring-player-self border-player-self/50",
        canBeAttacked && "hover-elevate cursor-pointer border-attack-available/30 attack-ready",
        !canBeAttacked && !isCurrentPlayer && "opacity-75",
        showHitEffect && "player-hit",
        isEliminated && "player-eliminated",
        points > 0 && isCurrentPlayer && "charge-ready"
      )}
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

      {/* Points */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-charge-available" />
          <span className="text-sm font-medium">{points}</span>
          <span className="text-xs text-muted-foreground">points</span>
        </div>
      </div>
      
      {/* Attack Purchase Buttons */}
      {canBeAttacked && onAttack && (
        <div className="mt-3 flex gap-2">
          <button
            className="flex-1 bg-destructive/10 hover:bg-destructive/20 text-destructive text-xs py-2 px-3 rounded transition-colors"
            onClick={() => onAttack('tomato')}
            data-testid={`attack-tomato-${id}`}
          >
            🍅 10pts
          </button>
          <button
            className="flex-1 bg-destructive/10 hover:bg-destructive/20 text-destructive text-xs py-2 px-3 rounded transition-colors"
            onClick={() => onAttack('fart')}
            data-testid={`attack-fart-${id}`}
          >
            💨 10pts
          </button>
        </div>
      )}

      {/* Attack overlay hint */}
      {canBeAttacked && (
        <div className="absolute inset-0 bg-attack-available/5 rounded-lg pointer-events-none transition-opacity opacity-0 hover:opacity-100" />
      )}
      
      {/* Attack Animations */}
      {showProjectile && animationState === 'attacking' && (
        <>
          {attackType === 'tomato' && (
            <div 
              className={cn(
                "tomato-projectile",
                teamSide === 'left' ? "tomato-throw-left" : "tomato-throw-right"
              )}
              style={{
                top: '50%',
                left: teamSide === 'left' ? '100%' : '0%',
                transform: 'translate(-50%, -50%)'
              }}
            />
          )}
          {attackType === 'fart' && (
            <div 
              className={cn(
                "fart-smoke",
                teamSide === 'left' ? "fart-smoke-left" : "fart-smoke-right"
              )}
              style={{
                top: '50%',
                left: teamSide === 'left' ? '100%' : '0%',
                transform: 'translate(-50%, -50%)'
              }}
            />
          )}
        </>
      )}
      
      {/* Impact Effects */}
      {showImpactEffect && hitByAttackType && (
        <>
          {hitByAttackType === 'tomato' && (
            <div className="tomato-splat-impact" data-testid={`impact-tomato-${id}`} />
          )}
          {hitByAttackType === 'fart' && (
            <div className="fart-smoke-impact" data-testid={`impact-fart-${id}`} />
          )}
        </>
      )}
      
      {/* Screen Flash Effect for Major Hits */}
      {showHitEffect && health <= 20 && (
        <div className="absolute inset-0 bg-red-500/20 rounded-lg screen-flash pointer-events-none" />
      )}
    </Card>
  )
}