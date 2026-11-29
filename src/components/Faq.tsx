import { useEffect, useRef, useState } from "react";
import { ChevronDown, CircleHelp } from "lucide-react";
import { gsap } from "../lib/gsap";

const questions = [
  { q: "Can I customize an existing package?", a: "Yes. Dates, hotels, activities and group size can be tailored to your preferences by our travel team." },
  { q: "How do I know the final price?", a: "The price shown during checkout includes the selected package details. Our team clearly confirms flights, stays and fees before payment." },
  { q: "Can I travel with family or a large group?", a: "Absolutely. We offer family-friendly rooms and group arrangements, with itineraries designed around every age." },
  { q: "What support is available during my trip?", a: "You receive 24/7 customer support and contact details for local assistance throughout your journey." },
];

export default function Faq() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".faq-heading", {
        x: -35,
        duration: 0.9,
        scrollTrigger: { trigger: root.current, start: "top 82%" },
      });
      gsap.from(".faq-row", {
        x: 40,
        stagger: 0.1,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: { trigger: ".faq-list", start: "top 88%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const toggle = (index: number) => {
    setOpen(open === index ? -1 : index);
  };

  return (
    <section ref={root} className="mx-auto max-w-6xl px-4 pt-16">
      <div className="grid gap-8 md:grid-cols-[0.65fr_1fr]">
        <div className="faq-heading">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700"><CircleHelp className="h-6 w-6" /></span>
          <p className="mb-2 mt-5 text-xs font-bold uppercase tracking-[0.24em] text-brand-600">Need to know</p>
          <h2 className="text-3xl font-bold leading-tight text-brand-900">Frequently asked questions</h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">Everything you need to feel prepared before the adventure begins.</p>
        </div>

        <div className="faq-list space-y-3">
          {questions.map((item, index) => (
            <article key={item.q} className="faq-row overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <button type="button" onClick={() => toggle(index)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
                <span className="text-sm font-bold text-slate-900">{item.q}</span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-brand-600 transition duration-300 ${open === index ? "rotate-180" : ""}`} />
              </button>
              <div className={`grid transition-all duration-500 ${open === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{item.a}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
