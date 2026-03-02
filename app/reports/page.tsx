"use client"

import { useState } from "react"
import { Download, Trash2, Filter } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { TopHeader } from "@/components/top-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

type ReportType = "Competitor" | "Market" | "Growth"

interface Report {
  id: string
  name: string
  type: ReportType
  date: string
  riskScore: number
  status: string
}

const reports: Report[] = [
  { id: "1", name: "Notion Full Teardown", type: "Competitor", date: "Feb 28, 2026", riskScore: 72, status: "High" },
  { id: "2", name: "Project Management SaaS Gap", type: "Market", date: "Feb 25, 2026", riskScore: 58, status: "Medium" },
  { id: "3", name: "Q1 Growth Roadmap", type: "Growth", date: "Feb 22, 2026", riskScore: 34, status: "Low" },
  { id: "4", name: "Stripe Competitive Analysis", type: "Competitor", date: "Feb 20, 2026", riskScore: 88, status: "Critical" },
  { id: "5", name: "Developer Tools Market", type: "Market", date: "Feb 18, 2026", riskScore: 62, status: "High" },
  { id: "6", name: "PLG Strategy Plan", type: "Growth", date: "Feb 15, 2026", riskScore: 28, status: "Low" },
  { id: "7", name: "Linear Feature Comparison", type: "Competitor", date: "Feb 12, 2026", riskScore: 45, status: "Medium" },
  { id: "8", name: "Healthcare SaaS Opportunity", type: "Market", date: "Feb 10, 2026", riskScore: 51, status: "Medium" },
  { id: "9", name: "Figma Positioning Analysis", type: "Competitor", date: "Feb 8, 2026", riskScore: 61, status: "High" },
  { id: "10", name: "Scale-Up Strategy H2", type: "Growth", date: "Feb 5, 2026", riskScore: 40, status: "Medium" },
]

const typeColors: Record<ReportType, string> = {
  Competitor: "bg-primary/15 text-primary border-primary/30",
  Market: "bg-chart-2/15 text-chart-2 border-chart-2/30",
  Growth: "bg-success/15 text-success border-success/30",
}

const riskColor: Record<string, string> = {
  Low: "bg-success/15 text-success border-success/30",
  Medium: "bg-warning/15 text-warning border-warning/30",
  High: "bg-destructive/15 text-destructive border-destructive/30",
  Critical: "bg-destructive/25 text-destructive border-destructive/40",
}

export default function ReportsPage() {
  const [filter, setFilter] = useState<string>("all")

  const filtered = filter === "all" ? reports : reports.filter((r) => r.type === filter)

  return (
    <AppShell>
      <TopHeader title="Reports" subtitle="View and export all generated reports" />
      <div className="p-6">
        <div className="mx-auto max-w-5xl">
          {/* Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-44 bg-input text-foreground">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent className="bg-popover text-popover-foreground">
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Competitor">Competitor</SelectItem>
                  <SelectItem value="Market">Market</SelectItem>
                  <SelectItem value="Growth">Growth</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button size="sm" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
              <Download className="h-3.5 w-3.5" />
              Export All (PDF)
            </Button>
          </div>

          {/* Table */}
          <div className="mt-4 rounded-lg border border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-xs text-muted-foreground">Report Name</TableHead>
                  <TableHead className="text-xs text-muted-foreground">Type</TableHead>
                  <TableHead className="text-xs text-muted-foreground">Date</TableHead>
                  <TableHead className="text-xs text-muted-foreground">Risk Score</TableHead>
                  <TableHead className="text-right text-xs text-muted-foreground">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((report) => (
                  <TableRow key={report.id} className="border-border">
                    <TableCell className="font-medium text-foreground">{report.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn(typeColors[report.type])}>
                        {report.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{report.date}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn(riskColor[report.status])}>
                        {report.riskScore} - {report.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
                          <Download className="h-3.5 w-3.5" />
                          <span className="sr-only">Export report</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive">
                          <Trash2 className="h-3.5 w-3.5" />
                          <span className="sr-only">Delete report</span>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Summary */}
          <div className="mt-4 flex items-center justify-between rounded-lg border border-border bg-card px-5 py-3">
            <p className="text-sm text-muted-foreground">
              Showing {filtered.length} of {reports.length} reports
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-xs text-muted-foreground">{reports.filter(r => r.type === "Competitor").length} Competitor</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-chart-2" />
                <span className="text-xs text-muted-foreground">{reports.filter(r => r.type === "Market").length} Market</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-success" />
                <span className="text-xs text-muted-foreground">{reports.filter(r => r.type === "Growth").length} Growth</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
