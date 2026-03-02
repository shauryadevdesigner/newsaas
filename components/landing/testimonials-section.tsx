"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface TestimonialAuthor {
  name: string
  handle: string
  avatar: string
  initials: string
}

interface MarqueeCardProps {
  author: TestimonialAuthor
  text: string
}

function TestimonialCard({ author, text }: MarqueeCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-lg border-t",
        "bg-gradient-to-b from-muted/50 to-muted/10",
        "p-4 text-start sm:p-6",
        "hover:from-muted/60 hover:to-muted/20",
        "max-w-[320px] sm:max-w-[320px]",
        "transition-colors duration-300"
      )}
    >
      <div className="flex items-center gap-3">
        <Avatar className="h-12 w-12">
          <AvatarImage src={author.avatar} alt={author.name} />
          <AvatarFallback>{author.initials}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col items-start">
          <h3 className="text-md font-semibold leading-none text-foreground">
            {author.name}
          </h3>
          <p className="text-sm text-muted-foreground">{author.handle}</p>
        </div>
      </div>
      <p className="sm:text-md mt-4 text-sm text-muted-foreground">{text}</p>
    </div>
  )
}

const marqueeTestimonials = [
  {
    author: {
      name: "Sarah Chen",
      handle: "@sarahchen_ceo",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
      initials: "SC",
    },
    text: "StrategOS completely changed how we approach competitive strategy. We identified a $2M revenue opportunity our team had overlooked for months.",
  },
  {
    author: {
      name: "Marcus Williams",
      handle: "@marcusw",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      initials: "MW",
    },
    text: "The market gap analyzer alone is worth 10x the subscription. We repositioned our pricing and saw 40% higher conversion.",
  },
  {
    author: {
      name: "Anika Patel",
      handle: "@anikapatel",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
      initials: "AP",
    },
    text: "I used to spend 20+ hours a month on competitive research. Now I get better insights in under 10 minutes. This is a game changer.",
  },
  {
    author: {
      name: "James Liu",
      handle: "@jamesliu_dev",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      initials: "JL",
    },
    text: "The growth strategy engine gave us a 6-month roadmap that outperformed our internal consulting team's recommendations. Incredible ROI.",
  },
  {
    author: {
      name: "Elena Rossi",
      handle: "@elenarossi",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face",
      initials: "ER",
    },
    text: "We used the competitor teardown before our Series B pitch. Our investors were blown away by the depth of our market analysis.",
  },
]

const animatedTestimonials = [
  {
    quote:
      "StrategOS gave us the intelligence edge we needed. Within two weeks of using it, we discovered three underserved segments that now drive 35% of our new revenue.",
    name: "Sarah Chen",
    designation: "CEO at DataSync",
    src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    quote:
      "The competitor teardowns are ridiculously thorough. It's like having a top-tier strategy consultant on call 24/7 for a fraction of the cost.",
    name: "Marcus Williams",
    designation: "Founder at ShipFast.io",
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    quote:
      "We were flying blind on pricing until StrategOS showed us exactly where the whitespace was. Our ARPU jumped 60% after repositioning based on its analysis.",
    name: "Anika Patel",
    designation: "VP Strategy at CloudBase",
    src: "https://images.unsplash.com/photo-1623582854588-d60de57fa33f?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
]

function AnimatedTestimonials({
  testimonials,
  autoplay = false,
}: {
  testimonials: typeof animatedTestimonials
  autoplay?: boolean
}) {
  const [active, setActive] = useState(0)

  const handleNext = () => {
    setActive((prev) => (prev + 1) % testimonials.length)
  }

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const isActive = (index: number) => index === active

  useEffect(() => {
    if (autoplay) {
      const interval = setInterval(handleNext, 5000)
      return () => clearInterval(interval)
    }
  }, [autoplay])

  const randomRotateY = () => Math.floor(Math.random() * 21) - 10

  return (
    <div className="mx-auto max-w-sm px-4 py-16 md:max-w-4xl md:px-8 lg:px-12">
      <div className="relative grid grid-cols-1 gap-20 md:grid-cols-2">
        <div>
          <div className="relative h-80 w-full">
            <AnimatePresence>
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.src}
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    z: -100,
                    rotate: randomRotateY(),
                  }}
                  animate={{
                    opacity: isActive(index) ? 1 : 0.7,
                    scale: isActive(index) ? 1 : 0.95,
                    z: isActive(index) ? 0 : -100,
                    rotate: isActive(index) ? 0 : randomRotateY(),
                    zIndex: isActive(index)
                      ? 999
                      : testimonials.length + 2 - index,
                    y: isActive(index) ? [0, -80, 0] : 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    z: 100,
                    rotate: randomRotateY(),
                  }}
                  transition={{
                    duration: 0.4,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 origin-bottom"
                >
                  <img
                    src={testimonial.src}
                    alt={testimonial.name}
                    draggable={false}
                    crossOrigin="anonymous"
                    className="h-full w-full rounded-3xl object-cover object-center"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
        <div className="flex flex-col justify-between py-4">
          <motion.div
            key={active}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            <h3 className="text-2xl font-bold text-foreground">
              {testimonials[active].name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {testimonials[active].designation}
            </p>
            <motion.p className="mt-8 text-lg text-muted-foreground">
              {testimonials[active].quote.split(" ").map((word, index) => (
                <motion.span
                  key={index}
                  initial={{ filter: "blur(10px)", opacity: 0, y: 5 }}
                  animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.2,
                    ease: "easeInOut",
                    delay: 0.02 * index,
                  }}
                  className="inline-block"
                >
                  {word}&nbsp;
                </motion.span>
              ))}
            </motion.p>
          </motion.div>
          <div className="flex gap-4 pt-12 md:pt-0">
            <button
              onClick={handlePrev}
              className="group/button flex h-7 w-7 items-center justify-center rounded-full bg-secondary"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5 text-foreground transition-transform duration-300 group-hover/button:rotate-12" />
            </button>
            <button
              onClick={handleNext}
              className="group/button flex h-7 w-7 items-center justify-center rounded-full bg-secondary"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5 text-foreground transition-transform duration-300 group-hover/button:-rotate-12" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-background py-12 text-foreground sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center sm:gap-16">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 px-4 sm:gap-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Testimonials
          </span>
          <h2 className="max-w-[720px] text-balance text-3xl font-semibold leading-tight text-foreground sm:text-5xl sm:leading-tight">
            Trusted by SaaS leaders worldwide
          </h2>
          <p className="text-md max-w-[600px] font-medium text-muted-foreground sm:text-xl">
            Join thousands of founders who run smarter strategy with StrategOS
          </p>
        </div>

        {/* Marquee carousel */}
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <div className="group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)] [--duration:35s]">
            <div className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee group-hover:[animation-play-state:paused]">
              {[...Array(4)].map((_, setIndex) =>
                marqueeTestimonials.map((testimonial, i) => (
                  <TestimonialCard key={`${setIndex}-${i}`} {...testimonial} />
                ))
              )}
            </div>
          </div>

          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-background sm:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-background sm:block" />
        </div>
      </div>

      {/* Animated testimonials with image stack */}
      <AnimatedTestimonials testimonials={animatedTestimonials} autoplay />
    </section>
  )
}
