import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Sample content: replace with approved client quotes and photos.
const items = [
  ["1497366754035-f200968a6e72", "Employee transport", "Our team’s daily commute was well coordinated."],
  ["1521737711867-e3b97375f902", "Shift routing", "Pickup plans were clear for every shift."],
  ["1503376780353-7e6692767b70", "Executive travel", "One contact made our guest travel simple."],
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const go = (step: number) => setI((n) => (n + step + items.length) % items.length);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => go(1), 5000);
    return () => window.clearTimeout(t);
  }, [i]);
  const [img, service, quote] = items[i]!;
  const arrow = "grid size-11 place-items-center rounded-full bg-brand-orange text-white";
  return <section className="bg-brand-orange/10 py-8"><div className="site-container">
    <h2 className="display-title text-3xl font-bold">What clients say</h2>
    <figure key={img} className="slide-in mt-5 grid overflow-hidden rounded-3xl bg-card shadow-lg md:grid-cols-2">
      <img src={`https://images.unsplash.com/photo-${img}?auto=format&fit=crop&w=1000&q=80`} alt="" className="h-56 w-full object-cover md:h-80" />
      <div className="flex flex-col justify-center p-6 sm:p-10"><blockquote className="text-xl font-semibold sm:text-2xl">“{quote}”</blockquote><figcaption className="mt-4 text-sm font-bold text-primary">{service} (sample testimonial)</figcaption></div>
    </figure>
    <div className="mt-4 flex justify-center gap-3"><button type="button" aria-label="Previous testimonial" onClick={() => go(-1)} className={arrow}><ChevronLeft /></button><button type="button" aria-label="Next testimonial" onClick={() => go(1)} className={arrow}><ChevronRight /></button></div>
  </div></section>;
}
