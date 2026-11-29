import { useRef, type ReactNode, type HTMLAttributes } from "react";
import { gsap } from "../lib/gsap";

/** Splits text into per-character spans (words never break). */
export function SplitChars({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((word, wi, arr) => (
        <span key={wi} className="inline-block whitespace-nowrap overflow-hidden align-bottom pb-1">
          {word.split("").map((c, ci) => (
            <span key={ci} className={`char ${className}`}>
              {c}
            </span>
          ))}
          {wi < arr.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </>
  );
}

/** 3D tilt on hover */
export function Tilt({
  children,
  className = "",
  max = 8,
  ...rest
}: { children: ReactNode; className?: string; max?: number } & HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, {
      rotationY: x * max * 2,
      rotationX: -y * max * 2,
      transformPerspective: 900,
      duration: 0.4,
      ease: "power2.out",
    });
  };
  const leave = () => {
    gsap.to(ref.current, { rotationX: 0, rotationY: 0, duration: 0.7, ease: "elastic.out(1,0.5)" });
  };
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={className} {...rest}>
      {children}
    </div>
  );
}

/** Magnetic hover wrapper */
export function Magnetic({ children, className = "", strength = 0.3 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      x: (e.clientX - (r.left + r.width / 2)) * strength,
      y: (e.clientY - (r.top + r.height / 2)) * strength,
      duration: 0.3,
    });
  };
  const leave = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,0.4)" });
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}

export function SectionTitle({
  icon,
  title,
  sub,
}: {
  icon: ReactNode;
  title: string;
  sub: string;
}) {
  return (
    <div className="text-center mb-8 sec-title">
      <h2 className="inline-flex items-center gap-2 text-2xl sm:text-3xl font-bold tracking-wide text-brand-700">
        <span className="sec-icon inline-flex">{icon}</span>
        {title}
      </h2>
      <p className="text-sm text-slate-600 mt-1">{sub}</p>
    </div>
  );
}
