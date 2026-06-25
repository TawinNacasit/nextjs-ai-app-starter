"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  type AdminOrderItem,
  type AdminOrdersResponse,
  type AdminStats,
  type DashboardPeriod,
  type RevenuePoint,
} from "@/types/admin";
import { KpiCard, KpiCardSkeleton } from "@/components/admin/kpi-card";
import { PeriodSelector } from "@/components/admin/period-selector";
import { RecentOrdersTable } from "@/components/admin/recent-orders-table";
import { Button } from "@/components/ui/button";

const DynamicRevenueChart = dynamic(
  () => import("@/components/admin/revenue-chart"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[400px] rounded-xl border bg-card p-8 animate-pulse" />
    ),
  },
);

const thbFormatter = new Intl.NumberFormat("th-TH", {
  style: "currency",
  currency: "THB",
});

async function fetchJson<TResponse>(input: RequestInfo | URL): Promise<TResponse> {
  const response = await fetch(input);

  if (!response.ok) {
    throw new Error("ไม่สามารถโหลดข้อมูลได้");
  }

  return (await response.json()) as TResponse;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง";
}

export default function DashboardClient(): React.JSX.Element {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);

  const [revenue, setRevenue] = useState<RevenuePoint[]>([]);
  const [revenueLoading, setRevenueLoading] = useState(true);
  const [revenueError, setRevenueError] = useState<string | null>(null);

  const [period, setPeriod] = useState<DashboardPeriod>("30d");

  const [orders, setOrders] = useState<AdminOrderItem[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  const fetchStatsAndOrders = useCallback(async (): Promise<void> => {
    setStatsLoading(true);
    setOrdersLoading(true);
    setStatsError(null);
    setOrdersError(null);

    try {
      const [statsData, ordersData] = await Promise.all([
        fetchJson<AdminStats>("/api/admin/stats"),
        fetchJson<AdminOrdersResponse>("/api/admin/orders?limit=5"),
      ]);

      setStats(statsData);
      setOrders(ordersData.orders);
    } catch (error) {
      const message = getErrorMessage(error);
      setStatsError(message);
      setOrdersError(message);
    } finally {
      setStatsLoading(false);
      setOrdersLoading(false);
    }
  }, []);

  const fetchRevenue = useCallback(
    async (selectedPeriod: DashboardPeriod): Promise<void> => {
      setRevenueLoading(true);
      setRevenueError(null);

      try {
        const data = await fetchJson<RevenuePoint[]>(
          `/api/admin/revenue?period=${selectedPeriod}`,
        );
        setRevenue(data);
      } catch (error) {
        setRevenueError(getErrorMessage(error));
      } finally {
        setRevenueLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    let isActive = true;

    window.queueMicrotask(() => {
      if (isActive) {
        void fetchStatsAndOrders();
      }
    });

    const intervalId = window.setInterval(() => {
      void fetchStatsAndOrders();
    }, 30_000);

    return () => {
      isActive = false;
      window.clearInterval(intervalId);
    };
  }, [fetchStatsAndOrders]);

  useEffect(() => {
    let isActive = true;

    window.queueMicrotask(() => {
      if (isActive) {
        void fetchRevenue(period);
      }
    });

    return () => {
      isActive = false;
    };
  }, [fetchRevenue, period]);

  const kpis = useMemo(
    () =>
      stats
        ? [
            {
              title: "Today's Sales",
              value: thbFormatter.format(stats.todaySales),
              description: "ยอดขายวันนี้",
            },
            {
              title: "Today's Orders",
              value: stats.todayOrders,
              description: "คำสั่งซื้อวันนี้",
            },
            {
              title: "Pending Orders",
              value: stats.pendingOrders,
              description: "รอดำเนินการ",
            },
            {
              title: "Total Products",
              value: stats.totalProducts,
              description: "สินค้าทั้งหมด",
            },
            {
              title: "Total Users",
              value: stats.totalUsers,
              description: "ผู้ใช้ทั้งหมด",
            },
          ]
        : [],
    [stats],
  );

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            ภาพรวมยอดขาย คำสั่งซื้อ และสถานะร้านค้า
          </p>
        </div>
        <PeriodSelector value={period} onChange={setPeriod} />
      </div>

      <section aria-label="Dashboard stats">
        {statsError ? (
          <div className="flex min-h-36 flex-col items-center justify-center gap-4 rounded-xl border bg-card p-6 text-center">
            <p className="text-sm text-destructive">{statsError}</p>
            <Button size="sm" onClick={() => void fetchStatsAndOrders()}>
              ลองใหม่
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {statsLoading
              ? Array.from({ length: 5 }).map((_, index) => (
                  <KpiCardSkeleton key={index} />
                ))
              : kpis.map((kpi) => (
                  <KpiCard
                    key={kpi.title}
                    title={kpi.title}
                    value={kpi.value}
                    description={kpi.description}
                  />
                ))}
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,2fr)_minmax(360px,1fr)]">
        <DynamicRevenueChart
          data={revenue}
          loading={revenueLoading}
          error={revenueError}
          onRetry={() => void fetchRevenue(period)}
        />
        <RecentOrdersTable
          orders={orders}
          loading={ordersLoading}
          error={ordersError}
          onRetry={() => void fetchStatsAndOrders()}
        />
      </div>
    </main>
  );
}
