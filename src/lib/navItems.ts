// navItems.ts
import DashboardIcon from "@/assets/icons/dashboard.svg?react";
import ProductsIcon from "@/assets/icons/products.svg?react";
import FavoritesIcon from "@/assets/icons/favorites.svg?react";
import AnalyticsIcon from "@/assets/icons/analytics.svg?react";
import ProductStockIcon from "@/assets/icons/product-stock.svg?react";
import OrderListsIcon from "@/assets/icons/order-list.svg?react";
import TodosIcon from "@/assets/icons/todo.svg?react";

export const navItems = [
  { to: "/", label: "Dashboard", translationKey: "dashboard", Icon: DashboardIcon },
  { to: "/products", label: "Products", translationKey: "products", Icon: ProductsIcon },
  { to: "/favorites", label: "Favorites", translationKey: "favorites", Icon: FavoritesIcon },
  { to: "/analytics", label: "Analytics", translationKey: "analytics", Icon: AnalyticsIcon },
  { to: "/order-lists", label: "Order Lists", translationKey: "orderLists", Icon: OrderListsIcon },
  { to: "/product-stock", label: "Product Stock", translationKey: "productStock", Icon: ProductStockIcon },
  { to: "/todos", label: "Todos", translationKey: "todos", Icon: TodosIcon },
];
