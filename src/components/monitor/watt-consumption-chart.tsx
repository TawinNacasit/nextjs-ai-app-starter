"use client"

import { useMemo } from "react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import type { ConsumptionPoint } from "./mock-data"
import { RiSpeedUpLine } from "@remixicon/react"

type WattConsumptionChartProps = {
  readonly data: ConsumptionPoint[]
}

function WattTooltip({
  active,
  payload,
  label,
}: {
  readonly active?: boolean
  readonly   payload?: Array<{ value: number; payload: ConsumptionPoint }>
  readonly label?: string
}) {
  if (!active || !payload?.length) return null

  const kWh = payload[0].value
  const point = payload[0].payload
  const cost = point.cost
  const watts = point.watts

  return (
    <div className="rounded-lg border border-border bg-card px-3 py-2 text-sm shadow-md">
      <p className="mb-1 text-xs text-muted-foreground">{label}</p>
      <p className="font-mono font-bold text-primary">{kWh.toFixed(2)} kWh</p>
      <p className="font-mono text-xs text-muted-foreground">
        {watts.toLocaleString()} W &middot; Bs. {cost.toFixed(2)}
      </p>
    </div>
  )
}

export default function WattConsumptionChart({
  data,
}: WattConsumptionChartProps) {
  const gradientId = useMemo(() => "wattGradient", [])

  return (
    <section className="rounded-[16px] border border-border bg-card p-5">
      <div className="mb-5 flex items-center gap-2">
        <RiSpeedUpLine className="size-5 text-primary" />
        <h2 className="text-sm font-semibold text-foreground">
          Consumo (kWh)
        </h2>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -16 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00E5FF" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#30D158" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#2C2C2E"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="time"
              tick={{ fontSize: 11, fill: "#98989D" }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
              tickFormatter={(v: string) => v}
            />

            <YAxis
              tick={{ fontSize: 11, fill: "#98989D" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => `${v} kWh`}
              width={60}
            />

            <Tooltip content={<WattTooltip />} />

            <Area
              type="monotone"
              dataKey="kWh"
              stroke="#00E5FF"
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              dot={false}
              activeDot={{ r: 4, fill: "#00E5FF", stroke: "#121212", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
