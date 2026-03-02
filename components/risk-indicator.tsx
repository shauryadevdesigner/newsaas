import { cn } from "@/lib/utils"

interface RiskIndicatorProps {
  score: number
  maxScore?: number
  label?: string
}

export function RiskIndicator({ score, maxScore = 100, label }: RiskIndicatorProps) {
  const percentage = Math.round((score / maxScore) * 100)
  const level =
    percentage <= 30 ? "low" : percentage <= 60 ? "medium" : percentage <= 80 ? "high" : "critical"

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{label}</span>
          <span className="text-sm font-medium text-foreground">{score}/{maxScore}</span>
        </div>
      )}
      <div className="h-2 w-full rounded-full bg-secondary">
        <div
          className={cn(
            "h-2 rounded-full transition-all",
            level === "low" && "bg-success",
            level === "medium" && "bg-warning",
            level === "high" && "bg-destructive/80",
            level === "critical" && "bg-destructive"
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
