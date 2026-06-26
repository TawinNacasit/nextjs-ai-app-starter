"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  type TooltipProps,
  type TooltipContentProps,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { type RevenuePoint } from "@/types/admin";

type RevenueChartProps = {
  readonly data: RevenuePoint[];
  readonly loading: boolean;
  readonly error: string | null;
  readonly onRetry: () => void;
};

const thbFormatter = new Intl.NumberFormat("th-TH", {
  style: "currency",
  currency: "THB",
  maximumFractionDigits: 0,
});

function RevenueTooltip(props: Partial<TooltipContentProps<number, string>>): React.JSX.Element | null {
  const { active, payload, label } = props;
  if (!active || !payload?.length) {
    return null;
  }

  const revenue = payload.find((item) => item.dataKey === "revenue")?.value as number ?? 0;
  const orders = payload.find((item) => item.dataKey === "orders")?.value as number ?? 0;

  return (
    <div className="rounded-lg border bg-background px-3 py-2 text-sm shadow-md">
      <p className="mb-1 text-xs text-muted-foreground">{label}</p>
      <p className="font-medium">{thbFormatter.format(revenue)}</p>
      <p className="text-xs text-muted-foreground">{orders} orders</p>
    </div>
  );
}

export default function RevenueChart({
  data,
  loading,
  error,
  onRetry,
}: RevenueChartProps): React.JSX.Element {
  if (error) {
    return (
      <div className="flex h-[400px] flex-col items-center justify-center gap-4 rounded-xl border bg-card p-8 text-center">
        <p className="text-sm text-destructive">{error}</p>
        <Button size="sm" onClick={onRetry}>
          ลองใหม่
        </Button>
      </div>
    );
  }

  if (loading) {
    return <div className="h-[400px] rounded-xl border bg-card p-8 animate-pulse" />;
  }

  return (
    <section className="h-[400px] rounded-xl border bg-card p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-semibold">Revenue Over Time</h2>
      </div>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              stroke="var(--border)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value: number) => thbFormatter.format(value)}
            />
            <Tooltip content={<RevenueTooltip />} />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="var(--chart-1)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="orders"
              stroke="var(--chart-2)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
