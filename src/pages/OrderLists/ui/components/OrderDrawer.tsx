import { useTranslation } from "react-i18next";
import { Check, CreditCard, MapPin, Store, Truck, X } from "lucide-react";
import Drawer from "@/components/ui/Drawer";
import StatusBadge from "@/components/ui/StatusBadge";
import ProductThumb from "@/components/ui/ProductThumb";
import Avatar from "@/components/ui/Avatar";
import { channelKey, getCustomer, getProduct, money, paymentKey, type Order, type OrderStatus } from "@/lib/storeData";
import { useStoreEdits } from "@/store/useStoreEdits";

const FLOW: OrderStatus[] = ["Pending", "Processing", "Shipped", "Delivered"];
const SHIPPING_FREE_FROM = 200;

export default function OrderDrawer({ order, onClose }: { order: Order | null; onClose: () => void }) {
  const { t, i18n } = useTranslation();
  const setOrderStatus = useStoreEdits((s) => s.setOrderStatus);
  const locale = i18n.language === "ar" ? "ar-EG-u-nu-latn" : "en-US";

  if (!order) return <Drawer open={false} onClose={onClose} title="">{null}</Drawer>;

  const c = getCustomer(order.customerId);
  const shipping = order.total >= SHIPPING_FREE_FROM ? 0 : 9;
  const vat = Math.round(order.total * 0.05 * 100) / 100;
  const step = FLOW.indexOf(order.status);
  const closed = order.status === "Cancelled" || order.status === "Refunded";
  const next = step >= 0 && step < FLOW.length - 1 ? FLOW[step + 1] : null;
  const nextLabel: Partial<Record<OrderStatus, string>> = {
    Processing: t("orders.acceptOrder"),
    Shipped: t("orders.markShipped"),
    Delivered: t("orders.markDelivered"),
  };

  return (
    <Drawer
      open
      onClose={onClose}
      title={
        <span className="flex items-center gap-2.5">
          <span className="num"><bdi dir="ltr">{order.number}</bdi></span>
          <StatusBadge status={order.status} />
        </span>
      }
      subtitle={order.date.toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" })}
      footer={
        <div className="flex gap-2">
          {!closed && order.status !== "Delivered" && (
            <button className="btn-secondary flex-1" onClick={() => setOrderStatus(order.id, "Cancelled")}>
              <X className="h-4 w-4" /> {t("orders.cancelOrder")}
            </button>
          )}
          {next && (
            <button className="btn-primary flex-1" onClick={() => setOrderStatus(order.id, next)}>
              <Check className="h-4 w-4" /> {nextLabel[next]}
            </button>
          )}
          {(order.status === "Delivered" || closed) && (
            <button className="btn-secondary flex-1" onClick={onClose}>
              {t("common.close")}
            </button>
          )}
        </div>
      }
    >
      {/* progress */}
      {!closed ? (
        <ol className="mb-7 flex items-center">
          {FLOW.map((s, i) => (
            <li key={s} className="flex flex-1 flex-col items-center gap-2 text-center last:flex-none">
              <div className="flex w-full items-center">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ${
                    i <= step ? "bg-brand-600 text-white" : "bg-gray-100 text-ink-faint"
                  }`}
                >
                  {i < step ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
                </span>
                {i < FLOW.length - 1 && <span className={`mx-1 h-0.5 flex-1 rounded-full ${i < step ? "bg-brand-600" : "bg-gray-200"}`} />}
              </div>
              <span className={`-ms-2 self-start text-[11.5px] ${i <= step ? "font-medium text-ink" : "text-ink-faint"}`}>{t(`status.${s.toLowerCase()}`)}</span>
            </li>
          ))}
        </ol>
      ) : (
        <div className="mb-6 rounded-xl border border-rose-100 bg-rose-50/60 px-4 py-3 text-[13px] text-rose-700">
          {order.status === "Refunded" ? t("orders.refundedNote") : t("orders.cancelledNote")}
        </div>
      )}

      {/* customer */}
      <section className="mb-6">
        <h4 className="mb-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-faint">{t("table.customer")}</h4>
        <div className="flex items-center gap-3">
          <Avatar name={c.name} size={40} />
          <div className="min-w-0">
            <div className="font-semibold text-ink">{c.name}</div>
            <div className="truncate text-[13px] text-ink-muted">{c.email}</div>
          </div>
        </div>
        <dl className="mt-4 grid grid-cols-1 gap-2.5 text-[13px] sm:grid-cols-2">
          <div className="flex items-center gap-2 text-ink-soft"><MapPin className="h-4 w-4 text-ink-faint" />{c.city}, {c.country}</div>
          <div className="flex items-center gap-2 text-ink-soft"><CreditCard className="h-4 w-4 text-ink-faint" />{t(`payment.${paymentKey(order.payment)}`)}</div>
          <div className="flex items-center gap-2 text-ink-soft"><Store className="h-4 w-4 text-ink-faint" />{t(`channel.${channelKey(order.channel)}`)}</div>
          <div className="flex items-center gap-2 text-ink-soft"><Truck className="h-4 w-4 text-ink-faint" />{shipping === 0 ? t("orders.freeShipping") : t("orders.standardShipping")}</div>
        </dl>
      </section>

      {/* items */}
      <section>
        <h4 className="mb-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-faint">{t("orders.items")}</h4>
        <ul className="divide-y divide-line rounded-xl border border-line">
          {order.lines.map((l) => {
            const p = getProduct(l.productId);
            return (
              <li key={l.productId} className="flex items-center gap-3 px-3.5 py-3">
                <ProductThumb product={p} size={40} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13.5px] font-medium text-ink">{p.name}</div>
                  <div className="num text-[12px] text-ink-muted">{p.sku} · {l.qty} × {money(l.price)}</div>
                </div>
                <div className="num text-[13.5px] font-semibold text-ink">{money(l.qty * l.price)}</div>
              </li>
            );
          })}
        </ul>
        <dl className="num mt-4 space-y-2 text-[13.5px]">
          <div className="flex justify-between text-ink-muted"><dt>{t("orders.subtotal")}</dt><dd>{money(order.total, { cents: true })}</dd></div>
          <div className="flex justify-between text-ink-muted"><dt>{t("orders.shipping")}</dt><dd>{shipping ? money(shipping, { cents: true }) : t("orders.free")}</dd></div>
          <div className="flex justify-between text-ink-muted"><dt>{t("orders.vat")}</dt><dd>{money(vat, { cents: true })}</dd></div>
          <div className="flex justify-between border-t border-line pt-2.5 text-[15px] font-semibold text-ink"><dt>{t("orders.total")}</dt><dd>{money(order.total + shipping + vat, { cents: true })}</dd></div>
        </dl>
      </section>
    </Drawer>
  );
}
