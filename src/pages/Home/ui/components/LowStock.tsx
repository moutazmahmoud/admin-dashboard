import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import { useTranslation } from "react-i18next";
import ProductThumb from "@/components/ui/ProductThumb";
import { stockLevel } from "@/lib/storeData";
import { useProducts } from "@/store/useStoreEdits";

export default function LowStock() {
  const { t } = useTranslation();
  const all = useProducts()
    .filter((p) => stockLevel(p) !== "in")
    .sort((a, b) => a.stock / a.reorderAt - b.stock / b.reorderAt);
  const rows = all.slice(0, 4);

  return (
    <div className="card card-pad">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="card-title">{t("dashboard.lowStock")}</h3>
          <p className="card-subtitle">{t("dashboard.lowStockSub", { n: all.length })}</p>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-amber-50 text-amber-600 ring-1 ring-inset ring-amber-100">
          <AlertTriangle className="h-[18px] w-[18px]" />
        </span>
      </div>
      <ul className="mt-4 space-y-3">
        {rows.map((p) => {
          const critical = p.stock <= p.reorderAt / 2;
          return (
            <li key={p.id} className="flex items-center gap-3">
              <ProductThumb product={p} size={34} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-medium text-ink">{p.name}</div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full ${critical ? "bg-rose-500" : "bg-amber-400"}`}
                    style={{ width: `${Math.max(6, (p.stock / p.reorderAt) * 100)}%` }}
                  />
                </div>
              </div>
              <span className={`num text-[12.5px] font-semibold ${critical ? "text-rose-600" : "text-amber-700"}`}>
                {p.stock} {t("dashboard.left")}
              </span>
            </li>
          );
        })}
      </ul>
      <Link to="/product-stock" className="btn-secondary btn-sm mt-5 w-full">
        {t("dashboard.manageInventory")}
      </Link>
    </div>
  );
}
