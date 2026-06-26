"use client"

import { RiAlertFill, RiFlashlightFill, RiBatteryChargeFill, RiPlugLine } from "@remixicon/react"
import { cn } from "@/lib/utils"
import type { Alert } from "./mock-data"

type WattAlertPanelProps = {
  readonly alerts: Alert[]
}

const alertIcons: Record<Alert["type"], React.ReactNode> = {
  vampiro: <RiFlashlightFill className="size-4 shrink-0 text-destructive" />,
  pico: <RiBatteryChargeFill className="size-4 shrink-0 text-destructive" />,
  desconexion: <RiPlugLine className="size-4 shrink-0 text-destructive" />,
  normal: <RiAlertFill className="size-4 shrink-0 text-secondary" />,
}

export function WattAlertPanel({ alerts }: WattAlertPanelProps) {
  return (
    <aside className="rounded-[16px] border border-border bg-card p-5">
      <div className="mb-4 flex items-center gap-2">
        <RiAlertFill className="size-5 text-primary" />
        <h2 className="text-sm font-semibold text-foreground">Alertas</h2>
      </div>

      <div className="flex flex-col gap-2.5">
        {alerts.map((alert) => (
          <article
            key={alert.id}
            className={cn(
              "rounded-[12px] border-l-[4px] bg-[#3A1C1C] px-3.5 py-3",
              alert.type === "normal"
                ? "border-l-secondary"
                : "border-l-destructive",
            )}
          >
            <div className="flex items-start gap-2.5">
              {alertIcons[alert.type]}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p
                    className={cn(
                      "text-xs font-semibold",
                      alert.type === "normal"
                        ? "text-secondary"
                        : "text-destructive",
                    )}
                  >
                    {alert.title}
                  </p>
                  <span className="shrink-0 text-[11px] text-[#98989D]">
                    {alert.time}
                  </span>
                </div>
                <p className="mt-0.5 text-[13px] leading-relaxed text-[#FFFFFF]">
                  {alert.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </aside>
  )
}
