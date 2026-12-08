import { DollarSign, ShoppingBag, Receipt, Users, type LucideIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import CountUp from "react-countup";
import Sparkline from "@/components/ui/Sparkline";
import Delta from "@/components/ui/Delta";
import { dailySeries, metricsFor, ordersInLast, ordersInPrevious, pctChange, type Metrics } from "@/lib/storeData";

type Card = {
  key: keyof Metrics;
  labelKey: string;
  Icon: LucideIcon;
  prefix?: string;
  decimals?: number;
};

const cards: Card[] = [
  { key: "revenue", labelKey: "dashboard.revenue", Icon: DollarSign, prefix: "$" },
  { key: "orders", labelKey: "dashboard.orders", Icon: ShoppingBag },
  { key: "aov", labelKey: "dashboard.aov", Icon: Receipt, prefix: "$", decimals: 2 },
  { key: "customers", labelKey: "dashboard.customers", Icon: Users },
];

export default function StatCards({ days }: { days: number }) {
  const { t } = useTranslation();
  const now = metricsFor(ordersInLast(days));
  const before = metricsFor(ordersInPrevious(days));
  const series = dailySeries(days);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ key, labelKey, Icon, prefix, decimals }) => (
        <div key={key} className="card card-pad flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[13.5px] font-medium text-ink-muted">{t(labelKey)}</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
              <Icon className="h-[18px] w-[18px]" />
            </span>
          </div>
          <div className="flex items-end justify-between gap-3">
            <div className="num text-[28px] font-semibold leading-none tracking-tight text-ink">
              <CountUp end={now[key]} prefix={prefix} decimals={decimals ?? 0} separator="," duration={1.1} preserveValue />
            </div>
            <div className="w-20 shrink-0">
              <Sparkline values={series.map((d) => d[key])} />
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[12.5px] text-ink-muted">
            <Delta value={pctChange(now[key], before[key])} />
            <span className="truncate">{t("dashboard.vsPrevious", { n: days })}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
