import React from "react";
import { Check } from "lucide-react";

type CheckboxWithLabelProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  id?: string;
};

const CheckboxWithLabel: React.FC<CheckboxWithLabelProps> = ({ checked, onChange, label, id }) => (
  <label className="flex cursor-pointer items-center gap-2.5 text-[13.5px] text-ink-soft" htmlFor={id}>
    <span className="relative inline-flex h-5 w-5 shrink-0">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer absolute inset-0 cursor-pointer opacity-0" />
      <span className="flex h-5 w-5 items-center justify-center rounded-md border border-[#D0D5DD] bg-white transition peer-checked:border-brand-600 peer-checked:bg-brand-600 peer-focus-visible:ring-4 peer-focus-visible:ring-brand-100">
        {checked && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
      </span>
    </span>
    {label && <span>{label}</span>}
  </label>
);

export default CheckboxWithLabel;
