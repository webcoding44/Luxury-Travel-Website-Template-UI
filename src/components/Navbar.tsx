import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, Plane, User, X } from "lucide-react";
import { gsap } from "../lib/gsap";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5 group">
      <span className="grid place-items-center w-10 h-10 rounded-xl grad-brand shadow-lg shadow-brand-900/40 ring-1 ring-white/30 group-hover:rotate-12 transition-transform">
        <Plane className="w-5 h-5 text-white -rotate-45" />
      </span>
      <span className="leading-tight">
        <span className={`block text-xl font-bold ${dark ? "text-brand-700" : "text-white"}`}>TicketPlan</span>
        <span className={`block text-[10px] ${dark ? "text-slate-500" : "text-white/80"}`}>Your Journey, Our Passion</span>
      </span>
    </a>
  );
}

const links = [
  { label: "Home", href: "#top", drop: false },
  { label: "Packages Tour", href: "#deals", drop: true },
  { label: "Last Minute", href: "#deals", drop: true },
  { label: "Family Holiday", href: "#destinations", drop: true },
  { label: "Pages", href: "#why", drop: true },
];

export default function Navbar() {
  const ref = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, { y: -100, opacity: 0, duration: 1, ease: "power4.out", delay: 0.1 });
      gsap.from(".nav-item", { y: -20, opacity: 0, stagger: 0.08, duration: 0.7, delay: 0.5, ease: "power3.out" });
    }, ref);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => {
      ctx.revert();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    gsap.to("#mobile-menu", { height: open ? "auto" : 0, opacity: open ? 1 : 0, duration: 0.4, ease: "power2.out" });
  }, [open]);

  return (
    <header
      ref={ref}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/95 py-2 shadow-xl shadow-brand-900/10 backdrop-blur-lg" : "bg-white/88 py-3 shadow-sm shadow-black/5 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="nav-item">
          <Logo dark />
        </div>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setActive(i)}
              className={`nav-item relative flex items-center gap-1 py-2 text-[13px] font-medium transition-colors ${
                active === i ? "text-brand-700" : "text-slate-600 hover:text-brand-700"
              } group`}
            >
              {l.label}
              {l.drop && <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform" />}
              <span
                className={`absolute -bottom-0.5 left-0 h-0.5 bg-sun rounded-full transition-all duration-300 ${
                  active === i ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+18001234567"
            className="nav-item hidden items-center gap-2 rounded-xl border border-brand-100 bg-white/80 px-4 py-2 text-xs font-medium text-brand-700 backdrop-blur-sm transition hover:border-brand-300 md:flex"
          >
            <Phone className="w-3.5 h-3.5" /> +1 800 123 4567
          </a>
          <button className="nav-item flex items-center gap-2 px-4 py-2.5 rounded-xl grad-brand text-white text-xs font-semibold shadow-lg shadow-brand-900/50 ring-1 ring-white/20 hover:scale-105 transition">
            <User className="w-3.5 h-3.5" /> Sign In
          </button>
          <button className="p-2 text-brand-700 lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mt-2 h-0 overflow-hidden bg-white/95 opacity-0 backdrop-blur-lg lg:hidden">
        <div className="px-6 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="py-1 text-sm text-slate-700">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
