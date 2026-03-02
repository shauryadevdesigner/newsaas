"use client"

import { useState } from "react"
import { Search, Loader2 } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
} from "recharts"
import { AppShell } from "@/components/app-shell"
import { TopHeader } from "@/components/top-header"
import { ReportSection } from "@/components/report-section"
import { ScoreBadge } from "@/components/score-badge"
import { RiskIndicator } from "@/components/risk-indicator"
import { InsightCard } from "@/components/insight-card"
import { ChartBlock } from "@/components/chart-block"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const channelData = [
  { channel: "Organic SEO", value: 38 },
  { channel: "Paid Search", value: 22 },
  { channel: "Social", value: 15 },
  { channel: "Referral", value: 12 },
  { channel: "Direct", value: 8 },
  { channel: "Email", value: 5 },
]

const defensibilityData = [
  { name: "Defensibility", value: 73, fill: "oklch(0.65 0.2 250)" },
]

const tooltipStyle = {
  backgroundColor: "oklch(0.16 0.005 260)",
  border: "1px solid oklch(0.25 0.005 260)",
  borderRadius: "8px",
  color: "oklch(0.95 0 0)",
  fontSize: "12px",
}

export default function CompetitorIntelligencePage() {
  const [url, setUrl] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showReport, setShowReport] = useState(true)

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      setIsAnalyzing(false)
      setShowReport(true)
    }, 2000)
  }

  return (
    <AppShell>
      <TopHeader title="Competitor Intelligence" subtitle="Strategic competitor teardown" />
      <div className="p-6">
        <div className="mx-auto max-w-5xl">
          {/* Input Section */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-card-foreground">Analyze a Competitor</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Generate a full strategic teardown in under 60 seconds.
            </p>
            <div className="mt-4 flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Enter competitor URL (e.g., notion.so)"
                  className="bg-input pl-10 text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Analyze"
                )}
              </Button>
            </div>
          </div>

          {/* Report Output */}
          {showReport && (
            <div className="mt-6 flex flex-col gap-4">
              {/* A. Business Model Analysis */}
              <ReportSection title="Business Model Analysis" description="Revenue structure and growth mechanics">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="flex flex-col gap-3">
                    <div className="rounded-md border border-border bg-secondary/50 p-3">
                      <p className="text-xs font-medium text-muted-foreground">Revenue Streams</p>
                      <p className="mt-1 text-sm text-foreground">SaaS Subscription (Primary), Enterprise Licensing, API Usage Fees</p>
                    </div>
                    <div className="rounded-md border border-border bg-secondary/50 p-3">
                      <p className="text-xs font-medium text-muted-foreground">Pricing Logic</p>
                      <p className="mt-1 text-sm text-foreground">Per-seat with usage-based tiers. Free tier drives PLG adoption funnel. Enterprise starts at $18/user/mo.</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="rounded-md border border-border bg-secondary/50 p-3">
                      <p className="text-xs font-medium text-muted-foreground">Expansion Strategy</p>
                      <p className="mt-1 text-sm text-foreground">Horizontal expansion via AI features. Recent pivot toward enterprise with SOC2 and SAML SSO.</p>
                    </div>
                    <div className="rounded-md border border-border bg-secondary/50 p-3">
                      <p className="text-xs font-medium text-muted-foreground">Estimated LTV Model</p>
                      <p className="mt-1 text-sm text-foreground">Estimated LTV: $4,200 per seat. Payback period: 8 months. Net revenue retention: 125%.</p>
                    </div>
                  </div>
                </div>
              </ReportSection>

              {/* B. Positioning & Messaging */}
              <ReportSection title="Positioning & Messaging" description="Target audience and market positioning analysis">
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-md border border-border bg-secondary/50 p-3">
                      <p className="text-xs font-medium text-muted-foreground">Target ICP</p>
                      <p className="mt-1 text-sm text-foreground">Series A-C SaaS companies, 50-500 employees. Primary buyer: Head of Product or VP Engineering.</p>
                    </div>
                    <div className="rounded-md border border-border bg-secondary/50 p-3">
                      <p className="text-xs font-medium text-muted-foreground">Market Maturity Stage</p>
                      <p className="mt-1 text-sm text-foreground">Growth Stage - Market consolidation beginning. 3-5 dominant players emerging.</p>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm text-muted-foreground">Value Proposition Clarity Score</p>
                      <span className="text-sm font-medium text-foreground">78/100</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                  <ScoreBadge label="Differentiation Strength" level="medium" />
                </div>
              </ReportSection>

              {/* C. Growth Strategy Signals */}
              <ReportSection title="Growth Strategy Signals" description="Acquisition channels and growth indicators">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <ChartBlock title="Acquisition Channel Prediction" subtitle="Estimated traffic distribution by channel">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={channelData} layout="vertical" margin={{ left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.005 260)" horizontal={false} />
                        <XAxis type="number" tick={{ fill: "oklch(0.55 0 0)", fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis dataKey="channel" type="category" tick={{ fill: "oklch(0.55 0 0)", fontSize: 11 }} axisLine={false} tickLine={false} width={80} />
                        <Tooltip contentStyle={tooltipStyle} />
                        <Bar dataKey="value" name="Share %" fill="oklch(0.65 0.2 250)" radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartBlock>

                  <div className="flex flex-col gap-3">
                    <InsightCard
                      title="Strong PLG Signals"
                      description="Free tier converts at 4.2%, above industry avg of 2.8%. Self-serve onboarding drives 68% of new revenue."
                      type="opportunity"
                    />
                    <InsightCard
                      title="SEO Authority Building"
                      description="Publishing 12+ long-form articles/month. Domain authority 72. Ranking for 8,400+ keywords."
                      type="neutral"
                    />
                    <InsightCard
                      title="Community-Led Growth"
                      description="Active Discord with 15K+ members. Template marketplace generating organic referral loops."
                      type="opportunity"
                    />
                  </div>
                </div>
              </ReportSection>

              {/* D. Moat & Risk Analysis */}
              <ReportSection title="Moat & Risk Analysis" description="Defensibility assessment and strategic weaknesses">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <div className="flex flex-col gap-3">
                    <ScoreBadge label="Switching Costs" level="high" />
                    <ScoreBadge label="Network Effects" level="medium" />
                    <ScoreBadge label="Brand Moat" level="high" />
                    <ScoreBadge label="Technical Moat" level="low" />
                    <RiskIndicator score={73} label="Overall Defensibility" />
                  </div>

                  <div className="flex flex-col gap-3">
                    <ChartBlock title="Defensibility Score" subtitle="Composite moat strength">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadialBarChart
                          innerRadius="60%"
                          outerRadius="90%"
                          data={defensibilityData}
                          startAngle={180}
                          endAngle={0}
                        >
                          <RadialBar
                            dataKey="value"
                            cornerRadius={8}
                            background={{ fill: "oklch(0.2 0.005 260)" }}
                          />
                          <text
                            x="50%"
                            y="50%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill="oklch(0.95 0 0)"
                            fontSize="28"
                            fontWeight="600"
                          >
                            73
                          </text>
                          <text
                            x="50%"
                            y="60%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill="oklch(0.55 0 0)"
                            fontSize="12"
                          >
                            out of 100
                          </text>
                        </RadialBarChart>
                      </ResponsiveContainer>
                    </ChartBlock>

                    <div className="rounded-lg border border-border bg-card p-4">
                      <p className="text-sm font-semibold text-card-foreground">Strategic Weaknesses</p>
                      <ul className="mt-2 flex flex-col gap-2">
                        {[
                          "Limited API extensibility reduces third-party ecosystem",
                          "Enterprise sales cycle is 90+ days, leaving room for faster alternatives",
                          "No native mobile app limits adoption in mobile-first markets",
                          "Over-reliance on organic acquisition creates vulnerability to algorithm changes",
                        ].map((weakness, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                            {weakness}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ReportSection>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  )
}
