import { useEffect, useRef } from "react";
import { ArrowRight, Plane } from "lucide-react";
import { gsap } from "../lib/gsap";
import { IMG } from "../data";
import { Magnetic, SplitChars } from "./Fx";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-bg", { scale: 1.3, duration: 2.4, ease: "power2.out" }, 0)
        .from(".hero-char", { yPercent: 120, rotateX: -80, opacity: 0, stagger: 0.03, duration: 1 }, 0.3)
        .from(".hero-sun", { y: 40, opacity: 0, scale: 0.9, duration: 1 }, 1)
        .from(".hero-p", { y: 30, opacity: 0, duration: 0.9 }, 1.2)
        .from(".hero-btn", { y: 30, opacity: 0, scale: 0.8, duration: 0.9, ease: "back.out(2)" }, 1.4)
        .from(
          ".hero-card",
          { y: 220, opacity: 0, scale: 0.6, rotate: (i) => (i - 1) * 14, stagger: 0.18, duration: 1.4, ease: "elastic.out(1,0.7)" },
          0.8
        );

      // floating cards
      gsap.utils.toArray<HTMLElement>(".hero-float").forEach((el, i) => {
        gsap.to(el, {
          y: i === 1 ? -16 : 14,
          duration: 2.4 + i * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 2 + i * 0.3,
        });
      });

      // flying plane
      gsap.fromTo(
        ".plane",
        { x: "-15vw", y: 120, rotate: 8 },
        { x: "115vw", y: 20, rotate: -6, duration: 14, repeat: -1, ease: "none", delay: 2 }
      );

      // twinkling sparkles
      gsap.to(".spark", {
        opacity: 0.1,
        scale: 0.4,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.2, from: "random" },
        ease: "sine.inOut",
      });

      // mouse parallax
      const qx = gsap.utils.toArray<HTMLElement>(".par").map((el) => ({
        x: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3" }),
        y: gsap.quickTo(el, "y", { duration: 0.8, ease: "power3" }),
        d: Number(el.dataset.depth || 20),
      }));
      const bgx = gsap.quickTo(".hero-bg", "x", { duration: 1.2, ease: "power3" });
      const bgy = gsap.quickTo(".hero-bg", "y", { duration: 1.2, ease: "power3" });
      const onMove = (e: MouseEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        qx.forEach((q) => {
          q.x(-nx * q.d);
          q.y(-ny * q.d);
        });
        bgx(nx * -20);
        bgy(ny * -12);
      };
      window.addEventListener("mousemove", onMove);

      // scroll parallax
      gsap.to(".hero-bg-wrap", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-content", {
        yPercent: -12,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "30% top", end: "bottom top", scrub: true },
      });

      return () => window.removeEventListener("mousemove", onMove);
    }, root);
    return () => ctx.revert();
  }, []);

  const sparks = Array.from({ length: 22 }, (_, i) => ({
    l: (i * 47) % 100,
    t: (i * 29) % 55,
    s: 2 + (i % 3),
  }));

  return (
    <section ref={root} id="top" className="relative min-h-[610px] overflow-hidden pb-24 pt-28 sm:min-h-[620px] lg:min-h-[650px] lg:pt-32">
      <div className="hero-bg-wrap absolute inset-0 -z-0">
        <div
          className="hero-bg absolute -inset-6 bg-cover bg-center"
          style={{ backgroundImage: `url(${IMG.heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4b183e]/70 via-[#8d4e7e]/25 to-[#e3a06d]/5" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#3d184f]/70 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#2f123e]/50 to-transparent" />
      </div>

      {sparks.map((s, i) => (
        <span
          key={i}
          className="spark absolute rounded-full bg-white/90 shadow-[0_0_8px_2px_rgba(255,255,255,0.7)]"
          style={{ left: `${s.l}%`, top: `${s.t}%`, width: s.s, height: s.s }}
        />
      ))}

      <div className="plane absolute top-24 left-0 text-white/80 pointer-events-none z-10 hidden sm:block">
        <Plane className="w-9 h-9 rotate-45 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
        <span className="absolute right-full top-1/2 w-40 h-px bg-gradient-to-l from-white/70 to-transparent -translate-y-1/2 -rotate-45 origin-right" />
      </div>

      <div className="hero-content relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="par" data-depth="14">
          <h1 className="text-[42px] font-black leading-[1.02] tracking-[-0.02em] text-white [perspective:600px] sm:text-5xl lg:text-[58px]">
            <span className="block">
              <SplitChars text="EXPLORE" className="hero-char" />
            </span>
            <span className="block">
              <SplitChars text="BEAUTIFUL WORLD" className="hero-char" />
            </span>
            <span className="hero-sun inline-block italic font-semibold grad-text-sun text-4xl sm:text-5xl lg:text-[56px] mt-1">
              WITH US
            </span>
          </h1>
          <p className="hero-p mt-5 max-w-sm text-sm leading-relaxed text-white/95 sm:text-[15px]">
            Let us take you on the best journey of your life. Explore breathtaking places with our exclusive travel
            packages.
          </p>
          <div className="hero-btn mt-7">
            <Magnetic>
              <a
                href="#deals"
                className="shimmer relative overflow-hidden inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full grad-brand text-white text-sm font-semibold ring-1 ring-white/40 shadow-xl shadow-brand-900/50"
              >
                Discover Now
                <span className="grid place-items-center w-9 h-9 rounded-full bg-white text-brand-700">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="relative mt-2 flex h-[330px] items-end justify-center gap-3 pb-2 sm:h-[370px] lg:mt-8 lg:h-[390px] lg:justify-end lg:gap-4">
          {[
            { img: IMG.bigBen, cls: "h-[78%] w-[31%] max-w-[190px]", d: 30 },
            { img: IMG.taj, cls: "h-[92%] w-[31%] max-w-[210px]", d: 50 },
            { img: IMG.istanbul, cls: "h-[78%] w-[31%] max-w-[190px]", d: 30 },
          ].map((c, i) => (
            <div key={i} className={`hero-card par ${c.cls}`} data-depth={c.d}>
              <div className="hero-float h-full w-full overflow-hidden rounded-[18px] border-[3px] border-white/95 shadow-2xl shadow-black/45">
                <img src={c.img} alt="destination" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
