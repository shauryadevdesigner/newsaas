import { cn } from "@/lib/utils"

interface ScoreBadgeProps {
  label: string
  level: "low" | "medium" | "high" | "critical"
}

const levelConfig = {
  low: { text: "Low", className: "bg-success/15 text-success border-success/30" },
  medium: { text: "Medium", className: "bg-warning/15 text-warning border-warning/30" },
  high: { text: "High", className: "bg-destructive/15 text-destructive border-destructive/30" },
  critical: { text: "Critical", className: "bg-destructive/25 text-destructive border-destructive/40" },
}

export function ScoreBadge({ label, level }: ScoreBadgeProps) {
  const config = levelConfig[level]
  return (
    <div className="flex items-center justify-between rounded-md border border-border bg-card px-3 py-2.5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={cn("rounded-md border px-2 py-0.5 text-xs font-medium", config.className)}>
        {config.text}
      </span>
    </div>
  )
}
