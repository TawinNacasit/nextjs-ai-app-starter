export type AdminStats = {
  readonly todaySales: number;
  readonly todayOrders: number;
  readonly pendingOrders: number;
  readonly totalProducts: number;
  readonly totalUsers: number;
};

export type RevenuePoint = {
  readonly date: string;
  readonly revenue: number;
  readonly orders: number;
};

export type AdminOrderStatus =
  | "pending"
  | "completed"
  | "cancelled"
  | "delivered"
  | "received"
  | "processing";

export type AdminOrderItem = {
  readonly id: string;
  readonly customerName: string;
  readonly customerEmail: string;
  readonly totalAmount: number;
  readonly status: AdminOrderStatus;
  readonly createdAt: string;
};

export type AdminOrdersResponse = {
  readonly orders: AdminOrderItem[];
  readonly total: number;
};

export type DashboardPeriod = "7d" | "30d" | "90d";
