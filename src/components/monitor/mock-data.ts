export interface ConsumptionPoint {
  time: string
  watts: number
  kWh: number
  cost: number
}

export interface Alert {
  id: string
  type: "vampiro" | "pico" | "desconexion" | "normal"
  title: string
  description: string
  time: string
}

const BOLIVIA_KWH_RATE = 0.95

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49297
  return x - Math.floor(x)
}

export function generateConsumptionData(): ConsumptionPoint[] {
  const data: ConsumptionPoint[] = []

  for (let hour = 0; hour < 24; hour++) {
    const seed = hour * 1000
    const baseLoad = 400
    const isPeak = hour >= 8 && hour <= 21
    const isNight = hour >= 23 || hour <= 5

    let variation: number
    if (isPeak) {
      variation = seededRandom(seed) * 1500 + 500
    } else if (isNight) {
      variation = seededRandom(seed) * 100 + 50
    } else {
      variation = seededRandom(seed) * 300 + 100
    }

    const watts = Math.round(baseLoad + variation)
    const kWh = Math.round((watts / 1000) * 100) / 100
    const cost = Math.round(kWh * BOLIVIA_KWH_RATE * 100) / 100

    data.push({
      time: `${hour.toString().padStart(2, "0")}:00`,
      watts,
      kWh,
      cost,
    })
  }

  return data
}

export function generateAlerts(): Alert[] {
  return [
    {
      id: "1",
      type: "vampiro",
      title: "Vampiro Detectado",
      description: "Consumo de 120W detectado en modo standby en el TV de la Sala.",
      time: "Hace 15 min",
    },
    {
      id: "2",
      type: "pico",
      title: "Pico de Consumo",
      description: "Se alcanzaron 2,450W a las 20:34 hrs (Horno Microondas + Aire Acondicionado).",
      time: "Hace 1 hora",
    },
    {
      id: "3",
      type: "desconexion",
      title: "Desconexión Súbita",
      description: "El medidor registró una caída a 0W por 3 segundos (posible corte breve).",
      time: "Hace 3 horas",
    },
    {
      id: "4",
      type: "normal",
      title: "Consumo Estable",
      description: "Las últimas 6 horas se mantuvieron dentro del rango normal (350W - 800W).",
      time: "Hace 6 horas",
    },
  ]
}

export const KPI_SUMMARY = {
  currentWatts: 1247,
  totalKwh: 142.3,
  totalCost: 135.18,
  trendWatts: 12,
  trendKwh: -5,
  trendCost: 8,
}
