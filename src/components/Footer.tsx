import { useEffect, useRef } from "react";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { gsap } from "../lib/gsap";
import { Logo } from "./Navbar";

const socials = [
  { l: "f", c: "bg-blue-600" },
  { l: "ig", c: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600" },
  { l: "t", c: "bg-sky-500" },
  { l: "▶", c: "bg-red-600" },
  { l: "p", c: "bg-rose-600" },
];

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ft-col", { y: 40, stagger: 0.12, duration: 0.8, scrollTrigger: { trigger: root.current, start: "top 92%" } });
    }, root);
    return () => ctx.revert();
  }, []);

  const h = "font-semibold text-sm text-slate-900 mb-3";
  const a = "block text-xs text-slate-600 py-1 hover:text-brand-600 hover:translate-x-1 transition";

  return (
    <footer ref={root} className="max-w-6xl mx-auto px-4 pt-10 pb-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] gap-8">
        <div className="ft-col">
          <Logo dark />
          <p className="text-xs text-slate-600 mt-4 max-w-[220px] leading-relaxed">
            Escape the ordinary with unforgettable travel experiences crafted just for you.
          </p>
          <div className="flex gap-2 mt-4">
            {socials.map((s) => (
              <a key={s.l} href="#top" className={`${s.c} w-7 h-7 rounded-full grid place-items-center text-white text-[10px] font-bold hover:-translate-y-1 hover:scale-110 transition`}>
                {s.l}
              </a>
            ))}
          </div>
        </div>
        <div className="ft-col">
          <h4 className={h}>Quick Links</h4>
          {["Packages Tour", "Last Minute", "Family Holiday", "About Us", "Contact Us"].map((x) => (
            <a key={x} href="#deals" className={a}>{x}</a>
          ))}
        </div>
        <div className="ft-col">
          <h4 className={h}>Top Destinations</h4>
          {["India", "Italy", "Turkey", "Thailand", "Canada", "France"].map((x) => (
            <a key={x} href="#destinations" className={a}>{x}</a>
          ))}
        </div>
        <div className="ft-col">
          <h4 className={h}>Contact Us</h4>
          <p className="flex items-center gap-2 text-xs text-slate-600 py-1"><Phone className="w-3.5 h-3.5 text-brand-600" /> +1 800 123 4567</p>
          <p className="flex items-center gap-2 text-xs text-slate-600 py-1"><Mail className="w-3.5 h-3.5 text-brand-600" /> info@ticketplan.com</p>
          <p className="flex items-start gap-2 text-xs text-slate-600 py-1"><MapPin className="w-3.5 h-3.5 text-brand-600 mt-0.5" /> 123 Travel Street, New York, USA 10001</p>
        </div>
      </div>
      <div className="mt-8 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
        <span />
        <span>© 2024 TicketPlan. All Rights Reserved.</span>
        <span className="flex gap-4">
          <a href="#top" className="hover:text-brand-600">Privacy Policy</a>
          <a href="#top" className="hover:text-brand-600">Terms & Conditions</a>
        </span>
      </div>
      <a href="#top" aria-label="back to top" className="fixed bottom-5 right-5 z-40 w-10 h-10 rounded-full grad-brand text-white grid place-items-center shadow-xl hover:-translate-y-1 transition">
        <ArrowUp className="w-4 h-4" />
      </a>
    </footer>
  );
}
