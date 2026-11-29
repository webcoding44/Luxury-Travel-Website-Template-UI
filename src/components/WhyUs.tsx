import { useEffect, useRef } from "react";
import { BadgeCheck, Globe, Headphones, ShieldCheck, Ticket } from "lucide-react";
import { gsap } from "../lib/gsap";
import { IMG } from "../data";
import { Tilt } from "./Fx";

const items = [
  { icon: ShieldCheck, title: "Best Price Guarantee", text: "Get the best prices with no hidden fees." },
  { icon: Headphones, title: "24/7 Customer Support", text: "We're here to help you anytime." },
  { icon: Ticket, title: "Easy & Fast Booking", text: "Book your dream trip in just a few clicks." },
  { icon: BadgeCheck, title: "Trusted by Thousands", text: "Join thousands of happy travelers worldwide." },
];

export default function WhyUs() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".why-wrap", { y: 60, duration: 1, scrollTrigger: { trigger: root.current, start: "top 85%" } });
      gsap.from(".why-card", {
        y: 60,
        rotateX: -40,
        transformPerspective: 800,
        stagger: 0.14,
        duration: 0.9,
        ease: "back.out(1.5)",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.to(".why-bg", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.to(".why-icon", { y: -4, repeat: -1, yoyo: true, duration: 1.2, stagger: 0.25, ease: "sine.inOut" });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="why" className="max-w-6xl mx-auto px-4 pt-16 scroll-mt-20">
      <div className="why-wrap relative rounded-2xl overflow-hidden px-4 sm:px-8 py-8">
        <div className="why-bg absolute -inset-x-0 -top-[15%] h-[130%] bg-cover bg-center" style={{ backgroundImage: `url(${IMG.balloons})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-900/50 to-brand-800/60" />
        <h2 className="relative text-center text-white text-2xl sm:text-3xl font-bold tracking-wide flex items-center justify-center gap-2 mb-6">
          <Globe className="w-6 h-6 text-sun" /> WHY TRAVEL WITH US?
        </h2>
        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((it) => (
            <Tilt key={it.title} max={10} className="why-card flex items-center gap-3 rounded-xl bg-white/75 backdrop-blur-md p-4 shadow-lg hover:bg-white transition-colors">
              <it.icon className="why-icon w-9 h-9 shrink-0 text-brand-600" strokeWidth={1.6} />
              <div>
                <h3 className="text-[13px] font-semibold text-slate-900 leading-tight">{it.title}</h3>
                <p className="text-[11px] text-slate-600 mt-1 leading-snug">{it.text}</p>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
