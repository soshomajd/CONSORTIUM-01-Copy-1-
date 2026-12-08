import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Info, X } from "lucide-react"

const noticeEvent = "consortiumProductActionNotice"

export function showProductActionNotice(message: string) {
  window.dispatchEvent(new CustomEvent(noticeEvent, { detail: message }))
}

function getNoticeTop() {
  const anchor = document.querySelector(".storefront-header .home-announcement")
    ?? document.querySelector(".storefront-header")
  return (anchor?.getBoundingClientRect().bottom ?? 8) + 10
}

export function ProductActionNotice() {
  const [notice, setNotice] = useState<{ message: string; id: number } | null>(null)
  const [top, setTop] = useState(getNoticeTop)
  const sequence = useRef(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const show = (event: Event) => {
      setTop(getNoticeTop())
      setNotice({ message: (event as CustomEvent<string>).detail, id: ++sequence.current })
    }
    const reposition = () => setTop(getNoticeTop())
    const header = document.querySelector(".storefront-header")
    const observer = new ResizeObserver(reposition)
    if (header) observer.observe(header)
    window.addEventListener(noticeEvent, show)
    window.addEventListener("resize", reposition)
    reposition()
    return () => {
      observer.disconnect()
      window.removeEventListener(noticeEvent, show)
      window.removeEventListener("resize", reposition)
    }
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(null), 5000)
    return () => window.clearTimeout(timer)
  }, [notice])

  return createPortal(<AnimatePresence>
    {notice && <motion.div
      key="product-action-notice"
      dir="rtl"
      role="status"
      aria-live="polite"
      aria-atomic="true"
      data-product-action-notice
      onPointerDown={event => event.stopPropagation()}
      initial={{ opacity: 0, y: reducedMotion ? 0 : -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reducedMotion ? 0 : -4 }}
      transition={{ duration: reducedMotion ? 0 : 0.18, ease: "easeOut" }}
      className="pointer-events-auto fixed left-1/2 z-[100] flex min-h-14 w-[calc(100%-2rem)] max-w-[480px] -translate-x-1/2 items-center gap-2 rounded-xl bg-[#370080] py-1.5 pr-3 pl-1.5 text-white shadow-[0_4px_16px_rgba(55,0,128,0.14)]"
      style={{ top, fontFamily: "'Vazirmatn', sans-serif" }}
    >
      <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/15"><Info size={17} strokeWidth={1.8} /></span>
      <span key={notice.id} className="min-w-0 flex-1 py-1 text-right text-[14px] font-semibold leading-6">{notice.message}</span>
      <button type="button" aria-label="بستن اعلان" onClick={() => setNotice(null)} className="flex size-11 shrink-0 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"><span className="flex size-6 items-center justify-center rounded-full bg-white/15"><X size={13} strokeWidth={1.8} aria-hidden="true" /></span></button>
    </motion.div>}
  </AnimatePresence>, document.body)
}
