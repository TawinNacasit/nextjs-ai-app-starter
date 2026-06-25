import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type AdminOrderItem, type AdminOrderStatus } from "@/types/admin";

type OrderItemProps = {
  readonly item: AdminOrderItem;
};

type RecentOrdersTableProps = {
  readonly orders: AdminOrderItem[];
  readonly loading: boolean;
  readonly error: string | null;
  readonly onRetry: () => void;
};

const thbFormatter = new Intl.NumberFormat("th-TH", {
  style: "currency",
  currency: "THB",
});

const statusClassNames: Record<AdminOrderStatus, string> = {
  pending: "bg-amber-500/15 text-amber-400",
  completed: "bg-emerald-500/15 text-emerald-400",
  cancelled: "bg-rose-500/15 text-rose-400",
  delivered: "bg-emerald-500/15 text-emerald-400",
  received: "bg-sky-500/15 text-sky-400",
  processing: "bg-cyan-500/15 text-cyan-300",
};

export function OrderRow({ item }: OrderItemProps): React.JSX.Element {
  const formattedAmount = thbFormatter.format(item.totalAmount);
  const formattedDate = new Date(item.createdAt).toLocaleDateString("th-TH");

  return (
    <tr className="border-b transition-colors last:border-0 hover:bg-muted/50">
      <td className="px-4 py-3 text-sm">{item.id.slice(0, 8)}</td>
      <td className="px-4 py-3 text-sm font-medium">{item.customerName}</td>
      <td className="px-4 py-3 text-sm text-muted-foreground">
        {item.customerEmail}
      </td>
      <td className="px-4 py-3 text-right text-sm font-semibold">
        {formattedAmount}
      </td>
      <td className="px-4 py-3 text-center text-sm">
        <Badge
          variant="ghost"
          className={cn(
            "uppercase tracking-wide",
            statusClassNames[item.status] ?? "bg-muted text-muted-foreground",
          )}
        >
          {item.status}
        </Badge>
      </td>
      <td className="px-4 py-3 text-right text-sm text-muted-foreground">
        {formattedDate}
      </td>
    </tr>
  );
}

function OrdersSkeleton(): React.JSX.Element {
  return (
    <div className="rounded-xl border bg-card p-6 animate-pulse">
      <div className="mb-5 h-5 w-36 rounded bg-muted" />
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="mb-3 grid grid-cols-[1fr_2fr_1fr] gap-3">
          <div className="h-5 rounded bg-muted" />
          <div className="h-5 rounded bg-muted" />
          <div className="h-5 rounded bg-muted" />
        </div>
      ))}
    </div>
  );
}

export function RecentOrdersTable({
  orders,
  loading,
  error,
  onRetry,
}: RecentOrdersTableProps): React.JSX.Element {
  if (error) {
    return (
      <section className="flex min-h-[400px] flex-col items-center justify-center gap-4 rounded-xl border bg-card p-8 text-center">
        <p className="text-sm text-destructive">{error}</p>
        <Button size="sm" onClick={onRetry}>
          ลองใหม่
        </Button>
      </section>
    );
  }

  if (loading) {
    return <OrdersSkeleton />;
  }

  return (
    <section className="overflow-hidden rounded-xl border bg-card">
      <div className="border-b px-5 py-4">
        <h2 className="font-semibold">Recent Orders</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead className="bg-muted/50 text-xs font-semibold uppercase text-muted-foreground">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3 text-center">Status</th>
              <th className="px-4 py-3 text-right">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-sm text-muted-foreground"
                >
                  ยังไม่มีคำสั่งซื้อล่าสุด
                </td>
              </tr>
            ) : (
              orders.map((order) => <OrderRow key={order.id} item={order} />)
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
