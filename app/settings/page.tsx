"use client"

import { AppShell } from "@/components/app-shell"
import { TopHeader } from "@/components/top-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function SettingsPage() {
  return (
    <AppShell>
      <TopHeader title="Settings" subtitle="Manage your workspace and preferences" />
      <div className="p-6">
        <div className="mx-auto max-w-3xl flex flex-col gap-6">
          {/* Profile */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-sm font-semibold text-card-foreground">Profile</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">Manage your account details</p>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="text-xs font-medium text-muted-foreground">Full Name</label>
                <Input id="fullName" defaultValue="John Doe" className="mt-1 bg-input text-foreground" />
              </div>
              <div>
                <label htmlFor="email" className="text-xs font-medium text-muted-foreground">Email</label>
                <Input id="email" defaultValue="john@acmecorp.com" className="mt-1 bg-input text-foreground" />
              </div>
              <div>
                <label htmlFor="company" className="text-xs font-medium text-muted-foreground">Company</label>
                <Input id="company" defaultValue="Acme Corp" className="mt-1 bg-input text-foreground" />
              </div>
              <div>
                <label htmlFor="role" className="text-xs font-medium text-muted-foreground">Role</label>
                <Select defaultValue="founder">
                  <SelectTrigger className="mt-1 bg-input text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover text-popover-foreground">
                    <SelectItem value="founder">Founder / CEO</SelectItem>
                    <SelectItem value="cto">CTO</SelectItem>
                    <SelectItem value="product">VP Product</SelectItem>
                    <SelectItem value="growth">Head of Growth</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-4">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">Save Changes</Button>
            </div>
          </div>

          {/* Workspace */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-sm font-semibold text-card-foreground">Workspace</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">Configure your workspace settings</p>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="workspaceName" className="text-xs font-medium text-muted-foreground">Workspace Name</label>
                <Input id="workspaceName" defaultValue="Acme Corp" className="mt-1 bg-input text-foreground" />
              </div>
              <div>
                <label htmlFor="industry" className="text-xs font-medium text-muted-foreground">Industry</label>
                <Select defaultValue="saas">
                  <SelectTrigger className="mt-1 bg-input text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover text-popover-foreground">
                    <SelectItem value="saas">SaaS</SelectItem>
                    <SelectItem value="fintech">Fintech</SelectItem>
                    <SelectItem value="healthtech">Healthtech</SelectItem>
                    <SelectItem value="devtools">Developer Tools</SelectItem>
                    <SelectItem value="ecommerce">E-Commerce</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-sm font-semibold text-card-foreground">Notifications</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">Control what alerts you receive</p>
            <div className="mt-4 flex flex-col gap-4">
              {[
                { id: "analysis-complete", label: "Analysis Complete", description: "Get notified when a competitor analysis finishes", defaultChecked: true },
                { id: "risk-alerts", label: "Risk Alerts", description: "Receive alerts when risk scores exceed thresholds", defaultChecked: true },
                { id: "weekly-digest", label: "Weekly Digest", description: "Summary of all analyses and market changes", defaultChecked: false },
                { id: "new-features", label: "Product Updates", description: "Learn about new features and improvements", defaultChecked: false },
              ].map((item) => (
                <div key={item.id}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                    <Switch defaultChecked={item.defaultChecked} aria-label={item.label} />
                  </div>
                  <Separator className="mt-4 bg-border" />
                </div>
              ))}
            </div>
          </div>

          {/* Plan */}
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-card-foreground">Current Plan</h2>
                <p className="mt-0.5 text-xs text-muted-foreground">Manage your subscription</p>
              </div>
              <div className="rounded-md bg-primary/15 border border-primary/30 px-3 py-1">
                <span className="text-sm font-medium text-primary">Pro - $149/mo</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4">
              <div className="rounded-md border border-border bg-secondary/50 p-3 text-center">
                <p className="text-2xl font-semibold text-foreground">20</p>
                <p className="text-xs text-muted-foreground">Analyses / month</p>
              </div>
              <div className="rounded-md border border-border bg-secondary/50 p-3 text-center">
                <p className="text-2xl font-semibold text-foreground">12</p>
                <p className="text-xs text-muted-foreground">Remaining</p>
              </div>
              <div className="rounded-md border border-border bg-secondary/50 p-3 text-center">
                <p className="text-2xl font-semibold text-foreground">Mar 1</p>
                <p className="text-xs text-muted-foreground">Renewal Date</p>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <Button size="sm" variant="outline" className="border-border text-foreground">Manage Billing</Button>
              <Button size="sm" variant="outline" className="border-border text-foreground">Upgrade Plan</Button>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-6">
            <h2 className="text-sm font-semibold text-destructive">Danger Zone</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">Irreversible actions</p>
            <div className="mt-4 flex gap-3">
              <Button size="sm" variant="outline" className="border-destructive/30 text-destructive hover:bg-destructive/10">
                Delete Workspace
              </Button>
              <Button size="sm" variant="outline" className="border-destructive/30 text-destructive hover:bg-destructive/10">
                Export All Data
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
