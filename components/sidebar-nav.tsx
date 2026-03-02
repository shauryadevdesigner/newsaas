"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Crosshair,
  Search,
  Rocket,
  FileText,
  Settings,
  Zap,
  MessageSquare,
} from "lucide-react"
import { cn } from "@/lib/utils"

const mainNav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/competitor-intelligence", label: "Competitors", icon: Crosshair },
  { href: "/market-gap", label: "Market Gaps", icon: Search },
  { href: "/growth-strategy", label: "Growth Engine", icon: Rocket },
  { href: "/strategy-chat", label: "Strategy Chat", icon: MessageSquare },
]

const bottomNav = [
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 z-30 flex h-screen w-60 flex-col border-r border-sidebar-border bg-sidebar">
      {/* Logo */}
      <div className="flex h-14 items-center gap-2 px-5">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-foreground">
          <Zap className="h-3.5 w-3.5 text-background" />
        </div>
        <span className="text-sm font-bold tracking-tight text-sidebar-foreground">
          StrategOS
        </span>
        <span className="rounded bg-foreground/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
          AI
        </span>
      </div>

      {/* Main nav */}
      <nav className="flex-1 px-3 py-3">
        <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
          Intelligence
        </p>
        <ul className="flex flex-col gap-0.5" role="navigation" aria-label="Main navigation">
          {mainNav.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-all duration-150",
                    isActive
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  )}
                >
                  <item.icon className={cn("h-4 w-4 shrink-0", isActive ? "text-foreground" : "text-muted-foreground")} />
                  {item.label}
                  {item.href === "/strategy-chat" && (
                    <span className="ml-auto rounded bg-foreground/10 px-1.5 py-0.5 text-[9px] font-semibold text-muted-foreground">
                      NEW
                    </span>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="my-3 h-px bg-sidebar-border/50" />

        <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
          System
        </p>
        <ul className="flex flex-col gap-0.5">
          {bottomNav.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-all duration-150",
                    isActive
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Pro plan usage */}
      <div className="border-t border-sidebar-border px-4 py-3.5">
        <div className="rounded-lg bg-secondary/40 px-3 py-2.5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold text-sidebar-foreground">Pro Plan</p>
            <p className="text-[10px] text-muted-foreground">12 left</p>
          </div>
          <div className="mt-2 h-1 w-full rounded-full bg-sidebar-border">
            <div className="h-1 w-3/5 rounded-full bg-foreground/60" />
          </div>
        </div>
      </div>
    </aside>
  )
}
