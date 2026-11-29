import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { gsap } from "../lib/gsap";

const testimonials = [
  { name: "Sofia Laurent", trip: "Paris & France", quote: "Every detail felt effortless. The hotel, transfers and local guide made our anniversary unforgettable.", initials: "SL" },
  { name: "Daniel Wilson", trip: "Istanbul, Turkiye", quote: "The most beautiful and stress-free trip we have ever booked. We came home with memories for life.", initials: "DW" },
  { name: "Maya Rahimi", trip: "Egypt Adventure", quote: "Fast booking, honest prices and exceptional support. TicketPlan took care of everything for our family.", initials: "MR" },
];

export default function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-panel", {
        y: 50,
        scale: 0.96,
        duration: 1,
        scrollTrigger: { trigger: root.current, start: "top 82%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const move = (step: number) => {
    gsap.to(".testimonial-panel", {
      x: step > 0 ? -20 : 20,
      opacity: 0,
      duration: 0.25,
      onComplete: () => {
        setIndex((current) => (current + step + testimonials.length) % testimonials.length);
        gsap.fromTo(".testimonial-panel", { x: step > 0 ? 20 : -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "power3.out" });
      },
    });
  };

  const item = testimonials[index];

  return (
    <section ref={root} className="mx-auto max-w-6xl px-4 pt-16">
      <div className="testimonial-panel relative overflow-hidden rounded-[30px] grad-brand px-6 py-10 text-white sm:px-10 md:px-14">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[40px] border-white/5" />
        <Quote className="absolute right-8 top-8 h-16 w-16 text-white/10" />
        <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-sun">Traveler stories</p>
            <h2 className="mb-6 text-2xl font-bold sm:text-3xl">Loved by travelers worldwide</h2>
            <div className="mb-4 flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-sun text-sun" />)}
            </div>
            <blockquote className="max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">"{item.quote}"</blockquote>
            <div className="mt-6 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-white text-sm font-bold text-brand-700">{item.initials}</div>
              <div>
                <p className="text-sm font-bold">{item.name}</p>
                <p className="text-xs text-white/65">{item.trip}</p>
              </div>
            </div>
          </div>
          <div className="flex gap-2 md:flex-col">
            <button onClick={() => move(-1)} aria-label="Previous testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10 transition hover:bg-white hover:text-brand-700"><ArrowLeft className="h-4 w-4" /></button>
            <button onClick={() => move(1)} aria-label="Next testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10 transition hover:bg-white hover:text-brand-700"><ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
