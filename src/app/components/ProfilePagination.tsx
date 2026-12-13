import { ChevronLeft, ChevronRight } from "lucide-react";
import { getPaginationItems } from "@/app/lib/pagination";

const fmt = (number: number) => number.toLocaleString("fa-IR");

export function ProfilePagination({ page, totalPages, onPageChange, compact = false }: { page: number; totalPages: number; onPageChange: (page: number) => void; compact?: boolean }) {
  if (totalPages <= 1) return null;
  const arrowClass = "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent p-0 text-[#CA165C] transition-opacity disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA165C]";

  return (
    <nav aria-label="صفحه‌بندی" className="mt-6 flex flex-wrap items-center justify-center gap-1.5" dir="rtl" style={{ fontFamily: "'Vazirmatn', sans-serif" }}>
      <button type="button" aria-label="صفحه قبل" disabled={page === 1} onClick={() => onPageChange(page - 1)} className={arrowClass}>
        <ChevronRight size={16} aria-hidden="true" />
      </button>
      {(compact ? getPaginationItems(page, totalPages) : Array.from({ length: totalPages }, (_, index) => index + 1)).map(number => typeof number === "string" ? (
        <span key={number} aria-hidden="true" className="flex h-9 w-5 items-center justify-center text-sm text-[#CA165C]">…</span>
      ) : (
        <button key={number} type="button" aria-label={`صفحه ${fmt(number)}`} aria-current={page === number ? "page" : undefined} onClick={() => onPageChange(number)}
          className={`flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#CA165C] p-0 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA165C] ${page === number ? "bg-[#CA165C] font-black text-white" : "bg-white font-normal text-[#CA165C]"}`}>
          {fmt(number)}
        </button>
      ))}
      <button type="button" aria-label="صفحه بعد" disabled={page === totalPages} onClick={() => onPageChange(page + 1)} className={arrowClass}>
        <ChevronLeft size={16} aria-hidden="true" />
      </button>
    </nav>
  );
}
