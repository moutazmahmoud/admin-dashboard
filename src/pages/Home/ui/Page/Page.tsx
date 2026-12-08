import { FC, useState } from "react";
import { Download } from "lucide-react";
import { useTranslation } from "react-i18next";
import PageWrapper from "@/components/PageWrapper";
import { useAuthStore } from "@/store/useAuthStore";
import StatCards from "../components/StatCards";
import RevenueChart from "../components/RevenueChart";
import CategorySales from "../components/CategorySales";
import RecentOrders from "../components/RecentOrders";
import TopProducts from "../components/TopProducts";
import LowStock from "../components/LowStock";
import OrderStatusCard from "../components/OrderStatusCard";

const RANGES = [7, 30, 90] as const;

const greetingKey = () => {
  const h = new Date().getHours();
  return h < 12 ? "dashboard.goodMorning" : h < 18 ? "dashboard.goodAfternoon" : "dashboard.goodEvening";
};

const Home: FC = () => {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const [days, setDays] = useState<number>(30);
  const firstName = (user?.displayName || "").split(" ")[0];

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[22px] font-semibold tracking-tight text-ink sm:text-[24px]">
              {firstName ? t("dashboard.greetingName", { greeting: t(greetingKey()), name: firstName }) : t(greetingKey())} 👋
            </h2>
            <p className="mt-1 text-[14px] text-ink-muted">{t("dashboard.subtitle")}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="segmented" role="group">
              {RANGES.map((r) => (
                <button key={r} aria-pressed={days === r} onClick={() => setDays(r)}>
                  {t("dashboard.lastNDays", { n: r })}
                </button>
              ))}
            </div>
            <button className="btn-secondary hidden h-9 sm:inline-flex" onClick={() => window.print()}>
              <Download className="h-4 w-4" />
              {t("common.export")}
            </button>
          </div>
        </div>

        <StatCards days={days} />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <RevenueChart days={days} />
          </div>
          <CategorySales days={days} />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <TopProducts days={days} />
          <OrderStatusCard days={days} />
          <LowStock />
        </div>

        <RecentOrders />
      </div>
    </PageWrapper>
  );
};

export default Home;
