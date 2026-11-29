import { useEffect, useState } from "react";
import { gsap, ScrollTrigger } from "./lib/gsap";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import Deals from "./components/Deals";
import Destinations from "./components/Destinations";
import Stats from "./components/Stats";
import WhyUs from "./components/WhyUs";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
import FeaturedJourneys from "./components/FeaturedJourneys";
import Testimonials from "./components/Testimonials";
import FinalCta from "./components/FinalCta";
import TravelStyles from "./components/TravelStyles";
import TravelJournal from "./components/TravelJournal";
import TrustStrip from "./components/TrustStrip";
import Faq from "./components/Faq";

export default function App() {
  const [query, setQuery] = useState("");

  // smooth anchor scrolling with GSAP
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      e.preventDefault();
      const id = a.getAttribute("href")!;
      gsap.to(window, { scrollTo: id === "#top" ? 0 : { y: id, offsetY: 70 }, duration: 1.2, ease: "power3.inOut" });
    };
    document.addEventListener("click", onClick);
    const refresh = () => ScrollTrigger.refresh();
    const t = setTimeout(refresh, 300);
    const t2 = setTimeout(refresh, 1500);
    window.addEventListener("load", refresh);
    window.addEventListener("resize", refresh);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimeout(t);
      clearTimeout(t2);
      window.removeEventListener("load", refresh);
      window.removeEventListener("resize", refresh);
    };
  }, []);

  const search = () => gsap.to(window, { scrollTo: { y: "#deals", offsetY: 70 }, duration: 1.1, ease: "power3.inOut" });

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <div className="relative z-20 -mt-10 rounded-t-[32px] bg-white pb-6">
        <SearchBar query={query} onChange={setQuery} onSearch={search} />
        <Experience />
        <TravelStyles />
        <Deals query={query} />
        <Destinations />
        <FeaturedJourneys />
        <Stats />
        <WhyUs />
        <Testimonials />
        <TravelJournal />
        <TrustStrip />
        <Faq />
        <FinalCta />
        <Newsletter />
        <Footer />
      </div>
    </div>
  );
}
