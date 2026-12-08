import { useTranslation } from "react-i18next";
import { money, ordersInLast, salesByCategory } from "@/lib/storeData";

export default function CategorySales({ days }: { days: number }) {
  const { t } = useTranslation();
  const rows = salesByCategory(ordersInLast(days));
  const total = rows.reduce((s, r) => s + r.revenue, 0) || 1;
  const max = rows[0]?.revenue || 1;

  return (
    <div className="card card-pad flex flex-col">
      <h3 className="card-title">{t("dashboard.salesByCategory")}</h3>
      <p className="card-subtitle">{t("dashboard.shareOfRevenue")}</p>
      <ul className="mt-5 flex flex-1 flex-col justify-between gap-4">
        {rows.map((r) => (
          <li key={r.category}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-[13px]">
              <span className="font-medium text-ink-soft">{t(`categories.${r.category}`, r.category)}</span>
              <span className="num inline-flex items-baseline gap-1.5 text-ink">
                {money(r.revenue, { compact: true })}
                <span className="text-ink-faint">{((r.revenue / total) * 100).toFixed(0)}%</span>
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-brand-500 transition-[width] duration-700"
                style={{ width: `${(r.revenue / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
