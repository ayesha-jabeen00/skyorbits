import { vehicles } from "../lib/fleet";
import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, BusFront, CarFront, Check, ChevronDown, Clock3, Headphones, MapPin, Phone, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { InquiryForm } from "./InquiryForm";

export const companyAddress = "Gayathri Nest, Flat No. 502, Telecom Nagar, Gachibowli, Hyderabad 500032";

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  const photos = ["1519641471654-76ce0107ad1b", "1503376780353-7e6692767b70", "1449965408869-eaa3f722e40d"];
  const img = photos[title.length % photos.length];
  return <section className="page-hero relative overflow-hidden border-b-4 border-brand-orange py-8 text-white sm:py-12"><div className="hero-photo absolute inset-0" style={{ backgroundImage: `url(https://images.unsplash.com/photo-${img}?auto=format&fit=crop&w=1600&q=75)` }} aria-hidden="true" /><div className="hero-shade absolute inset-0" aria-hidden="true" /><div className="site-container relative"><p className="inline-block rounded-full bg-brand-orange px-4 py-1 text-xs font-bold">{eyebrow}</p><h1 className="display-title mt-3 max-w-3xl text-3xl font-bold sm:text-5xl">{title}</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base">{description}</p></div></section>;
}

export function SectionHeading({ eyebrow, title, description, centered = false }: { eyebrow: string; title: string; description?: string; centered?: boolean }) {
  return <div className={`${centered ? "mx-auto text-center" : ""} max-w-2xl`}><p className="text-xs font-bold uppercase tracking-[0.19em] text-brand-orange">{eyebrow}</p><h2 className="display-title mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{title}</h2>{description && <p className="mt-4 leading-7 text-muted-foreground">{description}</p>}</div>;
}

export function ServiceCards({ compact = false }: { compact?: boolean }) {
  const services = [
    { title: "Employee transportation", text: "Plan employee commutes around shifts, pickup points and your team’s working patterns.", icon: UsersRound },
    { title: "Executive travel", text: "Arrange a considered travel experience for leadership, guests and important meetings.", icon: CarFront },
    { title: "Outstation journeys", text: "Plan intercity travel with the vehicle and itinerary that work for your group.", icon: ArrowUpRight },
    { title: "Events & group travel", text: "Bring colleagues and guests together with coordinated group transportation.", icon: BusFront },
    { title: "Shift-based routing", text: "Discuss recurring routes and shift requirements with a dedicated point of contact.", icon: Clock3 },
  ];
  return <div className={`grid gap-4 sm:grid-cols-2 ${compact ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>{services.slice(0, compact ? 3 : undefined).map(({ title, text, icon: Icon }, index) => <motion.article key={title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.04 }} className="group rounded-3xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-7"><span className="grid size-12 place-items-center rounded-2xl bg-primary/8 text-primary"><Icon size={22} strokeWidth={1.8} /></span><h3 className="display-title mt-5 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>{!compact && <Link to="/quote" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Discuss this service <ArrowRight size={15} /></Link>}</motion.article>)}</div>;
}

export function PrimaryCta({ title = "Let’s get your team moving.", description = "Tell us where you’re going and what your team needs. We’ll take it from there." }: { title?: string; description?: string }) {
  return <section className="site-container py-8 sm:py-10"><div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-14 lg:px-14"><div className="absolute -right-10 -top-20 size-72 rounded-full border border-primary-foreground/10" aria-hidden="true" /><div className="absolute -right-2 -top-12 size-56 rounded-full border border-brand-orange/45" aria-hidden="true" /><div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">Your next journey starts here</p><h2 className="display-title mt-3 text-3xl font-bold leading-tight sm:text-4xl">{title}</h2><p className="mt-3 max-w-xl leading-7 text-primary-foreground/75">{description}</p></div><Link to="/quote" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-sm font-bold text-primary-foreground transition hover:brightness-105">Get a quote <ArrowRight size={17} /></Link></div></div></section>;
}

export function FleetCards({ compact = false, filter = "All vehicles", onFilterChange }: { compact?: boolean; filter?: string; onFilterChange?: (filter: string) => void }) {
  const filters = ["All vehicles", "Cars", "Group travel"];
  const shown = (compact ? vehicles.slice(0, 3) : vehicles).filter((vehicle) => filter === "All vehicles" || vehicle.category === filter);
  return <div>
    {!compact && <div role="group" aria-label="Filter vehicle categories" className="mb-7 flex flex-wrap gap-2">{filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => onFilterChange?.(item)} className={`rounded-full border px-4 py-2 text-sm font-medium transition ${filter === item ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-accent"}`}>{item}</button>)}</div>}
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{shown.map((vehicle) => <Link key={vehicle.name} to={`/fleet/${vehicle.slug}` as string} className="block cursor-pointer overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><div className="relative aspect-[16/10] overflow-hidden bg-secondary"><img src={vehicle.img} alt={`${vehicle.name} transportation option`} width="900" height="563" loading="lazy" className="size-full object-cover transition duration-500 hover:scale-[1.03]" /></div><div className="p-5 sm:p-6"><span className="text-xs font-bold uppercase tracking-[0.15em] text-brand-orange">{vehicle.category}</span><h3 className="display-title mt-2 text-xl font-bold">{vehicle.name}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">Best for: {vehicle.best}</p><div className="mt-4 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground"><UsersRound size={15} className="shrink-0 text-primary" />{vehicle.seats} seats<span className="ml-auto">{vehicle.luggage}</span></div><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">View details <ArrowRight size={15} /></span></div></Link>)}</div>
  </div>;
}

export function MapEmbed() {
  return (
    <div className="h-72 overflow-hidden rounded-3xl border border-border bg-secondary sm:h-96">
      <iframe
        title="Map to Sky Orbits LLP in Gachibowli, Hyderabad"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d721.6761836707243!2d78.36880163780123!3d17.432999841445433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93007655f10f%3A0x1d2119339083abac!2sGayathri's%20The%20Nest.Extn!5e0!3m2!1sen!2sin!4v1798383109051!5m2!1sen!2sin"
        className="h-full w-full border-0"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}

export function ContactDetails() {
  return <div className="space-y-5"><a href="tel:+919989020777" className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition hover:bg-accent/50"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/8 text-primary"><Phone size={19} /></span><span><span className="block text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">Call us</span><span className="mt-1 block font-semibold">+91 99890 20777</span></span></a><div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/8 text-primary"><MapPin size={19} /></span><span><span className="block text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">Office</span><span className="mt-1 block text-sm leading-6">Sky Orbits LLP<br />{companyAddress}</span></span></div><a href="https://wa.me/919989020777" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline">Chat with us on WhatsApp <ArrowUpRight size={15} /></a></div>;
}

export function InquiryPanel({ type = "quote", compact = false }: { type?: "quote" | "contact" | "callback"; compact?: boolean }) {
  return <div className="rounded-[1.8rem] border border-border bg-card p-5 shadow-sm sm:p-8"><InquiryForm type={type} compact={compact} /></div>;
}

export const blogPosts = [
  { slug: "planning-employee-transport-in-hyderabad", title: "A practical guide to planning employee transport in Hyderabad", category: "Corporate travel", date: "Planning guide", image: "photo-1497366754035-f200968a6e72", excerpt: "Questions to align before you set up regular staff transportation: shifts, pickup areas, routing and communications.", body: ["Start with the journeys your people actually make. Map shift start and finish times, pickup clusters, handover points and the teams who need a consistent ride.", "Agree how changes will be shared. A clear contact path for route updates, new joiners and schedule changes makes day-to-day coordination easier.", "Review vehicle mix, passenger needs and safety expectations with your transport partner before confirming routes. A well-scoped plan is easier to adjust as your organisation changes."] },
  { slug: "choosing-a-vehicle-for-your-team", title: "Choosing the right vehicle for your team’s journey", category: "Fleet planning", date: "Fleet guide", image: "photo-1486406146926-c627a92ad1ab", excerpt: "Consider passenger numbers, luggage, route length and accessibility when matching people with a ride.", body: ["Start with the number of people travelling together and the amount of luggage. A vehicle with room to spare can make a longer trip more comfortable.", "For frequent shift commutes, look at pickup access, travel times and how many stops your team needs. For occasional events, a group vehicle may simplify coordination.", "Ask for exact seating, climate-control and luggage details before booking, since specifications vary by vehicle. Share any accessibility requirements early."] },
  { slug: "building-a-safer-employee-commute", title: "Building a more considered employee commute", category: "Safety & care", date: "Workplace guide", image: "photo-1521737711867-e3b97375f902", excerpt: "How to set clear expectations around contacts, route visibility, and employee feedback.", body: ["Employee transport works best when the organisation, provider and riders know how updates and escalations are handled.", "Discuss driver verification, vehicle checks, GPS visibility, emergency contacts and any gender-specific safety protocols when planning a service.", "Invite employees to share feedback and review the arrangement with your provider over time. The right process depends on each organisation’s schedule and requirements."] },
];

export function FaqList() {
  const questions = [
    ["Which areas do you serve?", "Sky Orbits LLP is based in Gachibowli, Hyderabad. Share your pickup and drop-off locations and the team can confirm availability for your route."],
    ["Can I request recurring employee transportation?", "Yes—send your shift timings, pickup areas and expected passenger numbers to discuss a recurring arrangement."],
    ["What vehicles are available?", "Sedans, SUVs, Innova vehicles, Tempo Travellers and buses are listed as vehicle options. Please confirm current availability, seating and luggage fit when requesting a quote."],
    ["How do I request a quote?", "Use the quote form with your route, preferred date and passenger details. It will save your enquiry and open WhatsApp with a message ready for you to review and send."],
    ["Do you offer outstation trips?", "Yes, you can enquire about outstation journeys for your team. Share your itinerary so availability and pricing can be confirmed."],
    ["How can I reach Sky Orbits LLP?", "Call or WhatsApp 99890 20777, or visit the registered and corporate office in Gachibowli, Hyderabad."],
  ];
  return <div className="divide-y divide-border rounded-3xl border border-border bg-card px-5 sm:px-8">{questions.map(([question, answer]) => <details key={question} className="faq-item group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold marker:content-none focus-visible:outline-2 focus-visible:outline-primary"><span>{question}</span><ChevronDown size={18} className="shrink-0 text-primary transition group-open:rotate-180" /></summary><p className="max-w-3xl pt-4 text-sm leading-7 text-muted-foreground">{answer}</p></details>)}</div>;
}

export function EditablePlaceholder({ title, children }: { title: string; children: ReactNode }) {
  return <div className="rounded-3xl border border-dashed border-brand-blue/35 bg-secondary/45 p-7 sm:p-9"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue"><Sparkles size={15} />{title}</p><p className="mt-3 text-sm leading-7 text-muted-foreground">{children}</p></div>;
}

export function TrustPoints() {
  const points = ["Clear trip coordination", "Vehicle details confirmed before booking", "A direct line to our team"];
  return <div className="grid gap-3 sm:grid-cols-3">{points.map((point) => <div key={point} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-sm font-medium"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-orange/10 text-brand-orange"><Check size={16} /></span>{point}</div>)}</div>;
}