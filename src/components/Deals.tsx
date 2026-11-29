import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Flame, Heart } from "lucide-react";
import { gsap } from "../lib/gsap";
import { deals } from "../data";
import { SectionTitle, Tilt } from "./Fx";

export default function Deals({ query }: { query: string }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [liked, setLiked] = useState<number[]>([]);

  const q = query.trim().toLowerCase();
  const list = deals.filter((d) => !q || d.title.toLowerCase().includes(q) || d.country.toLowerCase().includes(q));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".deal",
        { y: 70, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.12,
          duration: 0.9,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: track.current, start: "top 88%", once: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, [list.length]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".deals-title", {
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".deals-title", start: "top 90%" },
      });
      gsap.to(".flame", { scale: 1.25, rotate: 8, repeat: -1, yoyo: true, duration: 0.6, ease: "sine.inOut" });
    }, root);
    return () => ctx.revert();
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    let target = el.scrollLeft + dir * (el.clientWidth * 0.8);
    if (dir === 1 && el.scrollLeft >= max - 4) target = 0;
    if (dir === -1 && el.scrollLeft <= 4) target = max;
    gsap.to(el, { scrollTo: { x: target }, duration: 0.9, ease: "power3.inOut" });
  };

  const heart = (id: number, el: HTMLElement) => {
    setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
    gsap.fromTo(el, { scale: 0.4 }, { scale: 1, duration: 0.7, ease: "elastic.out(1,0.4)" });
  };

  return (
    <section ref={root} id="deals" className="max-w-6xl mx-auto px-4 pt-14 scroll-mt-20">
      <div className="relative deals-title">
        <SectionTitle
          icon={<Flame className="flame w-7 h-7 text-orange-500 fill-orange-400" />}
          title="HOT DEALS"
          sub="Fine up your savings with our hot deals"
        />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden sm:flex gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              onClick={() => scrollBy(d as 1 | -1)}
              className="grid place-items-center w-8 h-8 rounded-full border border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white hover:scale-110 transition"
              aria-label={d === 1 ? "next" : "previous"}
            >
              {d === 1 ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 && (
        <p className="text-center text-slate-500 py-10">No deals found for “{query}”. Try Italy, Egypt, India…</p>
      )}

      <div ref={track} className="hide-scroll flex gap-5 overflow-x-auto py-4 -my-4 px-1 -mx-1">
        {list.map((d) => (
          <Tilt
            key={d.id}
            max={7}
            className="deal group relative shrink-0 basis-[78%] sm:basis-[calc(50%-10px)] lg:basis-[calc(25%-15px)] h-[320px] rounded-2xl overflow-hidden shadow-xl shadow-brand-900/20"
          >
            <img src={d.img} alt={d.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms]" />
            <div className="absolute inset-0 card-overlay" />
            <span className="absolute top-3 left-3 bg-rose-600 text-white text-[11px] font-semibold px-2 py-0.5 rounded">-{d.off}%</span>
            <button
              onClick={(e) => heart(d.id, e.currentTarget)}
              className="absolute top-3 right-3 w-8 h-8 grid place-items-center rounded-full bg-white/90 hover:bg-white transition"
              aria-label="favorite"
            >
              <Heart className={`w-4 h-4 transition ${liked.includes(d.id) ? "fill-rose-500 text-rose-500" : "text-brand-700"}`} />
            </button>
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              <h3 className="font-semibold text-[15px]">{d.title}</h3>
              <p className="text-[11px] text-white/85 mt-1">{d.days}</p>
              <p className="text-[11px] text-white/85">{d.perk}</p>
              <p className="mt-2 text-xs">
                From <span className="font-bold text-base">${d.price}</span>{" "}
                <span className="line-through text-white/60 text-[11px]">${d.old}</span>
              </p>
              <button className="shimmer relative overflow-hidden mt-3 w-full py-2 rounded-lg bg-white text-brand-700 text-xs font-semibold hover:bg-sun hover:text-brand-900 transition-colors">
                Discover Now
              </button>
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  );
}
