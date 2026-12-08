// navItems.ts
import {
  BarChart3,
  Boxes,
  CheckSquare,
  LayoutDashboard,
  Package,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

export type NavItemDef = {
  to: string;
  translationKey: string;
  Icon: LucideIcon;
  badge?: string;
};

export type NavGroup = { titleKey: string; items: NavItemDef[] };

export const navGroups: NavGroup[] = [
  {
    titleKey: "nav.overview",
    items: [
      { to: "/", translationKey: "common.dashboard", Icon: LayoutDashboard },
      { to: "/analytics", translationKey: "common.analytics", Icon: BarChart3 },
    ],
  },
  {
    titleKey: "nav.commerce",
    items: [
      { to: "/order-lists", translationKey: "common.orders", Icon: ShoppingBag },
      { to: "/products", translationKey: "common.products", Icon: Package },
      { to: "/product-stock", translationKey: "common.inventory", Icon: Boxes },
    ],
  },
  {
    titleKey: "nav.workspace",
    items: [{ to: "/todos", translationKey: "common.tasks", Icon: CheckSquare }],
  },
];

export const navItems = navGroups.flatMap((g) => g.items);

/** Title key for the top bar, by path. */
export const pageTitleKey = (pathname: string) => {
  if (pathname.startsWith("/products/")) return "common.productDetails";
  return navItems.find((i) => i.to === pathname)?.translationKey ?? "common.dashboard";
};
