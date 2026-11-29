import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

const stats = [
  { n: 120, suf: "+", label: "Destinations" },
  { n: 48, suf: "K", label: "Happy Travelers" },
  { n: 350, suf: "+", label: "Tour Packages" },
  { n: 15, suf: "", label: "Years Experience" },
];

export default function Stats() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const obj = { v: 0 };
        const end = Number(el.dataset.n);
        gsap.to(obj, {
          v: end,
          duration: 2.2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = String(Math.round(obj.v))),
        });
      });
      gsap.from(".stat", { y: 30, stagger: 0.12, duration: 0.8, scrollTrigger: { trigger: root.current, start: "top 88%" } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="max-w-6xl mx-auto px-4 pt-14">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="stat text-center rounded-2xl bg-brand-50 border border-brand-100 py-5 hover:-translate-y-1 hover:shadow-lg transition">
            <div className="text-3xl font-extrabold text-brand-700">
              <span className="stat-num" data-n={s.n}>0</span>
              {s.suf}
            </div>
            <div className="text-xs text-slate-600 mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
