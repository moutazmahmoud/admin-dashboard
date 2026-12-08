// components/Sidebar.tsx
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useTranslation } from "react-i18next";
import { navGroups } from "../lib/navItems";
import { useAuthStore } from "@/store/useAuthStore";
import { useModalStore } from "@/store/useModalStore";
import Logo, { LogoMark } from "./ui/Logo";

interface SidebarProps {
  isExpanded: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const SidebarBody = ({ isExpanded, onToggle, onNavigate }: { isExpanded: boolean; onToggle?: () => void; onNavigate?: () => void }) => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const logout = useAuthStore((s) => s.logout);
  const openModal = useModalStore((s) => s.openModal);

  const handleLogout = () =>
    openModal({
      type: "logout",
      title: t("modal.logoutTitle"),
      content: t("modal.logoutBody"),
      confirmText: t("common.logout"),
      onConfirm: () => logout(),
    });

  return (
    <div className="flex h-full flex-col">
      <div className={`flex h-16 items-center ${isExpanded ? "justify-between px-5" : "justify-center"}`}>
        <Link to="/" onClick={onNavigate} aria-label="Souqly home">
          {isExpanded ? <Logo /> : <LogoMark />}
        </Link>
        {onToggle && isExpanded && (
          <button onClick={onToggle} className="icon-btn hidden h-8 w-8 lg:inline-flex" aria-label={t("nav.collapse")}>
            <PanelLeftClose className="h-4 w-4 rtl:-scale-x-100" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4 pt-2">
        {navGroups.map((group) => (
          <div key={group.titleKey} className="mb-5">
            {isExpanded ? (
              <div className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-faint">
                {t(group.titleKey)}
              </div>
            ) : (
              <div className="mx-auto mb-2 h-px w-6 bg-line" />
            )}
            <ul className="space-y-0.5">
              {group.items.map(({ to, translationKey, Icon }) => {
                const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
                return (
                  <li key={to} className="relative">
                    <Link
                      to={to}
                      onClick={onNavigate}
                      title={isExpanded ? undefined : t(translationKey)}
                      className={`group relative flex h-10 items-center gap-3 rounded-[10px] text-[13.5px] font-medium transition-colors ${
                        isExpanded ? "px-3" : "justify-center"
                      } ${active ? "text-brand-700" : "text-ink-muted hover:bg-gray-50 hover:text-ink"}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="sidebar-active"
                          className="absolute inset-0 rounded-[10px] bg-brand-50 ring-1 ring-inset ring-brand-100"
                          transition={{ type: "spring", stiffness: 500, damping: 40 }}
                        />
                      )}
                      <Icon className={`relative h-[18px] w-[18px] shrink-0 ${active ? "text-brand-600" : ""}`} strokeWidth={2} />
                      {isExpanded && <span className="relative truncate">{t(translationKey)}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-line p-3">
        {!isExpanded && onToggle && (
          <button onClick={onToggle} className="icon-btn mb-1 hidden w-full lg:inline-flex" aria-label={t("nav.expand")}>
            <PanelLeftOpen className="h-4 w-4 rtl:-scale-x-100" />
          </button>
        )}
        <button
          onClick={handleLogout}
          title={isExpanded ? undefined : t("common.logout")}
          className={`flex h-10 w-full items-center gap-3 rounded-[10px] text-[13.5px] font-medium text-ink-muted transition-colors hover:bg-rose-50 hover:text-rose-600 ${
            isExpanded ? "px-3" : "justify-center"
          }`}
        >
          <LogOut className="h-[18px] w-[18px] rtl:-scale-x-100" />
          {isExpanded && t("common.logout")}
        </button>
      </div>
    </div>
  );
};

const Sidebar = ({ isExpanded, onToggle, mobileOpen, onCloseMobile }: SidebarProps) => (
  <>
    {/* Desktop */}
    <aside
      className={`sticky top-0 hidden h-screen shrink-0 border-e border-line bg-white transition-[width] duration-300 ease-out lg:block ${
        isExpanded ? "w-[248px]" : "w-[72px]"
      }`}
    >
      <SidebarBody isExpanded={isExpanded} onToggle={onToggle} />
    </aside>

    {/* Mobile drawer */}
    <AnimatePresence>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            className="absolute inset-0 bg-gray-900/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseMobile}
          />
          <motion.aside
            className="absolute inset-y-0 start-0 w-[264px] bg-white shadow-pop"
            initial={{ x: "var(--drawer-from)" }}
            animate={{ x: 0 }}
            exit={{ x: "var(--drawer-from)" }}
            transition={{ type: "spring", stiffness: 420, damping: 40 }}
            style={{ ["--drawer-from" as string]: document.documentElement.dir === "rtl" ? "100%" : "-100%" }}
          >
            <SidebarBody isExpanded onNavigate={onCloseMobile} />
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  </>
);

export default Sidebar;
