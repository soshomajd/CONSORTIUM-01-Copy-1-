import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Search } from "lucide-react";
import "./OrderSearchField.css";

const hint = "جستجو بر اساس کد سفارش، کد سفارش سایت، شماره حواله یا Uid";

export function OrderSearchField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const viewportRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const viewport = viewportRef.current;
    const text = textRef.current;
    if (!viewport || !text) return;
    const measure = () => {
      const copy = text.firstElementChild as HTMLElement | null;
      const width = copy?.getBoundingClientRect().width ?? 0;
      setDistance(width - 32 > viewport.clientWidth ? width : 0);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(text);
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <div className="profile-order-search mb-6 flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 sm:py-3">
      <Search size={16} className="shrink-0 text-gray-400" aria-hidden="true" />
      <div className="relative min-w-0 flex-1">
        <input type="text" value={value} onChange={event => onChange(event.target.value)}
          aria-label="جستجوی سفارش با کد سفارش، کد سفارش سایت، شماره حواله یا Uid" title={hint} placeholder={hint}
          className="w-full min-w-0 bg-transparent text-right text-sm font-light text-gray-400 outline-none placeholder:text-gray-400 sm:font-normal"
          style={{ fontFamily: "'Vazirmatn', sans-serif", fontSize: 14 }} />
        <span ref={viewportRef} aria-hidden="true" data-overflow={distance > 0} hidden={Boolean(value)}
          className="profile-order-search-hint" style={{ "--order-search-distance": `${distance}px`, "--order-search-duration": `${Math.max(1, distance / 20)}s` } as CSSProperties}>
          <span ref={textRef}><span>{hint}</span><span>{hint}</span></span>
        </span>
      </div>
    </div>
  );
}
