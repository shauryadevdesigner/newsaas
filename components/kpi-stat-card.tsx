import { type LucideIcon, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

interface KPIStatCardProps {
  title: string
  value: string | number
  change?: string
  trend?: "up" | "down" | "neutral"
  icon: LucideIcon
  sparkline?: number[]
}

export function KPIStatCard({ title, value, change, trend = "neutral", icon: Icon, sparkline }: KPIStatCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border/60 bg-card p-5 transition-all duration-300 hover:border-border hover:shadow-[0_0_24px_-8px_rgba(255,255,255,0.04)]">
      {/* Subtle top accent line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />

      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold tracking-tight text-card-foreground">{value}</p>
          {change && (
            <div className="flex items-center gap-1.5">
              {trend === "up" && <TrendingUp className="h-3 w-3 text-success" />}
              {trend === "down" && <TrendingDown className="h-3 w-3 text-destructive" />}
              {trend === "neutral" && <Minus className="h-3 w-3 text-muted-foreground" />}
              <span
                className={cn(
                  "text-xs font-medium",
                  trend === "up" && "text-success",
                  trend === "down" && "text-destructive",
                  trend === "neutral" && "text-muted-foreground"
                )}
              >
                {change}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col items-end gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/50 bg-secondary/50">
            <Icon className="h-4 w-4 text-foreground/70" />
          </div>

          {/* Mini sparkline */}
          {sparkline && sparkline.length > 0 && (
            <svg viewBox="0 0 60 24" className="h-6 w-15 text-foreground/20" aria-hidden="true">
              <polyline
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={sparkline
                  .map((v, i) => {
                    const max = Math.max(...sparkline)
                    const min = Math.min(...sparkline)
                    const range = max - min || 1
                    const x = (i / (sparkline.length - 1)) * 60
                    const y = 22 - ((v - min) / range) * 20
                    return `${x},${y}`
                  })
                  .join(" ")}
              />
            </svg>
          )}
        </div>
      </div>
    </div>
  )
}
