import { useRef } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

export function ActionConfirmDialog({ open, onOpenChange, title, message, confirmLabel, cancelLabel, onConfirm, cancelOutlined = true }: {
  open: boolean; onOpenChange: (open: boolean) => void; title: string; message: string;
  confirmLabel: string; cancelLabel: string; onConfirm: () => void; cancelOutlined?: boolean;
}) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  return <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent dir="rtl" onOpenAutoFocus={event => { event.preventDefault(); cancelRef.current?.focus(); }} style={{ fontFamily: "'Vazirmatn', sans-serif" }} className="w-[calc(100%-2rem)] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[28px] border-gray-200 bg-white p-5 sm:max-w-[640px] sm:p-6 [&>button.absolute]:left-4 [&>button.absolute]:right-auto [&>button.absolute]:top-4 [&>button.absolute]:flex [&>button.absolute]:size-10 [&>button.absolute]:items-center [&>button.absolute]:justify-center [&>button.absolute]:text-[#CA165C] [&>button.absolute]:border-0 [&>button.absolute]:focus:ring-0 [&>button.absolute]:focus:ring-offset-0 [&>button.absolute]:focus:outline-none [&>button.absolute]:focus-visible:outline-2 [&>button.absolute]:focus-visible:outline-offset-2 [&>button.absolute]:focus-visible:outline-[#CA165C] motion-reduce:animate-none">
      <DialogHeader className="border-b border-gray-200 pb-4 pl-10 text-right sm:text-right">
        <DialogTitle className="text-base font-semibold text-[#1E2939]">{title}</DialogTitle>
      </DialogHeader>
      <DialogDescription className="text-right text-[15px] font-normal leading-7 text-[#6A7282]">{message}</DialogDescription>
      <div dir="ltr" className="mt-4 grid grid-cols-2 items-stretch gap-2 sm:flex sm:flex-nowrap">
        <button type="button" onClick={onConfirm} className="min-h-11 min-w-0 cursor-pointer rounded-xl bg-[#CA165C] px-2 py-2.5 sm:px-4 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA165C]">{confirmLabel}</button>
        <button ref={cancelRef} style={cancelOutlined ? { border: "1px solid #CA165C" } : undefined} type="button" onClick={() => onOpenChange(false)} className="min-h-11 min-w-0 cursor-pointer rounded-xl bg-transparent px-2 py-2.5 sm:px-4 text-sm font-semibold text-[#CA165C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#370080]">{cancelLabel}</button>
      </div>
    </DialogContent>
  </Dialog>;
}
