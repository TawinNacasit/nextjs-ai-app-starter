import { RiArrowDownLine, RiArrowUpLine } from "@remixicon/react";
import { cn } from "@/lib/utils";

type KpiCardProps = {
  readonly title: string;
  readonly value: string | number;
  readonly trend?: number;
  readonly description?: string;
};

export function KpiCard({
  title,
  value,
  trend,
  description,
}: KpiCardProps): React.JSX.Element {
  return (
    <article className="rounded-xl border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-start justify-between">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
      </div>
      <div className="flex items-baseline gap-2">
        <h3 className="break-words text-2xl font-bold">{value}</h3>
        {trend !== undefined ? (
          <div
            className={cn(
              "flex items-center text-xs font-medium",
              trend >= 0 ? "text-emerald-500" : "text-rose-500",
            )}
          >
            {trend >= 0 ? (
              <RiArrowUpLine className="size-3" />
            ) : (
              <RiArrowDownLine className="size-3" />
            )}
            {Math.abs(trend)}%
          </div>
        ) : null}
      </div>
      {description ? (
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
      ) : null}
    </article>
  );
}

export function KpiCardSkeleton(): React.JSX.Element {
  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm animate-pulse">
      <div className="mb-4 h-4 w-24 rounded bg-muted" />
      <div className="h-8 w-32 rounded bg-muted" />
      <div className="mt-2 h-3 w-20 rounded bg-muted" />
    </div>
  );
}
