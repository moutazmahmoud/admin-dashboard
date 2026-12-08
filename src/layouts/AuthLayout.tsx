// layouts/AuthLayout.tsx
import { Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { TrendingUp } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Sparkline from "@/components/ui/Sparkline";
import { dailySeries, metricsFor, money, ordersInLast, ordersInPrevious, pctChange } from "@/lib/storeData";

const BrandPanel = () => {
  const { t } = useTranslation();
  const now = metricsFor(ordersInLast(30));
  const growth = pctChange(now.revenue, metricsFor(ordersInPrevious(30)).revenue);
  const series = dailySeries(30).map((d) => d.revenue);

  return (
    <div className="relative hidden overflow-hidden bg-brand-950 lg:flex lg:flex-col lg:justify-between lg:p-12">
      {/* soft light + grid */}
      <div className="pointer-events-none absolute -end-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand-500/30 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-48 -start-32 h-[420px] w-[420px] rounded-full bg-indigo-400/20 blur-[110px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <Logo light className="relative" />

      <div className="relative mx-auto w-full max-w-[440px]">
        {/* floating preview cards */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between text-[12.5px] text-brand-100/80">
            <span>{t("auth.panelRevenue")}</span>
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-400/15 px-1.5 py-0.5 font-semibold text-emerald-300">
              <TrendingUp className="h-3.5 w-3.5" />+{growth.toFixed(1)}%
            </span>
          </div>
          <div className="num mt-2 text-[30px] font-semibold tracking-tight text-white">{money(now.revenue)}</div>
          <div className="mt-3 [&_svg]:h-16">
            <Sparkline values={series} color="#A5B4FC" />
          </div>
        </div>
        <div className="relative z-10 -mt-4 ms-auto me-[-18px] grid w-[78%] grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white p-4 shadow-2xl">
          <div>
            <div className="text-[11.5px] text-ink-muted">{t("dashboard.orders")}</div>
            <div className="num text-[18px] font-semibold text-ink">{now.orders.toLocaleString("en-US")}</div>
          </div>
          <div>
            <div className="text-[11.5px] text-ink-muted">{t("dashboard.aov")}</div>
            <div className="num text-[18px] font-semibold text-ink">{money(now.aov)}</div>
          </div>
        </div>
      </div>

      <div className="relative">
        <h2 className="max-w-md text-[26px] font-semibold leading-tight tracking-tight text-white">{t("auth.panelTitle")}</h2>
        <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-brand-100/70">{t("auth.panelText")}</p>
      </div>
    </div>
  );
};

const AuthLayout = () => (
  <div className="grid min-h-screen bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
    <div className="flex flex-col px-6 py-8 sm:px-12">
      <Logo className="lg:hidden" />
      <div className="flex flex-1 items-center justify-center py-10">
        <div className="w-full max-w-[400px]">
          <Outlet />
        </div>
      </div>
      <p className="text-center text-[12.5px] text-ink-faint">© {new Date().getFullYear()} Souqly. Portfolio project by Moutaz Mahmoud.</p>
    </div>
    <BrandPanel />
  </div>
);

export default AuthLayout;
