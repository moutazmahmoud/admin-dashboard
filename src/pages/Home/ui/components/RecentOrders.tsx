import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import StatusBadge from "@/components/ui/StatusBadge";
import ProductThumb from "@/components/ui/ProductThumb";
import { getCustomer, getProduct, money } from "@/lib/storeData";
import { useOrders } from "@/store/useStoreEdits";

export default function RecentOrders() {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === "ar" ? "ar-EG-u-nu-latn" : "en-US";
  const rows = useOrders().slice(0, 7);

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-6 pb-4 pt-5">
        <div>
          <h3 className="card-title">{t("dashboard.recentOrders")}</h3>
          <p className="card-subtitle">{t("dashboard.recentOrdersSub")}</p>
        </div>
        <Link to="/order-lists" className="btn-secondary btn-sm">
          {t("common.viewAll")} <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="table-ui">
          <thead>
            <tr>
              <th>{t("table.order")}</th>
              <th>{t("table.customer")}</th>
              <th>{t("table.product")}</th>
              <th>{t("table.date")}</th>
              <th className="text-end">{t("table.amount")}</th>
              <th>{t("table.status")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => {
              const c = getCustomer(o.customerId);
              const p = getProduct(o.lines[0].productId);
              return (
                <tr key={o.id}>
                  <td className="num font-medium text-ink"><bdi dir="ltr">{o.number}</bdi></td>
                  <td>
                    <div className="font-medium text-ink">{c.name}</div>
                    <div className="text-[12px] text-ink-muted">{c.city}</div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <ProductThumb product={p} size={32} />
                      <span className="max-w-[170px] truncate">{p.name}</span>
                      {o.lines.length > 1 && <span className="text-[12px] text-ink-faint">+{o.lines.length - 1}</span>}
                    </div>
                  </td>
                  <td className="num text-ink-muted">
                    {o.date.toLocaleString(locale, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
                  </td>
                  <td className="num text-end font-medium text-ink">{money(o.total)}</td>
                  <td>
                    <StatusBadge status={o.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
