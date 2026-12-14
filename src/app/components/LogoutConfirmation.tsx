import { useState, type ComponentProps } from "react";
import { ActionConfirmDialog } from "./ActionConfirmDialog";

export function LogoutConfirmation({ open, onOpenChange, onConfirm }: { open: boolean; onOpenChange: (open: boolean) => void; onConfirm: () => void }) {
  return <ActionConfirmDialog open={open} onOpenChange={onOpenChange} title="خروج از حساب کاربری" message="با خروج از حساب کاربری برای ادامه خرید باید مجدد وارد شوید." confirmLabel="خروج از حساب" cancelLabel="انصراف" cancelOutlined onConfirm={() => {
    window.dispatchEvent(new Event("consortium:logout-confirmed"));
    onOpenChange(false);
    onConfirm();
  }} />;
}

export function LogoutButton({ onConfirm, children, ...props }: Omit<ComponentProps<"button">, "onClick"> & { onConfirm: () => void }) {
  const [open, setOpen] = useState(false);
  return <><button {...props} type="button" onClick={() => setOpen(true)}>{children}</button><LogoutConfirmation open={open} onOpenChange={setOpen} onConfirm={onConfirm} /></>;
}
