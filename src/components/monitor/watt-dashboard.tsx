"use client"

import { useMemo } from "react"
import { RiFlashlightFill, RiBarChartBoxFill, RiMoneyDollarCircleFill, RiCircleFill } from "@remixicon/react"
import { WattKpiCard } from "./watt-kpi-card"
import WattConsumptionChart from "./watt-consumption-chart"
import { WattAlertPanel } from "./watt-alert-panel"
import {
  generateConsumptionData,
  generateAlerts,
  KPI_SUMMARY,
} from "./mock-data"

export default function WattDashboard() {
  const chartData = useMemo(() => generateConsumptionData(), [])
  const alerts = useMemo(() => generateAlerts(), [])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            WattVision
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Monitor Eléctrico
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5">
          <RiCircleFill className="size-2.5 text-secondary" />
          <span className="text-xs font-medium text-secondary">En Vivo</span>
        </div>
      </header>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <WattKpiCard
          icon={<RiFlashlightFill className="size-4" />}
          title="Potencia Actual"
          value={KPI_SUMMARY.currentWatts.toLocaleString()}
          unit="W"
          trend={KPI_SUMMARY.trendWatts}
          trendLabel="vs. ayer"
        />
        <WattKpiCard
          icon={<RiBarChartBoxFill className="size-4" />}
          title="Consumo del Día"
          value={KPI_SUMMARY.totalKwh.toFixed(1)}
          unit="kWh"
          trend={KPI_SUMMARY.trendKwh}
          trendLabel={`Bs. ${(KPI_SUMMARY.totalKwh * 0.95).toFixed(2)}`}
        />
        <WattKpiCard
          icon={<RiMoneyDollarCircleFill className="size-4" />}
          title="Costo Estimado"
          value={KPI_SUMMARY.totalCost.toFixed(2)}
          unit="Bs."
          trend={KPI_SUMMARY.trendCost}
          trendLabel="hoy"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <WattConsumptionChart data={chartData} />
        </div>
        <div className="lg:col-span-4">
          <WattAlertPanel alerts={alerts} />
        </div>
      </div>
    </div>
  )
}
