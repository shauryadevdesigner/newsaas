"use client"

import { useState } from "react"
import { Loader2, ArrowRight, Target, Zap, TrendingUp, AlertTriangle } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { AppShell } from "@/components/app-shell"
import { TopHeader } from "@/components/top-header"
import { ChartBlock } from "@/components/chart-block"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

const channelROI = [
  { channel: "Content SEO", roi: 340, cost: 2800 },
  { channel: "Product-Led", roi: 280, cost: 1200 },
  { channel: "Partnerships", roi: 220, cost: 3500 },
  { channel: "Paid Search", roi: 180, cost: 5000 },
  { channel: "Cold Outbound", roi: 120, cost: 4200 },
  { channel: "Events", roi: 90, cost: 8000 },
]

const roadmapItems = [
  { month: "Month 1", title: "Foundation", items: ["Launch content SEO program", "Set up product analytics", "Define ICP scoring model"], priority: "critical" as const },
  { month: "Month 2", title: "Activation", items: ["Deploy self-serve onboarding", "Launch first integration (Slack)", "Start email nurture sequences"], priority: "high" as const },
  { month: "Month 3", title: "Acquisition", items: ["Scale paid search campaigns", "Publish 8 long-form articles", "Launch referral program v1"], priority: "high" as const },
  { month: "Month 4", title: "Expansion", items: ["Ship premium tier features", "Launch partner program", "Implement usage-based pricing triggers"], priority: "medium" as const },
  { month: "Month 5", title: "Optimization", items: ["A/B test pricing page", "Optimize conversion funnel", "Launch case study series"], priority: "medium" as const },
  { month: "Month 6", title: "Scale", items: ["Expand to 2nd market segment", "Automate outbound sequences", "Launch annual plan incentives"], priority: "low" as const },
]

const bottlenecks = [
  { title: "Engineering Bandwidth", description: "Current team of 4 engineers limits feature velocity to 2 major releases per month. Integration backlog is growing.", severity: "high" as const },
  { title: "Sales Cycle Length", description: "Enterprise deals average 67 days. Consider PLG-assisted sales to reduce by 30-40%.", severity: "medium" as const },
  { title: "Content Production Rate", description: "Publishing 3 articles/month vs. recommended 12. Hiring a content lead would 4x organic pipeline within 6 months.", severity: "high" as const },
]

const executionCards = [
  { title: "Launch PLG Onboarding Flow", description: "Self-serve signup with 5-minute time-to-value. Includes interactive product tour and sample data.", impact: "High", effort: "Medium", icon: Zap },
  { title: "Content SEO Engine", description: "12 articles/month targeting bottom-funnel keywords. Estimated 3,000+ organic visits/month by Month 4.", impact: "Very High", effort: "High", icon: TrendingUp },
  { title: "Strategic Partnership Program", description: "Partner with 3 complementary tools for co-marketing. Expected 200+ referral leads/quarter.", impact: "Medium", effort: "Low", icon: Target },
]

const priorityColors = {
  critical: "border-destructive/40 bg-destructive/10",
  high: "border-warning/40 bg-warning/10",
  medium: "border-primary/40 bg-primary/10",
  low: "border-success/40 bg-success/10",
}

const priorityTextColors = {
  critical: "text-destructive",
  high: "text-warning",
  medium: "text-primary",
  low: "text-success",
}

const tooltipStyle = {
  backgroundColor: "oklch(0.16 0.005 260)",
  border: "1px solid oklch(0.25 0.005 260)",
  borderRadius: "8px",
  color: "oklch(0.95 0 0)",
  fontSize: "12px",
}

export default function GrowthStrategyPage() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [showResults, setShowResults] = useState(true)

  const handleGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      setShowResults(true)
    }, 2000)
  }

  return (
    <AppShell>
      <TopHeader title="Growth Strategy Engine" subtitle="AI-powered growth roadmap generation" />
      <div className="p-6">
        <div className="mx-auto max-w-5xl">
          {/* Inputs */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-card-foreground">Configure Growth Parameters</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Define your current metrics and goals to generate a prioritized strategy.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div>
                <label htmlFor="currentMrr" className="text-xs font-medium text-muted-foreground">Current MRR</label>
                <Input id="currentMrr" defaultValue="$24,000" className="mt-1 bg-input text-foreground" />
              </div>
              <div>
                <label htmlFor="targetMrr" className="text-xs font-medium text-muted-foreground">Target MRR</label>
                <Input id="targetMrr" defaultValue="$100,000" className="mt-1 bg-input text-foreground" />
              </div>
              <div>
                <label htmlFor="budget" className="text-xs font-medium text-muted-foreground">Monthly Budget</label>
                <Input id="budget" defaultValue="$15,000" className="mt-1 bg-input text-foreground" />
              </div>
              <div>
                <label htmlFor="teamSize" className="text-xs font-medium text-muted-foreground">Team Size</label>
                <Input id="teamSize" defaultValue="8" className="mt-1 bg-input text-foreground" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Stage</label>
                <Select defaultValue="early">
                  <SelectTrigger className="mt-1 bg-input text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover text-popover-foreground">
                    <SelectItem value="pre-product">Pre-Product</SelectItem>
                    <SelectItem value="early">Early Revenue</SelectItem>
                    <SelectItem value="scaling">Scaling</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      Generate Strategy
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Results */}
          {showResults && (
            <div className="mt-6 flex flex-col gap-4">
              {/* 6-Month Roadmap */}
              <div className="rounded-lg border border-border bg-card p-5">
                <h3 className="text-sm font-semibold text-card-foreground">Priority Recommendation Timeline</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">6-month strategic roadmap for $24K to $100K MRR</p>

                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {roadmapItems.map((item) => (
                    <div
                      key={item.month}
                      className={cn(
                        "rounded-lg border p-4",
                        priorityColors[item.priority]
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-muted-foreground">{item.month}</span>
                        <span className={cn("text-xs font-medium capitalize", priorityTextColors[item.priority])}>
                          {item.priority}
                        </span>
                      </div>
                      <h4 className="mt-1.5 text-sm font-semibold text-foreground">{item.title}</h4>
                      <ul className="mt-2 flex flex-col gap-1.5">
                        {item.items.map((task, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                            <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Channel ROI + Bottlenecks */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <ChartBlock title="Channel ROI Ranking" subtitle="Estimated return on investment by acquisition channel">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={channelROI} layout="vertical" margin={{ left: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.005 260)" horizontal={false} />
                      <XAxis type="number" tick={{ fill: "oklch(0.55 0 0)", fontSize: 12 }} axisLine={false} tickLine={false} unit="%" />
                      <YAxis dataKey="channel" type="category" tick={{ fill: "oklch(0.55 0 0)", fontSize: 11 }} axisLine={false} tickLine={false} width={95} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Bar dataKey="roi" name="ROI %" fill="oklch(0.65 0.2 250)" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartBlock>

                <div className="rounded-lg border border-border bg-card p-5">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-warning" />
                    <h3 className="text-sm font-semibold text-card-foreground">Strategic Bottleneck Identification</h3>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">Key constraints limiting growth velocity</p>

                  <div className="mt-4 flex flex-col gap-3">
                    {bottlenecks.map((b) => (
                      <div
                        key={b.title}
                        className={cn(
                          "rounded-md border p-3",
                          b.severity === "high" ? "border-destructive/30 bg-destructive/5" : "border-warning/30 bg-warning/5"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-foreground">{b.title}</p>
                          <span className={cn(
                            "rounded-md px-2 py-0.5 text-xs font-medium capitalize",
                            b.severity === "high" ? "bg-destructive/15 text-destructive" : "bg-warning/15 text-warning"
                          )}>
                            {b.severity}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{b.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Execution Plan Cards */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-foreground">Actionable Execution Plan</h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {executionCards.map((card) => (
                    <div key={card.title} className="rounded-lg border border-border bg-card p-4">
                      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10">
                        <card.icon className="h-4 w-4 text-primary" />
                      </div>
                      <h4 className="mt-3 text-sm font-semibold text-card-foreground">{card.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{card.description}</p>
                      <div className="mt-3 flex items-center gap-2">
                        <span className="rounded-md bg-success/15 border border-success/30 px-2 py-0.5 text-xs font-medium text-success">
                          Impact: {card.impact}
                        </span>
                        <span className="rounded-md bg-secondary border border-border px-2 py-0.5 text-xs font-medium text-muted-foreground">
                          Effort: {card.effort}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  )
}
