"use client"

import Link from "next/link"
import { ArrowRight, Zap, BarChart3, TrendingUp, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "Features", href: "#features", icon: Zap },
  { label: "How It Works", href: "#how-it-works", icon: BarChart3 },
  { label: "Pricing", href: "#pricing", icon: TrendingUp },
  { label: "Testimonials", href: "#testimonials", icon: Shield },
]

export function CTASection() {
  return (
    <section className="relative px-4 py-24 sm:px-6 md:py-32">
      {/* Grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_transparent_20%,_var(--background)_70%)]"
      />

      <div className="mx-auto max-w-4xl">
        {/* Main CTA card */}
        <div className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm">
          {/* Animated border glow on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.06) 100%)",
            }}
          />

          <div className="relative flex flex-col items-center gap-8 px-6 py-16 sm:px-12 md:py-20">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 rounded-full border border-border/80 bg-secondary/60 px-3 py-1">
              <div className="h-1.5 w-1.5 rounded-full bg-foreground animate-pulse" />
              <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Start building today
              </span>
            </div>

            {/* Headline */}
            <div className="flex flex-col items-center gap-4 text-center">
              <h2 className="text-balance text-4xl font-extrabold tracking-tighter text-foreground sm:text-5xl md:text-6xl">
                Stop guessing.
                <br />
                <span className="bg-gradient-to-b from-foreground to-foreground/50 bg-clip-text text-transparent">
                  Start strategizing.
                </span>
              </h2>
              <p className="mx-auto max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                Join thousands of SaaS founders making data-driven strategic decisions.
                Your first analysis is free.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <Button
                size="lg"
                className="group/btn relative h-12 rounded-full px-8 text-sm font-semibold"
                asChild
              >
                <Link href="/auth/sign-up">
                  Get Started
                  <ArrowRight className="ml-2 size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-12 rounded-full border-border/80 bg-transparent px-8 text-sm font-medium text-foreground hover:bg-secondary/80"
                asChild
              >
                <a href="#pricing">View Pricing</a>
              </Button>
            </div>

            {/* Inline trust signal */}
            <p className="text-xs text-muted-foreground/70">
              No credit card required. Cancel anytime.
            </p>
          </div>
        </div>

        {/* Nav links grid below CTA card */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {navLinks.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.label}
                href={link.href}
                className="group/link flex items-center gap-3 rounded-xl border border-border/40 bg-card/30 px-4 py-3.5 transition-all duration-200 hover:border-border hover:bg-card/60"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary/80">
                  <Icon className="size-3.5 text-muted-foreground transition-colors group-hover/link:text-foreground" />
                </div>
                <span className="text-sm font-medium text-muted-foreground transition-colors group-hover/link:text-foreground">
                  {link.label}
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
