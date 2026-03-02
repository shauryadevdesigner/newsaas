"use client"

import { useState } from "react"
import { Plus, X, Loader2, TrendingUp, Users, DollarSign } from "lucide-react"
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { AppShell } from "@/components/app-shell"
import { TopHeader } from "@/components/top-header"
import { RiskIndicator } from "@/components/risk-indicator"
import { ChartBlock } from "@/components/chart-block"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const pricingCluster = [
  { price: 29, features: 45, name: "Competitor A" },
  { price: 49, features: 62, name: "Competitor B" },
  { price: 99, features: 78, name: "Competitor C" },
  { price: 149, features: 85, name: "Competitor D" },
  { price: 199, features: 90, name: "Competitor E" },
  { price: 79, features: 55, name: "Competitor F" },
  { price: 59, features: 70, name: "Competitor G" },
  { price: 129, features: 72, name: "Competitor H" },
]

const underservedSegments = [
  {
    title: "Solo Founders & Bootstrappers",
    description: "No competitor offers a sub-$20/mo plan with core analytics. 34% of target market operates solo.",
    icon: Users,
    opportunity: "High",
  },
  {
    title: "Vertical SaaS (Healthcare)",
    description: "HIPAA-compliant project management is underserved. Only 1 competitor holds certification.",
    icon: TrendingUp,
    opportunity: "Very High",
  },
  {
    title: "Agency / Multi-Tenant Use Case",
    description: "White-label and client workspace management is missing from 80% of competitors.",
    icon: DollarSign,
    opportunity: "Medium",
  },
]

// Custom tooltip for scatter chart
function ScatterTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: { name: string; price: number; features: number } }> }) {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="rounded-lg border border-border bg-popover p-3 text-popover-foreground" style={{ fontSize: 12 }}>
        <p className="font-medium">{data.name}</p>
        <p className="text-muted-foreground">${data.price}/mo - {data.features} features</p>
      </div>
    )
  }
  return null
}

export default function MarketGapPage() {
  const [industry, setIndustry] = useState("")
  const [urls, setUrls] = useState(["", "", ""])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showResults, setShowResults] = useState(true)

  const updateUrl = (index: number, value: string) => {
    const newUrls = [...urls]
    newUrls[index] = value
    setUrls(newUrls)
  }

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      setIsAnalyzing(false)
      setShowResults(true)
    }, 2000)
  }

  return (
    <AppShell>
      <TopHeader title="Market Gap Analyzer" subtitle="Identify underserved market opportunities" />
      <div className="p-6">
        <div className="mx-auto max-w-5xl">
          {/* Input Section */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-card-foreground">Define Your Market</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Enter your industry and up to 3 competitor URLs to analyze market gaps.
            </p>

            <div className="mt-4 flex flex-col gap-3">
              <div>
                <label htmlFor="industry" className="text-xs font-medium text-muted-foreground">Industry / Niche</label>
                <Input
                  id="industry"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="e.g., Project Management SaaS"
                  className="mt-1 bg-input text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Competitor URLs (up to 3)</label>
                <div className="mt-1 flex flex-col gap-2">
                  {urls.map((u, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Input
                        value={u}
                        onChange={(e) => updateUrl(i, e.target.value)}
                        placeholder={`Competitor ${i + 1} URL`}
                        className="bg-input text-foreground placeholder:text-muted-foreground"
                      />
                      {i > 0 && (
                        <button
                          onClick={() => updateUrl(i, "")}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-foreground"
                          aria-label={`Clear competitor ${i + 1}`}
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-fit gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Analyzing Market...
                  </>
                ) : (
                  "Analyze Market"
                )}
              </Button>
            </div>
          </div>

          {/* Results */}
          {showResults && (
            <div className="mt-6 flex flex-col gap-4">
              {/* Top row: Saturation + Risk */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Market Saturation */}
                <div className="rounded-lg border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold text-card-foreground">Market Saturation</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">Overall market density assessment</p>
                  <div className="mt-6 flex flex-col items-center">
                    <div className="relative h-32 w-64">
                      <svg viewBox="0 0 200 100" className="h-full w-full">
                        {/* Background arc */}
                        <path
                          d="M 20 90 A 80 80 0 0 1 180 90"
                          fill="none"
                          stroke="oklch(0.2 0.005 260)"
                          strokeWidth="16"
                          strokeLinecap="round"
                        />
                        {/* Value arc - 68% saturation */}
                        <path
                          d="M 20 90 A 80 80 0 0 1 180 90"
                          fill="none"
                          stroke="oklch(0.75 0.15 75)"
                          strokeWidth="16"
                          strokeLinecap="round"
                          strokeDasharray="251.2"
                          strokeDashoffset={251.2 * (1 - 0.68)}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-end pb-2">
                        <span className="text-3xl font-semibold text-foreground">68%</span>
                        <span className="text-xs text-muted-foreground">Saturated</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Risk Level */}
                <div className="rounded-lg border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold text-card-foreground">Market Entry Risk</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">Composite risk for new entrants</p>
                  <div className="mt-6 flex flex-col gap-3">
                    <RiskIndicator score={62} label="Competitive Density" />
                    <RiskIndicator score={45} label="Barrier to Entry" />
                    <RiskIndicator score={78} label="Pricing Pressure" />
                    <RiskIndicator score={35} label="Regulatory Risk" />
                  </div>
                </div>
              </div>

              {/* Pricing Cluster */}
              <ChartBlock title="Pricing Cluster Visualization" subtitle="Feature count vs. monthly price across competitors">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.005 260)" />
                    <XAxis
                      dataKey="price"
                      name="Price"
                      unit="$/mo"
                      tick={{ fill: "oklch(0.55 0 0)", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      label={{ value: "Price ($/mo)", position: "bottom", fill: "oklch(0.55 0 0)", fontSize: 11 }}
                    />
                    <YAxis
                      dataKey="features"
                      name="Features"
                      tick={{ fill: "oklch(0.55 0 0)", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      label={{ value: "Feature Count", angle: -90, position: "insideLeft", fill: "oklch(0.55 0 0)", fontSize: 11 }}
                    />
                    <Tooltip content={<ScatterTooltip />} />
                    <Scatter data={pricingCluster} fill="oklch(0.65 0.2 250)" />
                  </ScatterChart>
                </ResponsiveContainer>
              </ChartBlock>

              {/* Underserved Segments */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-foreground">Underserved Segments</h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {underservedSegments.map((segment) => (
                    <div key={segment.title} className="rounded-lg border border-success/20 bg-success/5 p-4">
                      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-success/10">
                        <segment.icon className="h-4 w-4 text-success" />
                      </div>
                      <h4 className="mt-3 text-sm font-semibold text-foreground">{segment.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{segment.description}</p>
                      <div className="mt-3">
                        <span className="rounded-md bg-success/15 border border-success/30 px-2 py-0.5 text-xs font-medium text-success">
                          {segment.opportunity} Opportunity
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Positioning */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-5">
                <h3 className="text-sm font-semibold text-foreground">Recommended Positioning Angle</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Based on the market analysis, the strongest differentiation opportunity lies in the
                  <span className="font-medium text-foreground"> vertical SaaS healthcare niche</span> combined with a
                  <span className="font-medium text-foreground"> sub-$30/mo pricing strategy</span> targeting solo founders.
                  This positions against the dominant cluster of $79-149/mo horizontal tools while
                  addressing the compliance gap that only 1 existing competitor covers. Recommend a
                  feature-focused GTM with HIPAA compliance as the primary differentiator and self-serve
                  onboarding to minimize CAC.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  )
}
