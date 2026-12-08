// navItems.ts
import DashboardIcon from "@/assets/icons/dashboard.svg?react";
import ContactIcon from "@/assets/icons/contact.svg?react";
import InvoiceIcon from "@/assets/icons/invoice.svg?react";
import UIElementsIcon from "@/assets/icons/ui-elements.svg?react";
import ProductsIcon from "@/assets/icons/products.svg?react";
import FavoritesIcon from "@/assets/icons/favorites.svg?react";
import AnalyticsIcon from "@/assets/icons/analytics.svg?react";
import ProductStockIcon from "@/assets/icons/product-stock.svg?react";
import OrderListsIcon from "@/assets/icons/order-list.svg?react";
import TodosIcon from "@/assets/icons/todo.svg?react";

export const navItems = [
  {
    to: "/",
    label: "Dashboard",
    translationKey: "dashboard",
    Icon: DashboardIcon,
  },
  {
    to: "/products",
    label: "Products",
    translationKey: "products",
    Icon: ProductsIcon,
  },
  {
    to: "/favorites",
    label: "Favorites",
    translationKey: "favorites",
    Icon: FavoritesIcon,
  },
  {
    to: "/analytics",
    label: "Analytics",
    translationKey: "analytics",
    Icon: AnalyticsIcon,
  },
  {
    to: "/order-lists",
    label: "Order Lists",
    translationKey: "orderLists",
    Icon: OrderListsIcon,
  },
  {
    to: "/product-stock",
    label: "Product Stock",
    translationKey: "productStock",
    Icon: ProductStockIcon,
  },
  { to: "/todos", label: "Todos", translationKey: "todos", Icon: TodosIcon },
];

// Pages still being built. Add them to navItems once they have real content.
export const upcomingNavItems = [
  {
    to: "/contact",
    label: "Contact",
    translationKey: "contact",
    Icon: ContactIcon,
  },
  {
    to: "/invoice",
    label: "Invoice",
    translationKey: "invoice",
    Icon: InvoiceIcon,
  },
  {
    to: "/ui-elements",
    label: "UI Elements",
    translationKey: "uiElements",
    Icon: UIElementsIcon,
  },
];
