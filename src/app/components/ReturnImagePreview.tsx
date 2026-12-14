import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ReturnImagePreview({ src, alt }: { src: string; alt: string }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button type="button" aria-label={`نمایش بزرگ ${alt}`} className="block aspect-[3/2] w-full cursor-pointer overflow-hidden rounded-xl border border-gray-200 p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#370080]">
          <ImageWithFallback src={src} alt={alt} className="h-full w-full object-cover" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/15 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 duration-200 motion-reduce:animate-none" />
        <Dialog.Content dir="rtl" aria-describedby={undefined} style={{ fontFamily: "'Vazirmatn', sans-serif" }} className="fixed left-1/2 top-1/2 z-[71] grid h-[min(85dvh,800px)] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[960px] -translate-x-1/2 -translate-y-1/2 grid-rows-[auto_minmax(0,1fr)] gap-4 rounded-3xl border border-gray-200 bg-white p-4 shadow-lg outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 duration-200 motion-reduce:animate-none sm:p-6">
          <div className="flex min-h-11 items-center justify-between gap-4">
            <Dialog.Title className="text-sm font-semibold text-[#1E2939] sm:text-base">{alt}</Dialog.Title>
            <Dialog.Close aria-label="بستن تصویر" className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#CA165C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA165C]">
              <X size={24} strokeWidth={1.8} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <ImageWithFallback src={src} alt={alt} className="h-full min-h-0 w-full object-contain" />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
