interface ChartBlockProps {
  title: string
  subtitle?: string
  children: React.ReactNode
}

export function ChartBlock({ title, subtitle, children }: ChartBlockProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-card-foreground">{title}</h3>
        {subtitle && (
          <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>
        )}
      </div>
      <div className="h-64">
        {children}
      </div>
    </div>
  )
}
