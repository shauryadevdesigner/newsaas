"use client"

import { Crosshair, Search, Rocket, FileText, Shield, BarChart3, type LucideIcon } from "lucide-react"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { cn } from "@/lib/utils"

interface FeatureItem {
  icon: LucideIcon
  title: string
  description: string
}

const features: FeatureItem[] = [
  {
    icon: Crosshair,
    title: "Competitor Intelligence",
    description:
      "Deep-dive teardowns of any SaaS competitor. Business model analysis, positioning scores, growth signals, and moat assessments -- all generated in minutes.",
  },
  {
    icon: Search,
    title: "Market Gap Analyzer",
    description:
      "Identify underserved segments, pricing whitespace, and unmet needs in your market. Visualize saturation levels and discover blue-ocean opportunities.",
  },
  {
    icon: Rocket,
    title: "Growth Strategy Engine",
    description:
      "AI-generated growth roadmaps with channel ROI rankings, bottleneck identification, and 6-month execution plans tailored to your stage and budget.",
  },
  {
    icon: BarChart3,
    title: "Executive Dashboard",
    description:
      "Real-time KPI tracking, risk score trends, and strategic insights aggregated across all your analyses. One view for everything that matters.",
  },
  {
    icon: FileText,
    title: "Exportable Reports",
    description:
      "Investor-ready reports with professional formatting. Export to PDF, share with your team, or present to your board with confidence.",
  },
  {
    icon: Shield,
    title: "Risk Monitoring",
    description:
      "Continuous competitive risk scoring with automated alerts. Know when market dynamics shift before your competitors do.",
  },
]

interface GridItemProps {
  area: string
  icon: LucideIcon
  title: string
  description: string
}

function GridItem({ area, icon: Icon, title, description }: GridItemProps) {
  return (
    <li className={cn("min-h-[14rem] list-none", area)}>
      <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          borderWidth={3}
        />
        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6 shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)] md:p-6">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
              <Icon className="h-4 w-4 text-foreground" />
            </div>
            <div className="space-y-3">
              <h3 className="pt-0.5 text-xl font-semibold leading-[1.375rem] tracking-[-0.04em] text-balance text-foreground md:text-2xl md:leading-[1.875rem]">
                {title}
              </h3>
              <p className="text-sm leading-[1.125rem] text-muted-foreground md:text-base md:leading-[1.375rem]">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}

export function FeaturesSection() {
  return (
    <section id="features" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Core Capabilities
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to outmaneuver competitors
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Six powerful modules working together to give you a complete strategic
            advantage. Each one is powered by AI trained on thousands of SaaS companies.
          </p>
        </div>

        <ul className="mt-16 grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-4 xl:max-h-[34rem] xl:grid-rows-2">
          <GridItem
            area="md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]"
            icon={features[0].icon}
            title={features[0].title}
            description={features[0].description}
          />
          <GridItem
            area="md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]"
            icon={features[1].icon}
            title={features[1].title}
            description={features[1].description}
          />
          <GridItem
            area="md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]"
            icon={features[2].icon}
            title={features[2].title}
            description={features[2].description}
          />
          <GridItem
            area="md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]"
            icon={features[3].icon}
            title={features[3].title}
            description={features[3].description}
          />
          <GridItem
            area="md:[grid-area:3/1/4/7] xl:[grid-area:2/8/3/11]"
            icon={features[4].icon}
            title={features[4].title}
            description={features[4].description}
          />
          <GridItem
            area="md:[grid-area:3/7/4/13] xl:[grid-area:2/11/3/13]"
            icon={features[5].icon}
            title={features[5].title}
            description={features[5].description}
          />
        </ul>
      </div>
    </section>
  )
}
