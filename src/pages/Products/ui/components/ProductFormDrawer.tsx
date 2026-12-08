import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Drawer from "@/components/ui/Drawer";
import Select from "@/components/ui/Select";
import { categories, money, type Category, type StoreProduct } from "@/lib/storeData";
import { useStoreEdits } from "@/store/useStoreEdits";

type Form = { name: string; sku: string; category: Category; price: string; cost: string; stock: string; reorderAt: string };
const empty: Form = { name: "", sku: "", category: "Accessories", price: "", cost: "", stock: "", reorderAt: "10" };

export default function ProductFormDrawer({ open, product, onClose }: { open: boolean; product: StoreProduct | null; onClose: () => void }) {
  const { t } = useTranslation();
  const saveProduct = useStoreEdits((s) => s.saveProduct);
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});

  useEffect(() => {
    if (!open) return;
    setErrors({});
    setForm(
      product
        ? { name: product.name, sku: product.sku, category: product.category, price: String(product.price), cost: String(product.cost), stock: String(product.stock), reorderAt: String(product.reorderAt) }
        : empty,
    );
  }, [open, product]);

  const set = (k: keyof Form) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e: typeof errors = {};
    if (form.name.trim().length < 2) e.name = t("productForm.errName");
    if (!/^[A-Z0-9-]{3,}$/i.test(form.sku.trim())) e.sku = t("productForm.errSku");
    const price = Number(form.price), cost = Number(form.cost);
    if (!(price > 0)) e.price = t("productForm.errPrice");
    if (!(cost >= 0) || form.cost === "") e.cost = t("productForm.errCost");
    else if (cost >= price) e.cost = t("productForm.errCostHigh");
    if (!Number.isInteger(Number(form.stock)) || Number(form.stock) < 0 || form.stock === "") e.stock = t("productForm.errStock");
    if (!Number.isInteger(Number(form.reorderAt)) || Number(form.reorderAt) < 0) e.reorderAt = t("productForm.errStock");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    saveProduct({
      ...(product ?? { popularity: 1 }),
      id: product?.id ?? `n${Date.now()}`,
      name: form.name.trim(),
      sku: form.sku.trim().toUpperCase(),
      category: form.category,
      price: Number(form.price),
      cost: Number(form.cost),
      stock: Number(form.stock),
      reorderAt: Number(form.reorderAt),
    } as StoreProduct);
    onClose();
  };

  const price = Number(form.price), cost = Number(form.cost);
  const margin = price > 0 && cost >= 0 && form.cost !== "" ? ((price - cost) / price) * 100 : null;

  const Field = ({ k, label, type = "text", prefix, hint }: { k: keyof Form; label: string; type?: string; prefix?: string; hint?: string }) => (
    <div>
      <label htmlFor={`pf-${k}`} className="label-ui">{label}</label>
      <div className="relative">
        {prefix && <span className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-[14px] text-ink-faint">{prefix}</span>}
        <input
          id={`pf-${k}`}
          type={type}
          inputMode={type === "number" ? "decimal" : undefined}
          value={form[k]}
          onChange={(e) => set(k)(e.target.value)}
          className={`input-ui ${prefix ? "ps-7" : ""} ${errors[k] ? "border-rose-400 focus:border-rose-400 focus:ring-rose-100" : ""}`}
        />
      </div>
      {errors[k] ? <p className="mt-1.5 text-[12.5px] text-rose-600">{errors[k]}</p> : hint && <p className="mt-1.5 text-[12.5px] text-ink-faint">{hint}</p>}
    </div>
  );

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={product ? t("productForm.editTitle") : t("productForm.addTitle")}
      subtitle={product ? product.sku : t("productForm.addSubtitle")}
      footer={
        <div className="flex gap-2">
          <button className="btn-secondary flex-1" onClick={onClose}>{t("common.cancel")}</button>
          <button className="btn-primary flex-1" onClick={submit}>{product ? t("common.saveChanges") : t("productForm.create")}</button>
        </div>
      }
    >
      <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        {Field({ k: "name", label: t("productForm.name") })}
        <div className="grid grid-cols-2 gap-4">
          {Field({ k: "sku", label: t("productForm.sku"), hint: "e.g. AU-XM5" })}
          <div>
            <span className="label-ui">{t("productForm.category")}</span>
            <Select className="w-full" label={t("productForm.category")} value={form.category} onChange={(v) => set("category")(v)} options={categories.map((c) => ({ value: c, label: t(`categories.${c}`) }))} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {Field({ k: "price", label: t("productForm.price"), type: "number", prefix: "$" })}
          {Field({ k: "cost", label: t("productForm.cost"), type: "number", prefix: "$" })}
        </div>
        {margin !== null && margin > 0 && (
          <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 text-[13px]">
            <span className="text-ink-muted">{t("productForm.margin")}</span>
            <span className="num font-semibold text-ink">{money(price - cost, { cents: true })} · {margin.toFixed(1)}%</span>
          </div>
        )}
        <div className="grid grid-cols-2 gap-4">
          {Field({ k: "stock", label: t("productForm.stock"), type: "number" })}
          {Field({ k: "reorderAt", label: t("productForm.reorderAt"), type: "number", hint: t("productForm.reorderHint") })}
        </div>
        <button type="submit" className="hidden" />
      </form>
    </Drawer>
  );
}
