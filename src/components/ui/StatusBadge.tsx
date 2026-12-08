import { useTranslation } from "react-i18next";
import type { OrderStatus } from "@/lib/storeData";

export const statusStyle: Record<OrderStatus, { cls: string; dot: string }> = {
  Delivered: { cls: "bg-emerald-50 text-emerald-700 ring-emerald-600/15", dot: "#12A150" },
  Shipped: { cls: "bg-sky-50 text-sky-700 ring-sky-600/15", dot: "#0EA5E9" },
  Processing: { cls: "bg-brand-50 text-brand-700 ring-brand-600/15", dot: "#6366F1" },
  Pending: { cls: "bg-amber-50 text-amber-700 ring-amber-600/20", dot: "#F5A524" },
  Cancelled: { cls: "bg-gray-100 text-gray-600 ring-gray-500/15", dot: "#98A2B3" },
  Refunded: { cls: "bg-rose-50 text-rose-700 ring-rose-600/15", dot: "#E5484D" },
};

export default function StatusBadge({ status }: { status: OrderStatus }) {
  const { t } = useTranslation();
  return (
    <span className={`badge badge-dot ring-1 ring-inset ${statusStyle[status].cls}`}>
      {t(`status.${status.toLowerCase()}`, status)}
    </span>
  );
}
