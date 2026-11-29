import { useEffect, useRef } from "react";
import { Calendar, MapPin, Search, Users } from "lucide-react";
import { gsap } from "../lib/gsap";

export default function SearchBar({ query, onChange, onSearch }: { query: string; onChange: (v: string) => void; onSearch: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, { y: 80, duration: 1.1, ease: "power4.out", delay: 0.4 });
      gsap.from(".sb-field", { y: 20, stagger: 0.1, duration: 0.7, delay: 0.8, ease: "power3.out" });
    }, ref);
    return () => ctx.revert();
  }, []);

  const field = "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 transition";
  const label = "flex items-center gap-2 text-xs font-semibold text-slate-800 mb-1.5";

  return (
    <div ref={ref} className="relative z-30 max-w-5xl mx-auto px-4 -mt-9">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearch();
        }}
        className="bg-white rounded-2xl shadow-2xl shadow-brand-900/20 p-4 sm:p-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr_auto] items-end"
      >
        <div className="sb-field">
          <div className={label}><MapPin className="w-4 h-4 text-brand-600" /> Where to?</div>
          <input value={query} onChange={(e) => onChange(e.target.value)} placeholder="Search destination" className={field} />
        </div>
        <div className="sb-field">
          <div className={label}><Calendar className="w-4 h-4 text-brand-600" /> Check In</div>
          <input type="date" className={field} />
        </div>
        <div className="sb-field">
          <div className={label}><Calendar className="w-4 h-4 text-brand-600" /> Check Out</div>
          <input type="date" className={field} />
        </div>
        <div className="sb-field">
          <div className={label}><Users className="w-4 h-4 text-brand-600" /> Travelers</div>
          <select className={field} defaultValue="2 Adults, 1 Child">
            <option>1 Adult</option>
            <option>2 Adults</option>
            <option>2 Adults, 1 Child</option>
            <option>2 Adults, 2 Children</option>
            <option>4 Adults</option>
          </select>
        </div>
        <button
          type="submit"
          className="sb-field shimmer relative overflow-hidden flex items-center justify-center gap-2 px-6 py-3 rounded-xl grad-brand text-white text-sm font-semibold shadow-lg shadow-brand-700/40 hover:scale-105 active:scale-95 transition sm:col-span-2 lg:col-span-1"
        >
          <Search className="w-4 h-4" /> Search
        </button>
      </form>
    </div>
  );
}
