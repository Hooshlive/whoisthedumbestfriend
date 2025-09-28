import { cn } from "@/lib/utils"
import { Progress } from "@/components/ui/progress"

interface HealthBarProps {
  current: number
  max: number
  className?: string
}

export function HealthBar({ current, max, className }: HealthBarProps) {
  const percentage = Math.max(0, Math.min(100, (current / max) * 100))
  
  const getHealthColor = (pct: number) => {
    if (pct > 75) return "bg-health-full"
    if (pct > 50) return "bg-health-medium" 
    if (pct > 25) return "bg-health-low"
    return "bg-health-critical"
  }

  return (
    <div className={cn("relative", className)}>
      <div className="w-full bg-secondary/30 rounded-full h-3 overflow-hidden">
        <div 
          className={cn(
            "h-full transition-all duration-500 ease-out rounded-full",
            getHealthColor(percentage)
          )}
          style={{ width: `${percentage}%` }}
        />
        {/* Pulse effect for critical health */}
        {percentage <= 25 && percentage > 0 && (
          <div className="absolute inset-0 bg-health-critical/20 rounded-full animate-pulse" />
        )}
      </div>
      
      {/* Health percentage text overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-bold text-white drop-shadow-sm">
          {Math.round(percentage)}%
        </span>
      </div>
    </div>
  )
}