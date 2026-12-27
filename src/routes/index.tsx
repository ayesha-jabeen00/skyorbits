import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroSlider } from "../components/HeroSlider";
import { Testimonials } from "../components/Testimonials";
import { ArrowRight, BadgeCheck, MapPinned, ShieldCheck, UsersRound } from "lucide-react";
import { FleetCards, PrimaryCta, SectionHeading, ServiceCards } from "../components/SiteContent";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Sky Orbits LLP | Corporate Travel, Thoughtfully in Motion" },
    { name: "description", content: "Employee transportation, executive cabs and group travel in Hyderabad. Plan your next corporate journey with Sky Orbits LLP." },
    { property: "og:title", content: "Sky Orbits LLP | The world moves with us" },
    { property: "og:description", content: "Thoughtful corporate mobility and employee transportation in Hyderabad." },
    { property: "og:image", content: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&h=630&q=85" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&h=630&q=85" },
  ] }),
  component: HomePage,
});

const reasons = [
  { title: "A local point of contact", body: "Talk through your Hyderabad routes and schedules with a team based in Gachibowli.", icon: MapPinned },
  { title: "Planned around people", body: "Share shift times, pickup clusters, group size and preferences before a trip is arranged.", icon: UsersRound },
  { title: "Clear trip details", body: "Confirm the vehicle, route, timing and travel requirements before your journey.", icon: BadgeCheck },
  { title: "Safety in the conversation", body: "Discuss driver verification, GPS, SOS support and women's safety protocols for your service.", icon: ShieldCheck },
];

const steps = [
  ["01", "Request", "Tell us the route, timing, passengers and preferred vehicle."],
  ["02", "Confirm", "Review availability and trip details with our team before booking."],
  ["03", "Ride", "Travel with the agreed itinerary and a clear point of contact."],
];

function HomePage() {
  return <>
    <HeroSlider />

    <section className="border-y border-border bg-card"><div className="site-container grid gap-5 py-6 sm:grid-cols-3 sm:py-7">{[["Corporate mobility", "Designed around your workplace"], ["Hyderabad based", "A local team in Gachibowli"], ["Your next step", "A conversation about your route"]].map(([title, detail]) => <div key={title} className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/8 text-primary"><BadgeCheck size={19} /></span><span><span className="block text-sm font-semibold">{title}</span><span className="mt-0.5 block text-xs text-muted-foreground">{detail}</span></span></div>)}</div></section>

    <section className="site-container py-8 sm:py-10"><div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"><SectionHeading eyebrow="Ways we move" title="A ride for the way your business works." description="From a regular staff commute to a one-time event transfer, start with the people, route and schedule." /><Link to="/services" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary">All services <ArrowRight size={16} /></Link></div><div className="mt-9"><ServiceCards compact /></div></section>

    <section className="bg-secondary/45 py-8 sm:py-10"><div className="site-container"><SectionHeading eyebrow="A little more considered" title="Good transportation starts with good planning." description="No one-size-fits-all routes. Let’s begin with what your organisation and your people actually need." /><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{reasons.map(({ title, body, icon: Icon }) => <article key={title} className="rounded-3xl border border-border bg-card p-5 shadow-sm"><span className="grid size-11 place-items-center rounded-xl bg-brand-orange/10 text-brand-orange"><Icon size={20} /></span><h3 className="display-title mt-4 text-base font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></article>)}</div></div></section>

    <section className="site-container py-8 sm:py-10"><div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between"><SectionHeading eyebrow="A fleet for the journey" title="The right fit for every group." description="Explore vehicle categories, then confirm current availability, seating and luggage requirements with our team." /><Link to="/fleet" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary">Explore fleet <ArrowRight size={16} /></Link></div><div className="mt-9"><FleetCards compact /></div></section>

    <section className="bg-primary py-16 text-primary-foreground sm:py-20"><div className="site-container"><div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">How it works</p><h2 className="display-title mt-3 text-3xl font-bold sm:text-4xl">Three simple steps. One smoother journey.</h2><p className="mt-4 leading-7 text-primary-foreground/75">Start a conversation and we’ll work through the details together.</p></div><div className="grid gap-4 sm:grid-cols-3">{steps.map(([number, title, text]) => <article key={number} className="rounded-3xl border border-primary-foreground/15 bg-primary-foreground/5 p-5"><span className="font-display text-sm font-bold text-brand-orange">{number}</span><h3 className="display-title mt-4 text-xl font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-primary-foreground/70">{text}</p></article>)}</div></div></div></section>

    <section className="site-container grid gap-10 py-8 sm:py-10 lg:grid-cols-2 lg:items-center lg:py-24"><div><SectionHeading eyebrow="One partner, many moving parts" title="Corporate transport with the bigger picture in mind." description="Discuss monthly contracts, shift-based routing, centralised billing, reporting and a dedicated account contact—all shaped around your organisation." /><Link to="/corporate-solutions" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">Explore corporate solutions <ArrowRight size={16} /></Link></div><div className="grid gap-3 sm:grid-cols-2">{["Monthly arrangements", "Shift-based routing", "Centralised billing", "Service reporting"].map((item) => <div key={item} className="rounded-2xl border border-border bg-card p-5"><span className="grid size-9 place-items-center rounded-xl bg-primary/8 text-primary"><BadgeCheck size={17} /></span><p className="mt-4 text-sm font-semibold">{item}</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Discuss requirements for your organisation.</p></div>)}</div></section>

    <Testimonials />

    <PrimaryCta />
  </>;
}