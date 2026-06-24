"use client";
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Zap, Plug, Gauge } from 'lucide-react';
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

const data = [
  { time: '00:00', consumption: 400 },
  { time: '04:00', consumption: 300 },
  { time: '08:00', consumption: 800 },
  { time: '12:00', consumption: 1200 },
  { time: '16:00', consumption: 1000 },
  { time: '20:00', consumption: 500 },
  { time: '23:59', consumption: 450 },
];

const KPIBox = ({ title, value, unit, subValue, icon: Icon }) => (
  <Card className="bg-[#1E1E1E] border-[#2C2C2E] rounded-[16px] p-5">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2 text-[#98989D]">
        <Icon size={20} className="text-[#00E5FF]" />
        <span className="text-sm font-medium">{title}</span>
      </Hdiv>
    </div>
    <div>
      <div className="text-3xl font-bold font-mono text-white">{value}{unit}</div>
      <div className="text-sm text-[#98989D] mt-1">{subValue}</div>
    </div>
  </Card>
);

export default function DashboardPage() {
  const [session, setSession] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    authClient.getSession().then((res) => {
      setSession(res.data);
      setIsLoading(false);
    });
  }, []);

  if (isLoading) return <div className="min-h-screen bg-[#121212] flex items-center justify-center text-white">Loading...</div>;

  if (!session || session.user.role !== 'admin') {
    router.push('/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-[#121212] text-white p-8 font-sans">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold">WattVision Dashboard</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <KPIBox 
          title="Consumo Actual" 
          value="1.2" 
          unit=" kW" 
          subValue="En vivo" 
          icon={Gauge} 
        />
        <KPIBox 
          title="Energía Total" 
          value="45.8" 
          unit=" kWh" 
          subValue="Bs. 32.10" 
          icon={Zap} 
        />
        <KPIBox 
          title="Costo Estimado" 
          value="32.10" 
          unit=" Bs." 
          subValue="Ciclo actual" 
          icon={Plug} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <Card className="bg-[#1E1E1E] border-[#2C2C2E] rounded-[16px] p-6">
            <CardHeader className="px-0 pt-0">
              <CardTitle className="text-white text-xl font-semibold mb-6">Historial de Consumo</CardTitle>
            </CardHeader>
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorConsumption" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00E5FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2C2C2E" vertical={false} />
                  <XAxis 
                    dataKey="time" 
                    stroke="#98989D" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#98989D" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1E1E1E', border: '1px solid #2C2C2E', borderRadius: '8px', color: '#FFFFFF' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="consumption" 
                    stroke="#00E5FF" 
                    fillOpacity={1} 
                    fill="url(#colorConsumption)" 
                    strokeWidth={3} 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-xl font-semibold mb-4">Alertas de Energía</h2>
          <div className="space-y-4">
            <div className="bg-[#3A1C1C] border-l-4 border-[#FF453A] p-4 rounded-r-lg">
              <div className="flex items-center gap-2 text-[#FF453A] font-bold mb-1">
                <Zap size={16} />
                <span>Pico de Consumo</ la</strong>
              </div>
              <p className="text-sm text-white/90">El consumo superó los 2kW en el sector Cocina.</p>
            </div>
            <div className="bg-[#3A1C1 same-color] border-l-4 border-[#FF453A] p-4 rounded-r-lg">
              <div className="flex items-center gap-2 text-[#FF453A] font-bold mb-1">
                <Zap size={16} />
                <span>Carga Vampiro</span>
              </div>
              <p className="text-sm text-white/90">Detección de dispositivos en standby en Dormitorio Principal.</p>
            </div>
            <div className="bg-[#1E1E1E] border border-[#2C2C2E] p-4 rounded-lg">
              <div className="flex items-center gap-2 text-[#32D74B] font-bold mb-1">
                <Zap size={16} />
                <span>Estado del Sistema</span>
              </div>
              <p className="text-sm text-white/90">Todos los medidores están operando normalmente.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

