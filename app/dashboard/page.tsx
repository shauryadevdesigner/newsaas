"use client"

import { Crosshair, Search, AlertTriangle, FileText, ArrowRight, Clock, Zap } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts"
import { AppShell } from "@/components/app-shell"
import { TopHeader } from "@/components/top-header"
import { KPIStatCard } from "@/components/kpi-stat-card"
import { InsightCard } from "@/components/insight-card"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const recentAnalyses = [
  { company: "Notion", industry: "Productivity SaaS", date: "Feb 28, 2026", riskScore: 72, status: "High" as const },
  { company: "Linear", industry: "Project Management", date: "Feb 25, 2026", riskScore: 45, status: "Medium" as const },
  { company: "Stripe", industry: "Fintech / Payments", date: "Feb 22, 2026", riskScore: 88, status: "Critical" as const },
  { company: "Figma", industry: "Design Tools", date: "Feb 20, 2026", riskScore: 61, status: "High" as const },
  { company: "Vercel", industry: "Developer Platform", date: "Feb 18, 2026", riskScore: 34, status: "Low" as const },
]

const activityData = [
  { month: "Sep", analyses: 12, gaps: 5 },
  { month: "Oct", analyses: 18, gaps: 8 },
  { month: "Nov", analyses: 15, gaps: 6 },
  { month: "Dec", analyses: 22, gaps: 11 },
  { month: "Jan", analyses: 28, gaps: 14 },
  { month: "Feb", analyses: 35, gaps: 18 },
]

const riskTrend = [
  { week: "W1", score: 62 },
  { week: "W2", score: 58 },
  { week: "W3", score: 65 },
  { week: "W4", score: 71 },
  { week: "W5", score: 68 },
  { week: "W6", score: 74 },
  { week: "W7", score: 70 },
  { week: "W8", score: 66 },
]

const riskColor: Record<string, string> = {
  Low: "border-success/30 bg-success/10 text-success",
  Medium: "border-warning/30 bg-warning/10 text-warning",
  High: "border-destructive/30 bg-destructive/10 text-destructive",
  Critical: "border-destructive/40 bg-destructive/15 text-destructive",
}

const chartTooltipStyle = {
  backgroundColor: "hsl(0 0% 7%)",
  border: "1px solid hsl(0 0% 14%)",
  borderRadius: "8px",
  color: "hsl(0 0% 96%)",
  fontSize: "11px",
  padding: "8px 12px",
  boxShadow: "0 8px 24px -4px rgba(0,0,0,0.4)",
}

const gridStroke = "hsl(0 0% 14%)"
const tickStyle = { fill: "hsl(0 0% 40%)", fontSize: 11 }

export default function DashboardPage() {
  return (
    <AppShell>
      <TopHeader title="Dashboard" subtitle="Executive overview" />
      <div className="p-6">
        <div className="mx-auto max-w-7xl">

          {/* Welcome bar */}
          <div className="mb-6 flex items-center justify-between rounded-xl border border-border/40 bg-card/50 px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground">
                <Zap className="h-3.5 w-3.5 text-background" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Welcome back</p>
                <p className="text-xs text-muted-foreground">Your strategic intelligence is up to date</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              Last sync: 2 minutes ago
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KPIStatCard
              title="Competitors Analyzed"
              value={47}
              change="+12 this month"
              trend="up"
              icon={Crosshair}
              sparkline={[20, 24, 28, 30, 35, 38, 42, 47]}
            />
            <KPIStatCard
              title="Market Gaps Found"
              value={23}
              change="+5 this week"
              trend="up"
              icon={Search}
              sparkline={[8, 10, 12, 14, 16, 18, 20, 23]}
            />
            <KPIStatCard
              title="Strategic Risks"
              value={8}
              change="-2 from last month"
              trend="down"
              icon={AlertTriangle}
              sparkline={[14, 12, 11, 10, 10, 9, 9, 8]}
            />
            <KPIStatCard
              title="Active Reports"
              value={12}
              change="3 pending review"
              trend="neutral"
              icon={FileText}
              sparkline={[6, 7, 8, 9, 10, 10, 11, 12]}
            />
          </div>

          {/* Charts Row */}
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-border/60 bg-card">
              <div className="flex items-center justify-between border-b border-border/40 px-5 py-3.5">
                <div>
                  <h3 className="text-sm font-semibold text-card-foreground">Analysis Activity</h3>
                  <p className="text-xs text-muted-foreground">Monthly analyses and gaps discovered</p>
                </div>
                <Badge variant="outline" className="border-border/50 bg-secondary/50 text-[10px] font-medium text-muted-foreground">
                  6 months
                </Badge>
              </div>
              <div className="h-64 px-4 py-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activityData} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                    <XAxis dataKey="month" tick={tickStyle} axisLine={false} tickLine={false} />
                    <YAxis tick={tickStyle} axisLine={false} tickLine={false} width={28} />
                    <Tooltip contentStyle={chartTooltipStyle} cursor={{ fill: "rgba(255,255,255,0.02)" }} />
                    <Bar dataKey="analyses" name="Analyses" fill="hsl(0 0% 85%)" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="gaps" name="Gaps Found" fill="hsl(0 0% 50%)" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-border/60 bg-card">
              <div className="flex items-center justify-between border-b border-border/40 px-5 py-3.5">
                <div>
                  <h3 className="text-sm font-semibold text-card-foreground">Risk Score Trend</h3>
                  <p className="text-xs text-muted-foreground">Average competitive risk over 8 weeks</p>
                </div>
                <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-[10px] font-medium text-destructive">
                  66 avg
                </Badge>
              </div>
              <div className="h-64 px-4 py-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={riskTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                    <XAxis dataKey="week" tick={tickStyle} axisLine={false} tickLine={false} />
                    <YAxis tick={tickStyle} axisLine={false} tickLine={false} domain={[40, 90]} width={28} />
                    <Tooltip contentStyle={chartTooltipStyle} />
                    <defs>
                      <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(0 0% 60%)" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="hsl(0 0% 60%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="score" name="Risk Score" stroke="hsl(0 0% 70%)" fill="url(#riskGrad)" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Recent Analyses Table + Strategic Insights */}
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2 overflow-hidden rounded-xl border border-border/60 bg-card">
              <div className="flex items-center justify-between border-b border-border/40 px-5 py-3.5">
                <div>
                  <h3 className="text-sm font-semibold text-card-foreground">Recent Analyses</h3>
                  <p className="text-xs text-muted-foreground">Latest competitor teardowns</p>
                </div>
                <Button variant="ghost" size="sm" className="h-7 gap-1 rounded-lg px-2.5 text-xs text-muted-foreground hover:text-foreground">
                  View All
                  <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow className="border-border/40 hover:bg-transparent">
                    <TableHead className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Company</TableHead>
                    <TableHead className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Industry</TableHead>
                    <TableHead className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Date</TableHead>
                    <TableHead className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Risk</TableHead>
                    <TableHead className="text-right text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentAnalyses.map((analysis) => (
                    <TableRow key={analysis.company} className="border-border/30 transition-colors hover:bg-secondary/30">
                      <TableCell className="text-sm font-medium text-foreground">{analysis.company}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{analysis.industry}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{analysis.date}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`text-[10px] font-semibold ${riskColor[analysis.status]}`}>
                          {analysis.riskScore}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" className="h-6 rounded-md px-2 text-[11px] font-medium text-foreground/60 hover:text-foreground">
                          View
                          <ArrowRight className="ml-1 h-2.5 w-2.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="flex flex-col gap-4">
              {/* AI Summary */}
              <div className="overflow-hidden rounded-xl border border-border/60 bg-card">
                <div className="flex items-center gap-2 border-b border-border/40 px-5 py-3.5">
                  <div className="flex h-5 w-5 items-center justify-center rounded-md bg-foreground">
                    <Zap className="h-2.5 w-2.5 text-background" />
                  </div>
                  <h3 className="text-sm font-semibold text-card-foreground">AI Summary</h3>
                </div>
                <div className="p-4">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Based on <span className="font-medium text-foreground">47 competitor analyses</span>, your market shows increasing consolidation.
                    Three acquisition signals detected in project management. Recommend accelerating
                    PLG strategy and deepening integration moats.
                  </p>
                </div>
              </div>

              <InsightCard
                title="Underserved SMB Segment"
                description="Competitors pricing above $99/mo, leaving a gap for mid-market teams of 10-50 users."
                type="opportunity"
              />
              <InsightCard
                title="SEO Channel Saturation"
                description="Top 5 competitors dominate 78% of organic traffic for core keywords."
                type="risk"
              />
              <InsightCard
                title="API Integration Play"
                description="Only 2 of 15 competitors offer native Zapier and Slack integrations."
                type="opportunity"
              />
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
