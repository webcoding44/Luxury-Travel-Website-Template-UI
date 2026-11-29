import { useEffect, useRef } from "react";
import { ArrowRight, Clock3, MapPin, Star } from "lucide-react";
import { gsap } from "../lib/gsap";
import { IMG } from "../data";

const journeys = [
  { title: "Golden Istanbul", location: "Istanbul, Turkiye", days: "6 days", price: "$790", rating: "4.9", img: IMG.istanbul, tag: "Culture" },
  { title: "Eternal Rome", location: "Rome, Italy", days: "5 days", price: "$620", rating: "4.8", img: IMG.colosseum, tag: "City break" },
  { title: "Mystic Egypt", location: "Cairo, Egypt", days: "7 days", price: "$840", rating: "5.0", img: IMG.egypt, tag: "Adventure" },
];

export default function FeaturedJourneys() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".journey-heading", {
        y: 40,
        duration: 0.9,
        scrollTrigger: { trigger: root.current, start: "top 82%" },
      });
      gsap.from(".journey-card", {
        y: 70,
        rotateY: -12,
        transformPerspective: 900,
        stagger: 0.15,
        duration: 1,
        ease: "back.out(1.35)",
        scrollTrigger: { trigger: ".journey-grid", start: "top 88%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="mx-auto max-w-6xl px-4 pt-16" id="journeys">
      <div className="journey-heading mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-brand-600">Handpicked for you</p>
          <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">Featured journeys</h2>
        </div>
        <a href="#deals" className="hidden items-center gap-2 text-sm font-semibold text-brand-700 sm:flex">
          Explore all <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      <div className="journey-grid grid gap-5 md:grid-cols-3">
        {journeys.map((journey) => (
          <article key={journey.title} className="journey-card group overflow-hidden rounded-[24px] border border-slate-100 bg-white shadow-xl shadow-brand-900/10">
            <div className="relative h-64 overflow-hidden">
              <img src={journey.img} alt={journey.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/70 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-brand-700 backdrop-blur">{journey.tag}</span>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <span className="flex items-center gap-1 text-xs"><MapPin className="h-3.5 w-3.5" />{journey.location}</span>
                <span className="flex items-center gap-1 rounded-full bg-black/25 px-2 py-1 text-xs font-semibold backdrop-blur"><Star className="h-3 w-3 fill-sun text-sun" />{journey.rating}</span>
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-slate-900">{journey.title}</h3>
              <div className="mt-3 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs text-slate-500"><Clock3 className="h-4 w-4 text-brand-500" />{journey.days}</span>
                <p className="text-xs text-slate-500">from <strong className="ml-1 text-lg text-brand-700">{journey.price}</strong></p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
