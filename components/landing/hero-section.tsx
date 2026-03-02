"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Zap, ArrowRightIcon, BarChart3 } from "lucide-react"
import { LogoCloud } from "@/components/ui/logo-cloud-3"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative mx-auto w-full max-w-5xl overflow-hidden">
      {/* Grid pattern background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />
      {/* Soft top-center glow gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at 50% 0%, rgba(255,255,255,0.045) 0%, transparent 70%),
            radial-gradient(ellipse at center, transparent 30%, var(--background) 75%)
          `,
        }}
      />

      {/* Main content */}
      <div className="relative flex flex-col items-center justify-center gap-4 pt-24 pb-20 md:pt-28 md:pb-24">
        <a
          className={cn(
            "group mx-auto flex w-fit items-center gap-3 rounded-full border bg-card px-3 py-1 shadow-sm",
            "fade-in slide-in-from-bottom-10 animate-in fill-mode-backwards transition-all delay-500 duration-500 ease-out"
          )}
          href="#features"
        >
          <Zap className="size-3 text-muted-foreground" />
          <span className="text-xs text-foreground/80">AI-powered strategic intelligence</span>
          <span className="block h-4 border-l" />
          <ArrowRightIcon className="size-3 text-muted-foreground duration-150 ease-out group-hover:translate-x-1" />
        </a>

        <h1
          className={cn(
            "fade-in slide-in-from-bottom-10 animate-in fill-mode-backwards text-center font-extrabold tracking-tighter delay-100 duration-500 ease-out",
            "text-balance text-5xl leading-[1.05] sm:text-6xl md:text-7xl lg:text-[5.25rem] lg:leading-[1]"
          )}
        >
          Your Unfair Advantage
          <br />
          <span className="bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-transparent">
            in SaaS Strategy
          </span>
        </h1>

        <p className="fade-in slide-in-from-bottom-10 mx-auto max-w-md animate-in fill-mode-backwards text-center text-base leading-relaxed text-muted-foreground delay-200 duration-500 ease-out sm:text-lg">
          Competitor teardowns, market gap analysis,
          <br className="hidden sm:block" />
          {" "}and growth strategies -- all generated in minutes.
        </p>

        <div className="fade-in slide-in-from-bottom-10 flex animate-in flex-row flex-wrap items-center justify-center gap-3 fill-mode-backwards pt-1 delay-300 duration-500 ease-out">
          <Button className="rounded-full" size="lg" variant="secondary" asChild>
            <a href="#how-it-works">
              <BarChart3 className="size-4 mr-2" />
              See How It Works
            </a>
          </Button>
          <Button className="rounded-full" size="lg" asChild>
            <Link href="/auth/sign-up">
              Get Started
              <ArrowRightIcon className="size-4 ms-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export function LogosSection() {
  return (
    <section className="relative space-y-3 pt-5 pb-8">
      {/* Animated shimmer divider line */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px animate-shimmer-line" />
      <h2 className="text-center text-sm font-medium text-muted-foreground tracking-tight md:text-base">
        Trusted by <span className="text-foreground">{"2,400+ SaaS founders"}</span>
      </h2>
      <div className="relative z-10 mx-auto max-w-4xl">
        <LogoCloud logos={logos} />
      </div>
    </section>
  )
}

const logos = [
  {
    src: "https://storage.efferd.com/logo/nvidia-wordmark.svg",
    alt: "Nvidia Logo",
  },
  {
    src: "https://storage.efferd.com/logo/supabase-wordmark.svg",
    alt: "Supabase Logo",
  },
  {
    src: "https://storage.efferd.com/logo/openai-wordmark.svg",
    alt: "OpenAI Logo",
  },
  {
    src: "https://storage.efferd.com/logo/vercel-wordmark.svg",
    alt: "Vercel Logo",
  },
  {
    src: "https://storage.efferd.com/logo/github-wordmark.svg",
    alt: "GitHub Logo",
  },
  {
    src: "https://storage.efferd.com/logo/claude-wordmark.svg",
    alt: "Claude AI Logo",
  },
]
