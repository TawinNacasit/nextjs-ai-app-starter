import type { Metadata } from "next"
import WattDashboard from "@/components/monitor/watt-dashboard"

export const metadata: Metadata = {
  title: "WattVision | Monitor Eléctrico",
  description:
    "Monitoreo de consumo eléctrico en tiempo real con alertas de vampiros energéticos.",
}

export default function MonitorPage() {
  return <WattDashboard />
}
