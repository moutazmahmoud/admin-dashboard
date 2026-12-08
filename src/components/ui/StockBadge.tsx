import { useTranslation } from "react-i18next";
import { stockLevel } from "@/lib/storeData";

const cls = {
  in: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  low: "bg-amber-50 text-amber-700 ring-amber-600/20",
  out: "bg-rose-50 text-rose-700 ring-rose-600/15",
};

export default function StockBadge({ product, showCount = true }: { product: { stock: number; reorderAt: number }; showCount?: boolean }) {
  const { t } = useTranslation();
  const level = stockLevel(product);
  return (
    <span className={`badge badge-dot num ring-1 ring-inset ${cls[level]}`}>
      {t(`stock.${level}`)}
      {showCount && level !== "out" && <span className="opacity-70">· {product.stock}</span>}
    </span>
  );
}
