import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type WattKpiCardProps = {
  readonly icon: ReactNode
  readonly title: string
  readonly value: string
  readonly unit: string
  readonly trend?: number
  readonly trendLabel?: string
}

export function WattKpiCard({
  icon,
  title,
  value,
  unit,
  trend,
  trendLabel,
}: WattKpiCardProps) {
  return (
    <article className="rounded-[16px] border border-border bg-card p-5">
      <div className="mb-4 flex items-center gap-2 text-muted-foreground">
        <span className="text-primary">{icon}</span>
        <span className="text-sm">{title}</span>
      </div>

      <div className="flex items-baseline gap-1.5">
        <span className="font-mono text-[32px] font-bold leading-none tracking-tight text-foreground">
          {value}
        </span>
        <span className="text-sm text-muted-foreground">{unit}</span>
      </div>

      {trend !== undefined ? (
        <div className="mt-2 flex items-center gap-1.5">
          <span
            className={cn(
              "text-xs font-medium",
              trend >= 0 ? "text-secondary" : "text-destructive",
            )}
          >
            {trend >= 0 ? "+" : ""}
            {trend}%
          </span>
          {trendLabel ? (
            <span className="text-xs text-muted-foreground">{trendLabel}</span>
          ) : null}
        </div>
      ) : null}
    </article>
  )
}
