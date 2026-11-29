import { useEffect, useRef } from "react";
import { Plane } from "lucide-react";
import { gsap } from "../lib/gsap";
import { IMG, destinations } from "../data";
import { Magnetic, SectionTitle, Tilt } from "./Fx";

export default function Destinations() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".dest-head", { y: 40, duration: 0.9, scrollTrigger: { trigger: ".dest-head", start: "top 90%" } });
      gsap.from(".dest", {
        y: 60,
        clipPath: "inset(0 0 100% 0 round 16px)",
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".dest-grid", start: "top 82%" },
      });
      gsap.to(".dest-plane", { x: 6, y: -6, repeat: -1, yoyo: true, duration: 1, ease: "sine.inOut" });

      // image parallax
      gsap.utils.toArray<HTMLElement>(".dest-img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -8 },
          { yPercent: 8, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="destinations" className="max-w-6xl mx-auto px-4 pt-16 scroll-mt-20">
      <div className="dest-head">
        <SectionTitle icon={<Plane className="dest-plane w-6 h-6 fill-brand-700" />} title="TOP DESTINATION" sub="Experience the world's top destinations like never before" />
      </div>

      <div className="dest-grid grid grid-cols-2 lg:grid-cols-4 gap-4 lg:grid-rows-2 auto-rows-[170px] lg:auto-rows-[190px]">
        <Tilt className="dest group relative col-span-2 lg:col-span-1 lg:row-span-2 rounded-2xl overflow-hidden min-h-[280px] shadow-lg">
          <img src={IMG.pakistan} alt="Pakistan" className="dest-img absolute inset-0 w-full h-[120%] -top-[10%] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-800/40 to-brand-900/95" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-center text-white">
            <h3 className="font-bold text-lg tracking-wide">PAKISTAN</h3>
            <p className="font-medium text-sm">Hiran Minar</p>
            <p className="text-[11px] text-white/85 mt-2 leading-relaxed">
              From stunning landscapes to rich cultures, explore the most captivating places around the globe. Your next adventure awaits!
            </p>
            <button className="shimmer relative overflow-hidden mt-4 w-full py-2 rounded-lg bg-brand-500/80 border border-white/30 text-sm font-medium hover:bg-sun hover:text-brand-900 transition-colors">
              Explore Now
            </button>
          </div>
        </Tilt>

        {destinations.map((d) => (
          <Tilt key={d.country} className="dest group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer">
            <img src={d.img} alt={d.place} className="dest-img absolute inset-0 w-full h-[120%] -top-[10%] object-cover group-hover:scale-110 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-brand-800/25 to-transparent group-hover:from-brand-700/90 transition-colors" />
            <div className="absolute bottom-3 left-4 text-white">
              <h3 className="font-bold text-base tracking-wide">{d.country}</h3>
              <p className="text-sm font-medium text-white/95 group-hover:translate-x-2 transition-transform">{d.place}</p>
            </div>
          </Tilt>
        ))}
      </div>

      <div className="dest-btn text-center mt-6">
        <Magnetic>
          <button className="shimmer relative overflow-hidden px-6 py-2 rounded-full grad-brand text-white text-xs font-semibold shadow-lg shadow-brand-700/40 ring-1 ring-brand-300">
            View All Destinations
          </button>
        </Magnetic>
      </div>
    </section>
  );
}
