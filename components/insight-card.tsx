import { ArrowUpRight, AlertTriangle, Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"

interface InsightCardProps {
  title: string
  description: string
  type?: "opportunity" | "risk" | "neutral"
}

const iconMap = {
  opportunity: Lightbulb,
  risk: AlertTriangle,
  neutral: ArrowUpRight,
}

export function InsightCard({ title, description, type = "neutral" }: InsightCardProps) {
  const Icon = iconMap[type]
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border p-4 transition-all duration-300",
        type === "opportunity" && "border-success/20 bg-success/[0.03] hover:border-success/40",
        type === "risk" && "border-destructive/20 bg-destructive/[0.03] hover:border-destructive/40",
        type === "neutral" && "border-border/60 bg-card hover:border-border"
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md",
            type === "opportunity" && "bg-success/10",
            type === "risk" && "bg-destructive/10",
            type === "neutral" && "bg-secondary"
          )}
        >
          <Icon
            className={cn(
              "h-3.5 w-3.5",
              type === "opportunity" && "text-success",
              type === "risk" && "text-destructive",
              type === "neutral" && "text-muted-foreground"
            )}
          />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground">{title}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  )
}
