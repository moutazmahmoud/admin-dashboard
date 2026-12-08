// layouts/DashboardLayout.tsx
import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Topbar from "@/components/Topbar";
import Sidebar from "@/components/Sidebar";
import DemoBanner from "@/components/DemoBanner";
import ProfileModal from "@/components/ProfileModal";

const KEY = "sidebar-expanded";

const DashboardLayout = () => {
  const [expanded, setExpanded] = useState(() => localStorage.getItem(KEY) !== "false");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    localStorage.setItem(KEY, String(expanded));
  }, [expanded]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar
        isExpanded={expanded}
        onToggle={() => setExpanded((e) => !e)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <DemoBanner />
        <Topbar onOpenMobileNav={() => setMobileOpen(true)} onOpenProfileModal={() => setIsProfileModalOpen(true)} />
        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
      {isProfileModalOpen && <ProfileModal onClose={() => setIsProfileModalOpen(false)} />}
    </div>
  );
};

export default DashboardLayout;
