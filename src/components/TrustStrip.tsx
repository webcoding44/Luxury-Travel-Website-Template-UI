import { useEffect, useRef } from "react";
import { BadgeCheck, Globe2, Headphones, ShieldCheck } from "lucide-react";
import { gsap } from "../lib/gsap";

export default function TrustStrip() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".trust-item", {
        y: 25,
        stagger: 0.12,
        duration: 0.7,
        scrollTrigger: { trigger: root.current, start: "top 90%" },
      });
      gsap.to(".trust-icon", {
        y: -5,
        repeat: -1,
        yoyo: true,
        stagger: 0.18,
        duration: 1.2,
        ease: "sine.inOut",
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const items = [
    { icon: ShieldCheck, title: "Secure booking", text: "Protected payments" },
    { icon: BadgeCheck, title: "Verified stays", text: "Quality checked" },
    { icon: Globe2, title: "Worldwide routes", text: "120+ destinations" },
    { icon: Headphones, title: "Always available", text: "Support around the clock" },
  ];

  return (
    <section ref={root} className="mx-auto max-w-6xl px-4 pt-16">
      <div className="grid grid-cols-2 gap-3 rounded-[24px] border border-brand-100 bg-brand-50/70 p-4 md:grid-cols-4">
        {items.map((item) => (
          <div key={item.title} className="trust-item flex items-center gap-3 rounded-2xl bg-white/70 px-3 py-4 sm:px-5">
            <item.icon className="trust-icon h-7 w-7 shrink-0 text-brand-600" strokeWidth={1.7} />
            <div>
              <p className="text-xs font-bold text-slate-900">{item.title}</p>
              <p className="mt-0.5 text-[10px] text-slate-500">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
