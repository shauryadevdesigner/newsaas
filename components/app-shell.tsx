"use client"

import { SidebarNav } from "@/components/sidebar-nav"

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <SidebarNav />
      <main className="ml-60 flex-1">
        {children}
      </main>
    </div>
  )
}
