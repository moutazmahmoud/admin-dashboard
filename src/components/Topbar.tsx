import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, ChevronDown, LogOut, Menu, Package, Search, ShoppingBag, User } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/store/useAuthStore";
import { useLanguageStore } from "@/store/useLanguageStore";
import { usePopover } from "@/hooks/usePopover";
import { pageTitleKey } from "@/lib/navItems";

interface TopbarProps {
  onOpenMobileNav: () => void;
  onOpenProfileModal?: () => void;
}

const Pop = ({ open, children, className = "" }: { open: boolean; children: React.ReactNode; className?: string }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ opacity: 0, y: -6, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -4, scale: 0.98 }}
        transition={{ duration: 0.14 }}
        className={`absolute end-0 top-full z-40 mt-2 rounded-xl border border-line bg-white p-1.5 shadow-pop ${className}`}
      >
        {children}
      </motion.div>
    )}
  </AnimatePresence>
);

const initials = (name?: string | null) =>
  (name || "?")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Topbar({ onOpenMobileNav, onOpenProfileModal }: TopbarProps) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const user = useAuthStore((s) => s.user);
  const isDemo = useAuthStore((s) => s.isDemo);
  const logout = useAuthStore((s) => s.logout);
  const { language, setLanguage } = useLanguageStore();
  const notif = usePopover();
  const profile = usePopover();

  const notifications = [
    { Icon: ShoppingBag, title: t("notifications.newOrder"), time: t("notifications.minutesAgo", { n: 4 }), tone: "bg-brand-50 text-brand-600" },
    { Icon: Package, title: t("notifications.lowStock"), time: t("notifications.hoursAgo", { n: 1 }), tone: "bg-amber-50 text-amber-600" },
    { Icon: User, title: t("notifications.newCustomer"), time: t("notifications.hoursAgo", { n: 3 }), tone: "bg-emerald-50 text-emerald-600" },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-white/85 px-4 backdrop-blur-md sm:px-6">
      <button onClick={onOpenMobileNav} className="icon-btn -ms-2 lg:hidden" aria-label={t("nav.openMenu")}>
        <Menu className="h-5 w-5" />
      </button>

      <h1 className="truncate text-[17px] font-semibold tracking-tight text-ink">{t(pageTitleKey(pathname))}</h1>

      <div className="ms-auto flex items-center gap-1.5 sm:gap-2">
        <label className="relative hidden md:block">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <input
            type="search"
            placeholder={t("common.search")}
            className="h-10 w-64 rounded-[10px] border border-line bg-gray-50 pe-12 ps-9 text-[13.5px] transition placeholder:text-ink-faint focus:border-brand-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100 lg:w-72"
          />
          <kbd className="pointer-events-none absolute end-2.5 top-1/2 -translate-y-1/2 rounded-md border border-line bg-white px-1.5 py-0.5 font-sans text-[11px] font-medium text-ink-faint">
            ⌘K
          </kbd>
        </label>

        <div className="segmented" role="group" aria-label="Language">
          <button aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
          <button aria-pressed={language === "ar"} onClick={() => setLanguage("ar")} className="font-arabic">ع</button>
        </div>

        <div className="relative" ref={notif.ref}>
          <button onClick={() => notif.setOpen((o) => !o)} className="icon-btn relative" aria-label={t("notifications.title")}>
            <Bell className="h-[19px] w-[19px]" />
            <span className="absolute end-2.5 top-2.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
          </button>
          <Pop open={notif.open} className="w-80">
            <div className="flex items-center justify-between px-2.5 pb-2 pt-1.5">
              <span className="text-[13.5px] font-semibold">{t("notifications.title")}</span>
              <span className="badge bg-brand-50 text-brand-700">3 {t("notifications.new")}</span>
            </div>
            {notifications.map(({ Icon, title, time, tone }) => (
              <div key={title} className="flex gap-3 rounded-lg px-2.5 py-2.5 hover:bg-gray-50">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${tone}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-ink">{title}</div>
                  <div className="text-[12px] text-ink-muted">{time}</div>
                </div>
              </div>
            ))}
          </Pop>
        </div>

        <div className="relative" ref={profile.ref}>
          <button
            onClick={() => profile.setOpen((o) => !o)}
            className="flex items-center gap-2.5 rounded-[10px] py-1 pe-1.5 ps-1 transition-colors hover:bg-gray-50"
          >
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt="" className="h-8 w-8 rounded-full object-cover" />
            ) : (
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-[12px] font-semibold text-white">
                {initials(user?.displayName || user?.email)}
              </span>
            )}
            <span className="hidden text-start leading-tight sm:block">
              <span className="block text-[13px] font-semibold text-ink">{user?.displayName || user?.email}</span>
              <span className="block text-[11.5px] text-ink-muted">{isDemo ? t("common.demoAccount") : t("common.admin")}</span>
            </span>
            <ChevronDown className="hidden h-4 w-4 text-ink-faint sm:block" />
          </button>
          <Pop open={profile.open} className="w-56">
            <div className="border-b border-line px-2.5 pb-2.5 pt-1.5">
              <div className="truncate text-[13px] font-semibold">{user?.displayName}</div>
              <div className="truncate text-[12px] text-ink-muted">{user?.email}</div>
            </div>
            <button
              onClick={() => {
                profile.setOpen(false);
                onOpenProfileModal?.();
              }}
              className="mt-1 flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-ink-soft hover:bg-gray-50"
            >
              <User className="h-4 w-4" /> {t("profile.editProfile")}
            </button>
            <button
              onClick={() => logout()}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-rose-600 hover:bg-rose-50"
            >
              <LogOut className="h-4 w-4 rtl:-scale-x-100" /> {t("common.logout")}
            </button>
          </Pop>
        </div>
      </div>
    </header>
  );
}
