import { RotateCcw, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/store/useAuthStore";

/** Slim notice shown only to demo visitors. */
export default function DemoBanner() {
  const { t } = useTranslation();
  const isDemo = useAuthStore((s) => s.isDemo);
  if (!isDemo) return null;

  const reset = () => {
    Object.keys(localStorage)
      .filter((k) => k.startsWith("demo-"))
      .forEach((k) => localStorage.removeItem(k));
    window.location.reload();
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-gradient-to-r from-brand-700 via-brand-600 to-brand-700 px-4 py-2 text-center text-[12.5px] text-white">
      <span className="inline-flex items-center gap-1.5 font-medium">
        <Sparkles className="h-3.5 w-3.5 text-brand-200" />
        {t("demo.banner")}
      </span>
      <button onClick={reset} className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-semibold text-brand-100 underline-offset-2 hover:bg-white/10 hover:text-white">
        <RotateCcw className="h-3 w-3" />
        {t("demo.reset")}
      </button>
    </div>
  );
}
