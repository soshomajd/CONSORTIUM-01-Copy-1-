import { Minus, Plus } from "lucide-react";
import { useEffect, useState } from "react";

export function ProfileQuantityStepper({ value, onChange, label, min = 0, tone = "purple", showValueBorder = true, compactSpacing = false, editable = false }: {
  value: number;
  onChange: (value: number) => void;
  label: string;
  min?: number;
  tone?: "purple" | "pink";
  showValueBorder?: boolean;
  compactSpacing?: boolean;
  editable?: boolean;
}) {
  const color = tone === "pink" ? "text-[#CA165C] border-[#CA165C] focus-visible:outline-[#CA165C]" : "text-[#370080] border-[#370080] focus-visible:outline-[#370080]";
  const cell = "flex size-7 shrink-0 items-center justify-center rounded-lg border p-0 text-xs font-medium leading-none focus-visible:outline-2 focus-visible:outline-offset-2 sm:size-8 sm:text-sm";
  const hover = editable ? "transition-colors duration-200 ease-out enabled:hover:bg-[#CA165C] enabled:hover:text-white motion-reduce:transition-none" : "";
  return (
    <div className={`mx-auto grid w-fit grid-cols-1 items-center justify-center sm:grid-cols-3 ${compactSpacing ? "gap-0" : "gap-1"}`} role="group" aria-label={`تعداد ${label}`}>
      <button type="button" aria-label={`افزایش تعداد ${label}`} onClick={() => onChange(value + 1)} className={`${cell} bg-white ${color} ${hover}`}>
        <QuantityIcon increase editable={editable} />
      </button>
      <span aria-live="polite" aria-atomic="true" style={showValueBorder ? undefined : { borderWidth: 0 }} className={`${cell} ${tone === "purple" ? "border-transparent bg-[#F4F4F6] text-[#1E2939]" : `bg-white ${color}`}`}>
        {editable ? <QuantityInput value={value} min={min} label={label} onChange={onChange} /> : value.toLocaleString("fa-IR")}
      </span>
      <button type="button" aria-label={`کاهش تعداد ${label}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))} className={`${cell} bg-white ${color} ${hover} disabled:cursor-not-allowed disabled:opacity-40`}>
        <QuantityIcon editable={editable} />
      </button>
    </div>
  );
}

function QuantityInput({ value, min, label, onChange }: { value: number; min: number; label: string; onChange: (value: number) => void }) {
  const format = (number: number) => number.toLocaleString("fa-IR", { useGrouping: false });
  const [draft, setDraft] = useState(() => format(value));
  useEffect(() => { setDraft(format(value)); }, [value]);
  return <input type="text" inputMode="numeric" autoComplete="off" aria-label={`ویرایش تعداد ${label}`} value={draft}
    className="h-full w-full min-w-0 cursor-text rounded-lg bg-transparent p-0 text-center text-inherit [font:inherit] border-0 shadow-none outline-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
    onChange={event => {
      const next = event.target.value.replace(/[۰-۹]/g, digit => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[٠-٩]/g, digit => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
      if (!/^\d*$/.test(next) || (next !== "" && !Number.isSafeInteger(Number(next)))) return;
      setDraft(event.target.value);
      if (next !== "") onChange(Math.max(min, Number(next)));
    }}
    onBlur={() => { if (draft === "") onChange(min); setDraft(format(draft === "" ? min : value)); }}
    onKeyDown={event => { if (event.key === "Enter") event.currentTarget.blur(); }} />;
}

function QuantityIcon({ increase = false, editable }: { increase?: boolean; editable: boolean }) {
  if (!editable) return increase ? <Plus size={12} strokeWidth={2.25} shapeRendering="geometricPrecision" aria-hidden="true" /> : <Minus size={12} strokeWidth={2.25} shapeRendering="geometricPrecision" aria-hidden="true" />;
  return <svg width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" shapeRendering="geometricPrecision" className="shrink-0" aria-hidden="true"><path d={increase ? "M4 8h8M8 4v8" : "M4 8h8"} vectorEffect="non-scaling-stroke" /></svg>;
}
