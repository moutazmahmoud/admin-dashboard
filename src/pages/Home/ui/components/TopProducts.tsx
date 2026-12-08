import { useTranslation } from "react-i18next";
import ProductThumb from "@/components/ui/ProductThumb";
import { count, money, ordersInLast, topProducts } from "@/lib/storeData";

export default function TopProducts({ days }: { days: number }) {
  const { t } = useTranslation();
  const rows = topProducts(ordersInLast(days), 5);

  return (
    <div className="card card-pad">
      <h3 className="card-title">{t("dashboard.topProducts")}</h3>
      <p className="card-subtitle">{t("dashboard.byRevenue")}</p>
      <ul className="mt-4 divide-y divide-line">
        {rows.map(({ product, units, revenue }, i) => (
          <li key={product.id} className="flex items-center gap-3 py-3 first:pt-1 last:pb-0">
            <span className="num w-4 text-[12px] font-semibold text-ink-faint">{i + 1}</span>
            <ProductThumb product={product} size={38} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-medium text-ink">{product.name}</div>
              <div className="num text-[12px] text-ink-muted">
                {count(units)} {t("dashboard.sold")}
              </div>
            </div>
            <div className="num text-[13.5px] font-semibold text-ink">{money(revenue)}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
