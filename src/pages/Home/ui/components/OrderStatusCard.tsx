import { useTranslation } from "react-i18next";
import { statusStyle } from "@/components/ui/StatusBadge";
import { count, ordersInLast, statusBreakdown } from "@/lib/storeData";

/** Share of orders by status: one segmented bar plus a labelled list. */
export default function OrderStatusCard({ days }: { days: number }) {
  const { t } = useTranslation();
  const list = ordersInLast(days);
  const rows = statusBreakdown(list).filter((r) => r.count > 0);
  const total = list.length || 1;
  const fulfilled = rows.find((r) => r.status === "Delivered")?.count ?? 0;

  return (
    <div className="card card-pad">
      <h3 className="card-title">{t("dashboard.orderStatus")}</h3>
      <p className="card-subtitle">{t("dashboard.orderStatusSub", { n: count(list.length) })}</p>

      <div className="mt-5 flex items-baseline gap-2">
        <span className="num text-[28px] font-semibold tracking-tight text-ink">{((fulfilled / total) * 100).toFixed(1)}%</span>
        <span className="text-[13px] text-ink-muted">{t("dashboard.deliveredRate")}</span>
      </div>

      <div className="mt-3 flex h-2.5 gap-[2px] overflow-hidden rounded-full">
        {rows.map((r) => (
          <div key={r.status} title={`${r.status}: ${r.count}`} style={{ width: `${(r.count / total) * 100}%`, background: statusStyle[r.status].dot }} />
        ))}
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
        {rows.map((r) => (
          <li key={r.status} className="flex items-center gap-2 text-[13px]">
            <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ background: statusStyle[r.status].dot }} />
            <span className="flex-1 truncate text-ink-soft">{t(`status.${r.status.toLowerCase()}`)}</span>
            <span className="num font-medium text-ink">{count(r.count)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
