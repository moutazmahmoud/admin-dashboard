import { Headphones, Laptop, Monitor, Smartphone, Usb, Watch } from "lucide-react";
import type { Category, StoreProduct } from "@/lib/storeData";

const look: Record<Category, { Icon: typeof Smartphone; bg: string; fg: string }> = {
  Phones: { Icon: Smartphone, bg: "bg-sky-50", fg: "text-sky-600" },
  Laptops: { Icon: Laptop, bg: "bg-violet-50", fg: "text-violet-600" },
  Wearables: { Icon: Watch, bg: "bg-rose-50", fg: "text-rose-500" },
  Audio: { Icon: Headphones, bg: "bg-amber-50", fg: "text-amber-600" },
  Accessories: { Icon: Usb, bg: "bg-emerald-50", fg: "text-emerald-600" },
  "TV & Home": { Icon: Monitor, bg: "bg-indigo-50", fg: "text-indigo-600" },
};

/** Product photo when we have one, otherwise a tinted category icon. */
export default function ProductThumb({ product, size = 40 }: { product: StoreProduct; size?: number }) {
  const { Icon, bg, fg } = look[product.category];
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-line ${product.image ? "bg-white" : bg}`}
      style={{ width: size, height: size }}
    >
      {product.image ? (
        <img src={product.image} alt="" className="h-full w-full object-contain p-1" />
      ) : (
        <Icon className={fg} style={{ width: size * 0.45, height: size * 0.45 }} strokeWidth={1.8} />
      )}
    </span>
  );
}
