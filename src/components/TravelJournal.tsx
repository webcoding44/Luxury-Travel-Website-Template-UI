import { useEffect, useRef } from "react";
import { ArrowRight, Clock3 } from "lucide-react";
import { gsap } from "../lib/gsap";
import { IMG } from "../data";

const stories = [
  { title: "The perfect week in Istanbul", category: "City guide", read: "6 min read", img: IMG.istanbul },
  { title: "A first-timer's Egypt itinerary", category: "Travel tips", read: "8 min read", img: IMG.egypt },
  { title: "Secrets of the French capital", category: "Culture", read: "5 min read", img: IMG.eiffel },
];

export default function TravelJournal() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".journal-heading", {
        y: 35,
        duration: 0.9,
        scrollTrigger: { trigger: root.current, start: "top 82%" },
      });
      gsap.from(".journal-card", {
        y: 60,
        clipPath: "inset(15% 0 15% 0)",
        stagger: 0.14,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".journal-grid", start: "top 88%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="mx-auto max-w-6xl px-4 pt-16">
      <div className="journal-heading mb-8 flex items-end justify-between">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-brand-600">From the journal</p>
          <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">Ideas for your next journey</h2>
        </div>
        <a href="#top" className="hidden items-center gap-2 text-sm font-semibold text-brand-700 sm:flex">View journal <ArrowRight className="h-4 w-4" /></a>
      </div>

      <div className="journal-grid grid gap-5 md:grid-cols-3">
        {stories.map((story) => (
          <article key={story.title} className="journal-card group cursor-pointer overflow-hidden rounded-[24px] border border-slate-100 bg-white shadow-lg shadow-brand-900/5">
            <div className="h-52 overflow-hidden">
              <img src={story.img} alt={story.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between text-[11px] font-semibold text-brand-600">
                <span>{story.category}</span>
                <span className="flex items-center gap-1 text-slate-400"><Clock3 className="h-3.5 w-3.5" />{story.read}</span>
              </div>
              <h3 className="mt-3 text-base font-bold leading-snug text-slate-900 group-hover:text-brand-700">{story.title}</h3>
              <button type="button" className="mt-4 flex items-center gap-2 text-xs font-bold text-brand-700">
                Read story <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
