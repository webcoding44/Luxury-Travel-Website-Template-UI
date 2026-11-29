import { useEffect, useRef } from "react";
import { CalendarCheck, Compass, Headphones, MapPinned } from "lucide-react";
import { gsap } from "../lib/gsap";

const steps = [
  { icon: MapPinned, number: "01", title: "Choose your escape", text: "Find a destination that matches your pace and style." },
  { icon: CalendarCheck, number: "02", title: "Plan in a few clicks", text: "Select dates, travelers and a perfectly curated package." },
  { icon: Compass, number: "03", title: "Travel with confidence", text: "Enjoy local expertise, flexible stays and trusted support." },
];

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".experience-copy", {
        y: 35,
        duration: 0.9,
        scrollTrigger: { trigger: root.current, start: "top 82%" },
      });
      gsap.from(".experience-step", {
        y: 55,
        stagger: 0.14,
        duration: 0.85,
        ease: "back.out(1.3)",
        scrollTrigger: { trigger: ".experience-grid", start: "top 88%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="mx-auto max-w-6xl px-4 pt-16">
      <div className="experience-copy mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-brand-600">How it works</p>
          <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">Your best trip starts here</h2>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-xs font-semibold text-brand-700">
          <Headphones className="h-4 w-4" />
          Expert support, 24/7
        </div>
      </div>
      <div className="experience-grid grid gap-4 md:grid-cols-3">
        {steps.map((step) => (
          <article key={step.number} className="experience-step group relative overflow-hidden rounded-2xl border border-brand-100 bg-white p-6 shadow-lg shadow-brand-900/5 transition duration-500 hover:-translate-y-2 hover:border-brand-300 hover:shadow-xl">
            <span className="absolute right-5 top-3 text-5xl font-extrabold text-brand-50 transition group-hover:text-brand-100">{step.number}</span>
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl grad-brand text-white shadow-lg shadow-brand-700/20">
              <step.icon className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
