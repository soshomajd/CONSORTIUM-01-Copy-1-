import { Minus, Plus } from "lucide-react";

export function ProfileQuantityStepper({ value, onChange, label, min = 0, tone = "purple", showValueBorder = true, compactSpacing = false }: {
  value: number;
  onChange: (value: number) => void;
  label: string;
  min?: number;
  tone?: "purple" | "pink";
  showValueBorder?: boolean;
  compactSpacing?: boolean;
}) {
  const color = tone === "pink" ? "text-[#CA165C] border-[#CA165C] focus-visible:outline-[#CA165C]" : "text-[#370080] border-[#370080] focus-visible:outline-[#370080]";
  const cell = "flex size-7 shrink-0 items-center justify-center rounded-lg border p-0 text-xs font-medium leading-none focus-visible:outline-2 focus-visible:outline-offset-2 sm:size-8 sm:text-sm";
  return (
    <div className={`mx-auto grid w-fit grid-cols-1 items-center justify-center sm:grid-cols-3 ${compactSpacing ? "gap-0" : "gap-1"}`} role="group" aria-label={`تعداد ${label}`}>
      <button type="button" aria-label={`افزایش تعداد ${label}`} onClick={() => onChange(value + 1)} className={`${cell} bg-white ${color}`}>
        <Plus size={12} strokeWidth={2.25} shapeRendering="geometricPrecision" aria-hidden="true" />
      </button>
      <span aria-live="polite" aria-atomic="true" style={showValueBorder ? undefined : { borderWidth: 0 }} className={`${cell} ${tone === "purple" ? "border-transparent bg-[#F4F4F6] text-[#1E2939]" : `bg-white ${color}`}`}>
        {value.toLocaleString("fa-IR")}
      </span>
      <button type="button" aria-label={`کاهش تعداد ${label}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))} className={`${cell} bg-white ${color} disabled:cursor-not-allowed disabled:opacity-40`}>
        <Minus size={12} strokeWidth={2.25} shapeRendering="geometricPrecision" aria-hidden="true" />
      </button>
    </div>
  );
}
