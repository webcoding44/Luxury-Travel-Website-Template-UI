import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Heart, Mountain, Sailboat, Sparkles, Utensils } from "lucide-react";
import { gsap } from "../lib/gsap";

const styles = [
  { icon: Mountain, title: "Wild & Remote", text: "Mountains, deserts and roads less traveled.", color: "from-emerald-600 to-teal-800" },
  { icon: Heart, title: "Romantic Escape", text: "Private moments in the world's dreamiest places.", color: "from-rose-500 to-fuchsia-700" },
  { icon: Sailboat, title: "Ocean Luxury", text: "Island stays, private beaches and slow days.", color: "from-sky-500 to-blue-800" },
  { icon: Utensils, title: "Taste & Culture", text: "Local tables, traditions and unforgettable flavors.", color: "from-amber-500 to-orange-700" },
];

export default function TravelStyles() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".style-heading", {
        y: 35,
        duration: 0.9,
        scrollTrigger: { trigger: root.current, start: "top 82%" },
      });
      gsap.from(".style-card", {
        y: 70,
        scale: 0.92,
        stagger: 0.12,
        duration: 0.9,
        ease: "back.out(1.3)",
        scrollTrigger: { trigger: ".style-grid", start: "top 88%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const select = (index: number) => {
    setActive(index);
    gsap.fromTo(".style-detail", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" });
  };

  return (
    <section ref={root} className="mx-auto max-w-6xl px-4 pt-16">
      <div className="style-heading mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-brand-600">Find your feeling</p>
          <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">Travel by style</h2>
        </div>
        <Sparkles className="h-8 w-8 text-sun" />
      </div>

      <div className="style-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {styles.map((style, index) => (
          <button
            key={style.title}
            type="button"
            onClick={() => select(index)}
            onMouseEnter={() => gsap.to(`#style-icon-${index}`, { rotate: 12, scale: 1.12, duration: 0.35, ease: "back.out(2)" })}
            onMouseLeave={() => gsap.to(`#style-icon-${index}`, { rotate: 0, scale: 1, duration: 0.35 })}
            className={`style-card group relative min-h-52 overflow-hidden rounded-[24px] bg-gradient-to-br p-5 text-left text-white shadow-lg transition duration-500 hover:-translate-y-2 ${style.color} ${active === index ? "ring-4 ring-brand-100" : ""}`}
          >
            <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full border-[18px] border-white/10 transition duration-700 group-hover:scale-125" />
            <span id={`style-icon-${index}`} className="grid h-11 w-11 place-items-center rounded-2xl bg-white/15 backdrop-blur">
              <style.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-8 text-lg font-bold">{style.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-white/75">{style.text}</p>
            <ArrowUpRight className="absolute bottom-5 right-5 h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        ))}
      </div>

      <div className="style-detail mt-5 overflow-hidden rounded-2xl border border-brand-100 bg-brand-50 px-5 py-4 text-sm text-brand-800">
        <strong>{styles[active].title}:</strong> {styles[active].text} Our travel designer can shape this journey around your dates and interests.
      </div>
    </section>
  );
}
