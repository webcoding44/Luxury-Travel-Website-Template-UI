import { useEffect, useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { gsap } from "../lib/gsap";
import { IMG } from "../data";

export default function FinalCta() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".final-copy", {
        y: 40,
        duration: 1,
        scrollTrigger: { trigger: root.current, start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="mx-auto max-w-6xl px-4 pt-16">
      <div className="relative overflow-hidden rounded-[30px] px-6 py-12 text-center sm:px-12">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${IMG.balloons})` }} />
        <div className="absolute inset-0 bg-brand-900/75" />
        <div className="final-copy relative mx-auto max-w-2xl text-white">
          <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur">
            <Sparkles className="h-5 w-5 text-sun" />
          </span>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-sun">Make it real</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Your next unforgettable story starts now</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80">Discover curated trips, trusted stays and flexible support for every kind of traveler.</p>
          <a href="#top" className="shimmer relative mt-7 inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-700 shadow-xl transition hover:-translate-y-1">
            Start exploring <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
