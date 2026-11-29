import { useEffect, useRef, useState } from "react";
import { Check, Mail } from "lucide-react";
import { gsap } from "../lib/gsap";

export default function Newsletter() {
  const root = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".nl", { y: 50, scale: 0.96, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 92%" } });
      gsap.to(".nl-mail", { rotate: 8, y: -4, repeat: -1, yoyo: true, duration: 1.1, ease: "sine.inOut" });
      gsap.to(".nl-glow", { xPercent: 300, duration: 5, repeat: -1, ease: "none" });
    }, root);
    return () => ctx.revert();
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      gsap.fromTo(".nl-input", { x: -8 }, { x: 0, duration: 0.6, ease: "elastic.out(1,0.2)" });
      return;
    }
    setDone(true);
    setEmail("");
    gsap.from(".nl-ok", { scale: 0.5, opacity: 0, duration: 0.6, ease: "back.out(2)" });
  };

  return (
    <section ref={root} className="max-w-6xl mx-auto px-4 pt-6">
      <div className="nl relative overflow-hidden grad-brand rounded-2xl px-5 sm:px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <span className="nl-glow absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12" />
        <div className="relative flex items-center gap-4 text-white">
          <Mail className="nl-mail w-10 h-10 shrink-0" strokeWidth={1.4} />
          <div>
            <h3 className="font-semibold">Subscribe to our newsletter</h3>
            <p className="text-xs text-white/85">Get the latest deals, travel tips & exclusive offers.</p>
          </div>
        </div>
        {done ? (
          <div className="nl-ok relative flex items-center gap-2 text-white bg-white/15 rounded-xl px-5 py-3 text-sm">
            <Check className="w-5 h-5 text-emerald-300" /> Thanks! You're subscribed.
          </div>
        ) : (
          <form onSubmit={submit} className="relative flex w-full md:max-w-md rounded-lg overflow-hidden shadow-lg">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="nl-input flex-1 min-w-0 px-4 py-3 text-xs outline-none bg-white text-slate-700"
            />
            <button className="px-6 bg-brand-900 text-white text-xs font-semibold hover:bg-sun hover:text-brand-900 transition-colors">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}
