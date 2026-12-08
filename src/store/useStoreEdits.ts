// Visitor edits on top of the sample store (order status, product changes, stock).
// Saved in localStorage under a "demo-" key, so "Reset demo" wipes them.
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useMemo } from "react";
import { orders as baseOrders, products as baseProducts, type OrderStatus, type StoreProduct } from "@/lib/storeData";

type Edits = {
  orderStatus: Record<string, OrderStatus>;
  productEdits: Record<string, Partial<StoreProduct>>;
  addedProducts: StoreProduct[];
  deletedProducts: string[];
  setOrderStatus: (id: string, s: OrderStatus) => void;
  saveProduct: (p: StoreProduct) => void;
  deleteProduct: (id: string) => void;
  setStock: (id: string, stock: number) => void;
};

export const useStoreEdits = create<Edits>()(
  persist(
    (set, get) => ({
      orderStatus: {},
      productEdits: {},
      addedProducts: [],
      deletedProducts: [],
      setOrderStatus: (id, s) => set({ orderStatus: { ...get().orderStatus, [id]: s } }),
      saveProduct: (p) => {
        if (baseProducts.some((b) => b.id === p.id)) set({ productEdits: { ...get().productEdits, [p.id]: p } });
        else if (get().addedProducts.some((a) => a.id === p.id)) set({ addedProducts: get().addedProducts.map((a) => (a.id === p.id ? p : a)) });
        else set({ addedProducts: [p, ...get().addedProducts] });
      },
      deleteProduct: (id) =>
        set({ deletedProducts: [...get().deletedProducts, id], addedProducts: get().addedProducts.filter((a) => a.id !== id) }),
      setStock: (id, stock) => {
        const added = get().addedProducts.find((a) => a.id === id);
        if (added) set({ addedProducts: get().addedProducts.map((a) => (a.id === id ? { ...a, stock } : a)) });
        else set({ productEdits: { ...get().productEdits, [id]: { ...get().productEdits[id], stock } } });
      },
    }),
    {
      name: "demo-store-edits",
      partialize: ({ orderStatus, productEdits, addedProducts, deletedProducts }) => ({ orderStatus, productEdits, addedProducts, deletedProducts }),
    },
  ),
);

export const useOrders = () => {
  const orderStatus = useStoreEdits((s) => s.orderStatus);
  return useMemo(() => baseOrders.map((o) => (orderStatus[o.id] ? { ...o, status: orderStatus[o.id] } : o)), [orderStatus]);
};

export const useProducts = () => {
  const { productEdits, addedProducts, deletedProducts } = useStoreEdits();
  return useMemo(
    () => [
      ...addedProducts,
      ...baseProducts.filter((p) => !deletedProducts.includes(p.id)).map((p) => ({ ...p, ...productEdits[p.id] })),
    ],
    [productEdits, addedProducts, deletedProducts],
  );
};
