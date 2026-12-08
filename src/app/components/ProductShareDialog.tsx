import { useState } from "react"
import { Copy } from "lucide-react"
import { showProductActionNotice } from "./ProductActionNotice"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog"

async function copyLink(text: string) {
  try {
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return }
  } catch { /* Use the local fallback on browsers without clipboard access. */ }
  const field = document.createElement("textarea")
  const focused = document.activeElement as HTMLElement | null
  field.value = text
  field.style.cssText = "position:fixed;left:0;top:0;opacity:0;pointer-events:none"
  ;(focused?.closest('[role="dialog"]') ?? document.body).appendChild(field)
  try {
    field.focus(); field.select()
    if (!document.execCommand("copy")) throw new Error("Copy failed")
  } finally { field.remove(); focused?.focus({ preventScroll: true }) }
}

export function ProductShareDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [copying, setCopying] = useState(false)
  const handleCopy = async () => {
    setCopying(true)
    try {
      await copyLink(window.location.href)
      onOpenChange(false)
      showProductActionNotice("لینک محصول با موفقیت کپی شد.")
    } catch {
      showProductActionNotice("کپی لینک انجام نشد؛ دوباره تلاش کنید.")
    } finally { setCopying(false) }
  }
  return <>
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" onCloseAutoFocus={event => { event.preventDefault(); document.querySelector<HTMLButtonElement>('[data-product-action-icons] [aria-label="اشتراک‌گذاری محصول"]')?.focus({ preventScroll: true }) }} style={{ fontFamily: "'Vazirmatn', sans-serif" }} className="w-[calc(100%-2rem)] rounded-[28px] border-gray-200 bg-white p-6 text-[15px] text-[#1E2939] sm:max-w-[460px] [&>button.absolute]:left-4 [&>button.absolute]:right-auto [&>button.absolute]:top-4 [&>button.absolute]:flex [&>button.absolute]:size-10 [&>button.absolute]:items-center [&>button.absolute]:justify-center [&>button.absolute]:text-[#CA165C] [&>button.absolute]:focus:ring-0 [&>button.absolute]:focus:ring-offset-0">
        <DialogHeader className="border-b border-gray-200 pb-4 pl-10 text-right sm:text-right"><DialogTitle className="text-base font-semibold">اشتراک‌گذاری</DialogTitle></DialogHeader>
        <DialogDescription className="py-2 text-right text-[15px] font-normal leading-7 text-[#6A7282]">این کالا را با دوستان خود به اشتراک بگذارید!</DialogDescription>
        <button type="button" disabled={copying} onClick={handleCopy} className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#CA165C] bg-white px-4 py-2.5 text-[15px] font-semibold text-[#CA165C] transition-colors hover:bg-[#CA165C]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA165C] disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none"><Copy size={18} aria-hidden="true" />{copying ? "در حال کپی لینک…" : "کپی کردن لینک"}</button>
      </DialogContent>
    </Dialog>
  </>
}
