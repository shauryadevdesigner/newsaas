"use client"

import React, { useState, useEffect, useRef } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import {
  Search,
  Layers,
  Zap,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Target,
  Users,
  Award,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Step {
  icon: React.ReactNode
  title: string
  description: string
  benefits: string[]
  image: string
}

const steps: Step[] = [
  {
    icon: <Search className="size-6" />,
    title: "Enter Your Market",
    description:
      "Add your company details, target market, and top competitors. Our AI begins crawling thousands of data points instantly.",
    benefits: [
      "Auto-detect competitors from your domain",
      "AI-powered market category mapping",
      "Instant data ingestion from public sources",
    ],
    image: "/images/step-research.jpg",
  },
  {
    icon: <Layers className="size-6" />,
    title: "Get AI-Powered Analysis",
    description:
      "Within minutes, receive competitor teardowns, market gap reports, and positioning scores based on real-time intelligence.",
    benefits: [
      "Business model & pricing teardowns",
      "Market saturation scoring",
      "Positioning strength radar analysis",
    ],
    image: "/images/step-analyze.jpg",
  },
  {
    icon: <Zap className="size-6" />,
    title: "Act on Strategic Insights",
    description:
      "Use AI-generated growth playbooks, channel recommendations, and execution timelines to make decisive moves.",
    benefits: [
      "6-month growth roadmap generation",
      "Channel ROI ranking and prioritization",
      "Export reports for investors & team",
    ],
    image: "/images/step-execute.jpg",
  },
]

export function HowItWorksSection() {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 })
  const autoPlayInterval = 4500

  useEffect(() => {
    if (!isInView) return

    const timer = setInterval(() => {
      if (progress < 100) {
        setProgress((prev) => prev + 100 / (autoPlayInterval / 100))
      } else {
        setCurrentStep((prev) => (prev + 1) % steps.length)
        setProgress(0)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [progress, isInView])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative w-full overflow-hidden border-y border-border py-16 md:py-24"
    >
      {/* Background blurs */}
      <motion.div
        className="absolute right-10 top-20 h-64 w-64 rounded-full bg-foreground/5 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 left-10 h-80 w-80 rounded-full bg-foreground/5 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <div className="container relative z-10 mx-auto px-4">
        {/* Header */}
        <motion.div
          className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.span
            className="inline-flex items-center gap-2 font-medium text-foreground"
            variants={itemVariants}
          >
            <Sparkles className="size-4" />
            Simple Process
          </motion.span>
          <motion.h2
            className="mt-2 text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl"
            variants={itemVariants}
          >
            How It Works
          </motion.h2>
          <motion.p
            className="mt-4 text-lg text-muted-foreground"
            variants={itemVariants}
          >
            From raw market data to strategic action in three steps. Our AI does
            the heavy lifting so you can focus on execution.
          </motion.p>
        </motion.div>

        {/* Two-column grid */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Step cards */}
          <motion.div
            className="order-2 space-y-4 lg:order-1"
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className={cn(
                  "relative cursor-pointer overflow-hidden rounded-xl border p-5 transition-all duration-500",
                  index === currentStep
                    ? "scale-[1.02] border-foreground/20 bg-card shadow-lg"
                    : "border-border bg-card/50 hover:border-foreground/10"
                )}
                variants={itemVariants}
                onClick={() => {
                  setCurrentStep(index)
                  setProgress(0)
                }}
                whileHover={{
                  scale: index === currentStep ? 1.02 : 1.01,
                }}
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-lg transition-colors duration-300",
                      index === currentStep
                        ? "bg-foreground text-background"
                        : "bg-secondary text-muted-foreground"
                    )}
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {index <= currentStep ? (
                      <CheckCircle className="size-5" />
                    ) : (
                      step.icon
                    )}
                  </motion.div>

                  <div className="flex-1">
                    <div className="mb-1 flex items-center justify-between">
                      <h3 className="text-lg font-semibold">{step.title}</h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        Step {index + 1}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>

                    <AnimatePresence>
                      {index === currentStep && (
                        <motion.ul
                          className="mt-3 space-y-1.5"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          {step.benefits.map((benefit, bIdx) => (
                            <motion.li
                              key={bIdx}
                              className="flex items-center gap-2 text-sm"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: bIdx * 0.1 }}
                            >
                              <div className="size-1.5 shrink-0 rounded-full bg-foreground" />
                              <span className="text-muted-foreground">
                                {benefit}
                              </span>
                            </motion.li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Progress bar */}
                {index === currentStep && (
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-foreground"
                    initial={{ width: "0%" }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.1 }}
                  />
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Image panel */}
          <motion.div
            className="relative order-1 h-[360px] overflow-hidden rounded-2xl border border-border md:h-[460px] lg:order-2 lg:h-[520px]"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={
              isInView
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.9 }
            }
            transition={{ duration: 0.8 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                className="absolute inset-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src={steps[currentStep].image}
                  alt={steps[currentStep].title}
                  className="size-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

                <motion.div
                  className="absolute inset-x-6 bottom-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="rounded-lg border border-border bg-card/90 p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-lg bg-foreground/10 text-foreground">
                        {steps[currentStep].icon}
                      </div>
                      <div>
                        <h4 className="font-semibold">
                          {steps[currentStep].title}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          Step {currentStep + 1} of {steps.length}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <motion.div
              className="absolute -right-4 -top-4 size-24 rounded-full bg-foreground/10 blur-2xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>

        {/* Bottom stats */}
        <motion.div
          className="mt-14 flex flex-wrap items-center justify-center gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={
            isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
          }
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-foreground/10">
              <Users className="size-5 text-foreground" />
            </div>
            <div>
              <div className="text-2xl font-bold">2,400+</div>
              <div className="text-sm text-muted-foreground">SaaS Founders</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-foreground/10">
              <Target className="size-5 text-foreground" />
            </div>
            <div>
              <div className="text-2xl font-bold">12,000+</div>
              <div className="text-sm text-muted-foreground">
                Analyses Generated
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-foreground/10">
              <Award className="size-5 text-foreground" />
            </div>
            <div>
              <div className="text-2xl font-bold">4.9 / 5</div>
              <div className="text-sm text-muted-foreground">
                Average Rating
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <Button size="lg" className="group rounded-full" asChild>
            <Link href="/auth/sign-up">
              Get Started Now
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
