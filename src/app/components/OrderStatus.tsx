import type { ReactNode } from "react";
import "./OrderStatus.css";

const icons: Record<string, ReactNode> = {
  approval: <><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M12 7v5l3 2"/><circle cx="19" cy="19" r="3.5" fill="white"/><path d="M18.2 18a1 1 0 0 1 1.8.6c0 .8-1 1-1 1.6 M19 21.4h.01"/></>,
  payment: <><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19 M6 15h3"/><circle cx="18" cy="18" r="4" fill="white"/><path d="M18 15.8V18l1.5 1"/></>,
  approved: <><circle cx="12" cy="12" r="9"/><path d="m7.5 12 3 3 6-6"/></>,
  processing: <><path d="M20 9a8 8 0 0 0-14-3L4 8 M4 4v4h4 M4 15a8 8 0 0 0 14 3l2-2 M16 16h4v4"/><circle cx="12" cy="12" r="2.5"/></>,
  delivered: <><path d="m3 7 9-4 9 4v10l-9 4-9-4V7Z M3 7l9 4 9-4 M12 11v10 M8 5l9 4"/><circle cx="19" cy="19" r="3.5" fill="white"/><path d="m17.5 19 1 1 2-2"/></>,
  canceled: <><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6 M15 9l-6 6"/></>,
};

export function getOrderStatus(tab: string, status: string) {
  const label = ({ paid: "پرداخت شده", confirmed: "تأیید شده", awaiting_payment: "در انتظار پرداخت", awaiting_approval: "در انتظار تأیید", cancelled: "لغو شده", delivered: "تحویل شده" } as Record<string, string>)[status] ?? "در انتظار تأیید";
  if (tab === "current") return { variant: "approved", label };
  if (tab === "cancelled") return { variant: "canceled", label: "لغو شده" };
  if (tab === "delivered") return { variant: "delivered", label: "تحویل شده" };
  if (status === "awaiting_payment") return { variant: "payment", label };
  if (status === "awaiting_approval") return { variant: "approval", label };
  return { variant: "approved", label };
}

export function OrderStatus({ tab, status }: { tab: string; status: string }) {
  const { variant, label } = getOrderStatus(tab, status);
  return <span dir="rtl" className={`order-status status status--${variant} ${tab === "current" ? "status--current" : ""} mr-auto rounded-full pl-1 pr-3 py-1 text-sm font-semibold sm:mr-0 sm:px-3 sm:text-base sm:font-black`}>
    {label}<svg viewBox="0 0 24 24" aria-hidden="true">{icons[variant]}</svg>
  </span>;
}
