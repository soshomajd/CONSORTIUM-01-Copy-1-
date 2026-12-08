import type { ReactElement } from "react"
import * as Tooltip from "@radix-ui/react-tooltip"
import "./ProductActionTooltip.css"

export function ProductActionTooltip({ label, children }: { label: string; children: ReactElement }) {
  return <Tooltip.Provider delayDuration={0} skipDelayDuration={0}>
    <Tooltip.Root delayDuration={0}>
      <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content dir="rtl" side="top" sideOffset={8} collisionPadding={8} data-product-action-tooltip className="z-[80] rounded-[8px] border border-gray-200 bg-white px-3 py-2 text-[13px] font-normal leading-normal text-[#B7B7BA] shadow-[0_2px_8px_rgba(0,0,0,0.06)]" style={{ fontFamily: "'HomeIRANSans', 'Vazirmatn', sans-serif" }}>
          {label}
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  </Tooltip.Provider>
}
