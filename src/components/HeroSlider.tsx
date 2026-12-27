import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
const slides = [["1492144534655-ae79c964c9d7", "The world moves with us", "Employee transport and business travel in Hyderabad."], ["1544620347-c4fd4a3d5957", "Bring the whole team together", "Group travel for events, offsites and shifts."]];
export function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const t = window.setTimeout(() => setI((i + 1) % slides.length), 5000); return () => window.clearTimeout(t); }, [i]);
  const [img, title, text] = slides[i]!;
  return <section className="relative flex min-h-[26rem] items-center overflow-hidden text-white sm:min-h-[32rem]">
    <div key={img} className="hero-photo absolute inset-0" style={{ backgroundImage: `url(https://images.unsplash.com/photo-${img}?auto=format&fit=crop&w=1600&q=80)` }} />
    <div className="hero-shade absolute inset-0" />
    <div key={title} className="slide-in site-container relative"><h1 className="display-title max-w-3xl text-4xl font-bold sm:text-6xl">{title}</h1><p className="mt-4 max-w-xl text-lg">{text}</p><div className="mt-6 flex flex-wrap gap-3"><Link to="/quote" className="rounded-full bg-brand-orange px-6 py-3 font-bold">Get a quote</Link><Link to="/fleet" className="rounded-full border border-white px-6 py-3 font-bold">View fleet</Link></div></div>
    <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">{slides.map((s, n) => <button key={s[0]} aria-label={`Show slide ${n + 1}`} onClick={() => setI(n)} className={`h-2 rounded-full ${n === i ? "w-8 bg-brand-orange" : "w-2 bg-white/70"}`} />)}</div>
  </section>;
}
