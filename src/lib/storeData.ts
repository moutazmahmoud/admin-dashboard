// One consistent sample store ("Souqly") that every page reads from.
// Generated from a fixed seed, so numbers never jump between visits, and
// dated relative to today, so the demo always looks current.

import WatchImg from "@/assets/images/products/watch-1.png";
import MacImg from "@/assets/images/products/mac-1.png";
import MouseImg from "@/assets/images/products/mouse-1.png";
import TvImg from "@/assets/images/products/tv.png";

export type Category =
  | "Phones"
  | "Laptops"
  | "Wearables"
  | "Audio"
  | "Accessories"
  | "TV & Home";

export type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled"
  | "Refunded";

export type StoreProduct = {
  id: string;
  sku: string;
  name: string;
  category: Category;
  price: number;
  cost: number;
  stock: number;
  reorderAt: number;
  image?: string;
  popularity: number; // relative weight when generating orders
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  city: string;
  country: string;
};

export type OrderLine = { productId: string; qty: number; price: number };

export type Order = {
  id: string;
  number: string;
  customerId: string;
  date: Date;
  lines: OrderLine[];
  total: number;
  status: OrderStatus;
  channel: "Online store" | "Mobile app" | "Marketplace";
  payment: "Card" | "Apple Pay" | "Cash on delivery";
};

// ---------- deterministic randomness ----------
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20261208);
const pick = <T,>(arr: readonly T[]) => arr[Math.floor(rand() * arr.length)];
const weighted = <T,>(items: readonly T[], weight: (t: T) => number) => {
  const total = items.reduce((s, i) => s + weight(i), 0);
  let r = rand() * total;
  for (const i of items) {
    r -= weight(i);
    if (r <= 0) return i;
  }
  return items[items.length - 1];
};

// ---------- catalogue ----------
export const products: StoreProduct[] = [
  { id: "p1", sku: "PH-IP15P", name: "iPhone 15 Pro", category: "Phones", price: 999, cost: 720, stock: 42, reorderAt: 15, popularity: 10 },
  { id: "p2", sku: "PH-S24U", name: "Galaxy S24 Ultra", category: "Phones", price: 1199, cost: 860, stock: 18, reorderAt: 12, popularity: 7 },
  { id: "p3", sku: "PH-PX8", name: "Pixel 8", category: "Phones", price: 699, cost: 480, stock: 6, reorderAt: 10, popularity: 4 },
  { id: "p4", sku: "LP-MBP14", name: 'MacBook Pro 14"', category: "Laptops", price: 1999, cost: 1480, stock: 21, reorderAt: 8, image: MacImg, popularity: 6 },
  { id: "p5", sku: "LP-XPS13", name: "Dell XPS 13", category: "Laptops", price: 1299, cost: 940, stock: 4, reorderAt: 8, popularity: 3 },
  { id: "p6", sku: "LP-X1C", name: "ThinkPad X1 Carbon", category: "Laptops", price: 1449, cost: 1050, stock: 13, reorderAt: 6, popularity: 2 },
  { id: "p7", sku: "WR-AW9", name: "Apple Watch Series 9", category: "Wearables", price: 399, cost: 260, stock: 57, reorderAt: 20, image: WatchImg, popularity: 8 },
  { id: "p8", sku: "WR-GW6", name: "Galaxy Watch 6", category: "Wearables", price: 299, cost: 190, stock: 31, reorderAt: 12, popularity: 4 },
  { id: "p9", sku: "WR-FC6", name: "Fitbit Charge 6", category: "Wearables", price: 159, cost: 95, stock: 9, reorderAt: 15, popularity: 3 },
  { id: "p10", sku: "AU-APP2", name: "AirPods Pro (2nd gen)", category: "Audio", price: 249, cost: 150, stock: 88, reorderAt: 25, popularity: 11 },
  { id: "p11", sku: "AU-XM5", name: "Sony WH-1000XM5", category: "Audio", price: 399, cost: 255, stock: 24, reorderAt: 10, popularity: 5 },
  { id: "p12", sku: "AU-FLP6", name: "JBL Flip 6", category: "Audio", price: 129, cost: 70, stock: 64, reorderAt: 20, popularity: 6 },
  { id: "p13", sku: "AC-MX3S", name: "Logitech MX Master 3S", category: "Accessories", price: 99, cost: 52, stock: 73, reorderAt: 25, image: MouseImg, popularity: 7 },
  { id: "p14", sku: "AC-ANK65", name: "Anker 65W GaN Charger", category: "Accessories", price: 49, cost: 22, stock: 140, reorderAt: 40, popularity: 9 },
  { id: "p15", sku: "AC-MKB", name: "Magic Keyboard", category: "Accessories", price: 99, cost: 58, stock: 3, reorderAt: 12, popularity: 4 },
  { id: "p16", sku: "TV-Q55", name: 'Samsung 55" QLED 4K', category: "TV & Home", price: 999, cost: 700, stock: 11, reorderAt: 5, image: TvImg, popularity: 3 },
];

export const categories: Category[] = [
  "Phones",
  "Laptops",
  "Wearables",
  "Audio",
  "Accessories",
  "TV & Home",
];

// ---------- customers ----------
const firstNames = [
  "Omar", "Layla", "Youssef", "Nour", "Ahmed", "Sara", "Karim", "Mariam", "Hassan", "Salma",
  "Ali", "Hana", "Khaled", "Farah", "Tarek", "Dina", "Ziad", "Reem", "Mostafa", "Jana",
  "Daniel", "Emma", "James", "Sophia", "Liam", "Olivia", "Noah", "Ava", "Adam", "Lina",
];
const lastNames = [
  "Haddad", "Mansour", "Fahmy", "Saleh", "Nasser", "Khalil", "Aziz", "Rahman", "Hamdan", "Barakat",
  "Carter", "Morgan", "Hughes", "Bennett", "Foster", "Reyes",
];
const places: [string, string][] = [
  ["Dubai", "UAE"], ["Abu Dhabi", "UAE"], ["Riyadh", "Saudi Arabia"], ["Jeddah", "Saudi Arabia"],
  ["Cairo", "Egypt"], ["Alexandria", "Egypt"], ["Doha", "Qatar"], ["Kuwait City", "Kuwait"],
  ["Amman", "Jordan"], ["Manama", "Bahrain"], ["Muscat", "Oman"], ["London", "UK"],
];
const placeWeight = [9, 4, 8, 5, 7, 3, 4, 3, 2, 2, 2, 1];

export const customers: Customer[] = Array.from({ length: 140 }, (_, i) => {
  const first = pick(firstNames);
  const last = pick(lastNames);
  const place = weighted(places, (p) => placeWeight[places.indexOf(p)]);
  return {
    id: `c${i + 1}`,
    name: `${first} ${last}`,
    email: `${first}.${last}${i % 7 === 0 ? i : ""}@mail.com`.toLowerCase(),
    city: place[0],
    country: place[1],
  };
});

// ---------- orders ----------
export const DAYS_OF_HISTORY = 180;
const DAY = 86_400_000;

const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};
export const today = startOfToday();

const ageStatus = (ageDays: number): OrderStatus => {
  const r = rand();
  if (ageDays < 1) return r < 0.55 ? "Pending" : r < 0.9 ? "Processing" : "Shipped";
  if (ageDays < 3) return r < 0.15 ? "Pending" : r < 0.45 ? "Processing" : r < 0.92 ? "Shipped" : "Cancelled";
  if (ageDays < 6) return r < 0.08 ? "Processing" : r < 0.35 ? "Shipped" : r < 0.94 ? "Delivered" : "Cancelled";
  return r < 0.9 ? "Delivered" : r < 0.96 ? "Cancelled" : "Refunded";
};

const buildOrders = (): Order[] => {
  const list: Order[] = [];
  let seq = 18240;
  for (let ago = DAYS_OF_HISTORY - 1; ago >= 0; ago--) {
    const day = new Date(today.getTime() - ago * DAY);
    const dow = day.getDay(); // 4,5 = Thu/Fri busiest in the Gulf
    const growth = 1 + (DAYS_OF_HISTORY - ago) / DAYS_OF_HISTORY * 0.45;
    const weekly = dow === 4 || dow === 5 ? 1.35 : dow === 0 ? 0.85 : 1;
    const count = Math.round((8 + rand() * 4) * growth * weekly);
    for (let n = 0; n < count; n++) {
      const lineCount = rand() < 0.68 ? 1 : rand() < 0.8 ? 2 : 3;
      const lines: OrderLine[] = [];
      for (let l = 0; l < lineCount; l++) {
        const p = weighted(products, (x) => x.popularity);
        if (lines.some((x) => x.productId === p.id)) continue;
        const qty = p.price < 150 && rand() < 0.3 ? 2 : 1;
        lines.push({ productId: p.id, qty, price: p.price });
      }
      const total = lines.reduce((s, x) => s + x.qty * x.price, 0);
      const hour = 8 + Math.floor(rand() * 15);
      const date = new Date(day.getTime() + hour * 3_600_000 + Math.floor(rand() * 60) * 60_000);
      if (ago === 0 && date.getTime() > Date.now()) date.setTime(Date.now() - Math.floor(rand() * 3) * 3_600_000);
      seq += 1;
      list.push({
        id: `o${seq}`,
        number: `#SQ-${seq}`,
        customerId: customers[Math.floor(Math.pow(rand(), 1.6) * customers.length)].id,
        date,
        lines,
        total,
        status: ageStatus(ago),
        channel: weighted(["Online store", "Mobile app", "Marketplace"] as const, (c) => (c === "Online store" ? 5 : c === "Mobile app" ? 3 : 2)),
        payment: weighted(["Card", "Apple Pay", "Cash on delivery"] as const, (c) => (c === "Card" ? 5 : c === "Apple Pay" ? 3 : 2)),
      });
    }
  }
  // Number orders in time order so the newest has the highest number.
  list.sort((a, b) => a.date.getTime() - b.date.getTime());
  list.forEach((o, i) => {
    o.id = `o${18241 + i}`;
    o.number = `#SQ-${18241 + i}`;
  });
  return list.reverse();
};

export const orders: Order[] = buildOrders();

// ---------- lookups ----------
const productById = new Map(products.map((p) => [p.id, p]));
const customerById = new Map(customers.map((c) => [c.id, c]));
export const getProduct = (id: string) => productById.get(id)!;
export const getCustomer = (id: string) => customerById.get(id)!;

// Cancelled and refunded orders don't count as revenue.
export const isRevenue = (o: Order) => o.status !== "Cancelled" && o.status !== "Refunded";

export const ordersBetween = (fromAgo: number, toAgo: number) => {
  const from = today.getTime() - (fromAgo - 1) * DAY;
  const to = today.getTime() - (toAgo - 1) * DAY;
  return orders.filter((o) => o.date.getTime() >= from && o.date.getTime() < to);
};

/** Orders in the last `days` days (today included). */
export const ordersInLast = (days: number) => ordersBetween(days, 0);
/** The `days` days before that, for comparison. */
export const ordersInPrevious = (days: number) => ordersBetween(days * 2, days);

export type Metrics = {
  revenue: number;
  orders: number;
  aov: number;
  customers: number;
  unitsSold: number;
  profit: number;
};

export const metricsFor = (list: Order[]): Metrics => {
  const paid = list.filter(isRevenue);
  const revenue = paid.reduce((s, o) => s + o.total, 0);
  const profit = paid.reduce(
    (s, o) => s + o.lines.reduce((t, l) => t + l.qty * (l.price - getProduct(l.productId).cost), 0),
    0,
  );
  return {
    revenue,
    orders: list.length,
    aov: paid.length ? revenue / paid.length : 0,
    customers: new Set(list.map((o) => o.customerId)).size,
    unitsSold: paid.reduce((s, o) => s + o.lines.reduce((t, l) => t + l.qty, 0), 0),
    profit,
  };
};

export const pctChange = (now: number, before: number) =>
  before === 0 ? 0 : ((now - before) / before) * 100;

/** Daily totals for the last `days` days, oldest first. */
export const dailySeries = (days: number, offsetDays = 0) =>
  Array.from({ length: days }, (_, i) => {
    const ago = days - 1 - i + offsetDays;
    const dayStart = today.getTime() - ago * DAY;
    const dayOrders = orders.filter(
      (o) => o.date.getTime() >= dayStart && o.date.getTime() < dayStart + DAY,
    );
    const m = metricsFor(dayOrders);
    return { date: new Date(dayStart), ...m };
  });

export const salesByCategory = (list: Order[]) => {
  const map = new Map<Category, number>(categories.map((c) => [c, 0]));
  list.filter(isRevenue).forEach((o) =>
    o.lines.forEach((l) => {
      const c = getProduct(l.productId).category;
      map.set(c, (map.get(c) ?? 0) + l.qty * l.price);
    }),
  );
  return [...map.entries()].map(([category, revenue]) => ({ category, revenue })).sort((a, b) => b.revenue - a.revenue);
};

export const topProducts = (list: Order[], limit = 5) => {
  const map = new Map<string, { units: number; revenue: number }>();
  list.filter(isRevenue).forEach((o) =>
    o.lines.forEach((l) => {
      const cur = map.get(l.productId) ?? { units: 0, revenue: 0 };
      cur.units += l.qty;
      cur.revenue += l.qty * l.price;
      map.set(l.productId, cur);
    }),
  );
  return [...map.entries()]
    .map(([id, v]) => ({ product: getProduct(id), ...v }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit);
};

export const statusBreakdown = (list: Order[]) => {
  const all: OrderStatus[] = ["Delivered", "Shipped", "Processing", "Pending", "Cancelled", "Refunded"];
  return all.map((status) => ({ status, count: list.filter((o) => o.status === status).length }));
};

export const lowStock = () =>
  products.filter((p) => p.stock <= p.reorderAt).sort((a, b) => a.stock / a.reorderAt - b.stock / b.reorderAt);

// ---------- formatting ----------
export const money = (n: number, opts: { compact?: boolean; cents?: boolean } = {}) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: opts.compact ? "compact" : "standard",
    maximumFractionDigits: opts.compact ? 1 : opts.cents ? 2 : 0,
    minimumFractionDigits: opts.cents && !opts.compact ? 2 : 0,
  }).format(n);

export const count = (n: number) => new Intl.NumberFormat("en-US").format(Math.round(n));

export const channelKey = (c: Order["channel"]) => (c === "Online store" ? "online" : c === "Mobile app" ? "app" : "marketplace");
export const paymentKey = (p: Order["payment"]) => (p === "Card" ? "card" : p === "Apple Pay" ? "applePay" : "cod");

/** Units, revenue and order count per product for a set of orders. */
export const productSales = (list: Order[]) => {
  const map = new Map<string, { units: number; revenue: number; orders: number }>();
  list.filter(isRevenue).forEach((o) =>
    o.lines.forEach((l) => {
      const cur = map.get(l.productId) ?? { units: 0, revenue: 0, orders: 0 };
      cur.units += l.qty;
      cur.revenue += l.qty * l.price;
      cur.orders += 1;
      map.set(l.productId, cur);
    }),
  );
  return map;
};

export type StockLevel = "in" | "low" | "out";
export const stockLevel = (p: { stock: number; reorderAt: number }): StockLevel =>
  p.stock <= 0 ? "out" : p.stock <= p.reorderAt ? "low" : "in";
