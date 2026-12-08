import type { ReactNode } from "react"
import { Zap } from "lucide-react"
import statement from "@/assets/icons/profile-statement.svg"
import wallet from "@/assets/icons/profile-wallet.svg"
import orders from "@/assets/icons/profile-orders.svg"
import logout from "@/assets/icons/profile-logout.svg"
import returnRequest from "@/assets/icons/profile-return.svg"
import account from "@/assets/icons/profile-account.svg"
import notifications from "@/assets/icons/profile-notifications.svg"
import lists from "@/assets/icons/profile-lists.svg"
import returns from "@/assets/icons/profile-returns.svg"

const icons: Record<string, string> = {
  statement, wallet, orders, logout, return: returnRequest,
  profile: account, notifs: notifications, lists, returns,
}

export function ProfileMenuIcon({ section, fallback }: { section: string; fallback: ReactNode }) {
  if (section === "quick") return <span aria-hidden="true" className="flex size-[26.6667px] shrink-0 items-center justify-center text-[#8A909C]"><Zap size={18.3333} strokeWidth={1.6} style={{ color: "#8A909C" }} /></span>
  return icons[section]
    ? <img src={icons[section]} alt="" aria-hidden="true" width={26.6667} height={26.6667} className="size-[26.6667px] shrink-0 object-contain" />
    : <>{fallback}</>
}
