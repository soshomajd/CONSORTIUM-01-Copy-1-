import { useState, type ComponentProps } from "react";
import { ActionConfirmDialog } from "./ActionConfirmDialog";

export function LogoutConfirmation({ open, onOpenChange, onConfirm }: { open: boolean; onOpenChange: (open: boolean) => void; onConfirm: () => void }) {
  return <ActionConfirmDialog open={open} onOpenChange={onOpenChange} title="خروج از حساب کاربری" message="آیا از خروج از حساب کاربری خود مطمئن هستید؟ در صورت وجود اطلاعات ثبت‌نشده در فرم، این اطلاعات ذخیره نخواهند شد." confirmLabel="بله، خارج می‌شوم" cancelLabel="ماندن در حساب کاربری" cancelOutlined onConfirm={() => {
    window.dispatchEvent(new Event("consortium:logout-confirmed"));
    onOpenChange(false);
    onConfirm();
  }} />;
}

export function LogoutButton({ onConfirm, children, ...props }: Omit<ComponentProps<"button">, "onClick"> & { onConfirm: () => void }) {
  const [open, setOpen] = useState(false);
  return <><button {...props} type="button" onClick={() => setOpen(true)}>{children}</button><LogoutConfirmation open={open} onOpenChange={setOpen} onConfirm={onConfirm} /></>;
}
