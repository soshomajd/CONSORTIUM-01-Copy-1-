import { useId } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

export function AccountInfoField({ label, value, multiline = false, dir }: { label: string; value: string; multiline?: boolean; dir?: "ltr" | "rtl" }) {
  const id = useId();
  return <>
    <label htmlFor={id} className="text-right text-sm font-semibold text-[#1E2939]">{label}</label>
    <Popover>
      <PopoverTrigger asChild>
        <button id={id} type="button" dir={dir} className={`min-h-11 w-full cursor-pointer break-words rounded-xl border border-gray-200 bg-[#FCFCFD]/50 px-3 py-2.5 text-right text-sm font-normal text-[#6A7282] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#370080] ${multiline ? "whitespace-normal leading-7" : ""}`}>
          {value}
        </button>
      </PopoverTrigger>
      <PopoverContent side="bottom" align="end" sideOffset={6} collisionPadding={12} onOpenAutoFocus={event => event.preventDefault()} dir="rtl" style={{ fontFamily: "'Vazirmatn', sans-serif" }} className="z-[60] w-max max-w-[calc(100vw-3rem)] rounded-xl border border-gray-100 bg-white px-3 py-3 text-right text-[15px] font-normal leading-6 text-[#CA165C] shadow-[0_4px_18px_rgba(0,0,0,0.08)] duration-200 ease-out motion-reduce:animate-none">
        جهت ویرایش اطلاعات با کارشناسان فروش ارتباط بگیرید.
      </PopoverContent>
    </Popover>
  </>;
}
