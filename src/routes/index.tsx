import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, Building2, MapPinned, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { FleetCards, PrimaryCta, SectionHeading, ServiceCards } from "../components/SiteContent";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Sky Orbits LLP | Corporate Travel, Thoughtfully in Motion" },
    { name: "description", content: "Employee transportation, airport transfers and group travel in Hyderabad. Plan your next corporate journey with Sky Orbits LLP." },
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
    <section className="relative overflow-hidden pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="site-container relative grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-blue/15 bg-card/85 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-blue shadow-sm"><span className="size-2 rounded-full bg-brand-orange" /> Corporate mobility · Hyderabad</p>
          <h1 className="display-title mt-6 max-w-3xl text-[2.8rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.35rem]">The world moves <span className="text-brand-blue">with us.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">Thoughtful employee transportation, business travel and group journeys—planned around your people, right here in Hyderabad.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:bg-primary/90">Get a quote <ArrowRight size={17} /></Link>
            <a href="https://wa.me/919989020777" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-bold text-foreground transition hover:-translate-y-0.5 hover:bg-accent">WhatsApp us <ArrowUpRight size={17} className="text-brand-orange" /></a>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            {["Employee travel", "Airport transfers", "Group journeys"].map((item) => <span key={item} className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-brand-orange" />{item}</span>)}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, delay: 0.12 }} className="orbit-art mx-auto w-full max-w-[610px] px-2 py-4 sm:px-7">
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-primary shadow-2xl shadow-primary/15">
            <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=88" alt="A polished vehicle ready for a city journey" width="1400" height="960" fetchPriority="high" className="absolute inset-0 size-full object-cover opacity-75" />
            <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/15 to-primary/10" />
            <div className="relative flex min-h-[420px] flex-col justify-between p-5 text-primary-foreground sm:min-h-[500px] sm:p-8">
              <div className="flex items-start justify-between gap-4"><div className="rounded-2xl border border-primary-foreground/20 bg-primary/45 px-4 py-3 backdrop-blur-md"><p className="text-[10px] font-bold uppercase tracking-[0.17em] text-primary-foreground/70">The Sky Orbits way</p><p className="mt-1 text-sm font-semibold">One journey, thoughtfully planned.</p></div><div className="grid size-12 shrink-0 place-items-center rounded-full border border-brand-orange/60 bg-brand-orange/15 text-brand-orange"><Sparkles size={21} /></div></div>
              <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">From Gachibowli, with care</p><h2 className="display-title mt-3 max-w-md text-3xl font-bold leading-tight sm:text-4xl">Make the journey part of a better workday.</h2><Link to="/services" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground">Explore our services <ArrowDown size={16} /></Link></div>
              <div className="absolute bottom-[34%] right-5 grid size-11 place-items-center rounded-full border border-primary-foreground/20 bg-background/90 text-primary shadow-xl sm:right-8"><Building2 size={20} /></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    <section className="border-y border-border bg-card"><div className="site-container grid gap-5 py-6 sm:grid-cols-3 sm:py-7">{[["Corporate mobility", "Designed around your workplace"], ["Hyderabad based", "A local team in Gachibowli"], ["Your next step", "A conversation about your route"]].map(([title, detail]) => <div key={title} className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/8 text-primary"><BadgeCheck size={19} /></span><span><span className="block text-sm font-semibold">{title}</span><span className="mt-0.5 block text-xs text-muted-foreground">{detail}</span></span></div>)}</div></section>

    <section className="site-container py-16 sm:py-20 lg:py-24"><div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"><SectionHeading eyebrow="Ways we move" title="A ride for the way your business works." description="From a regular staff commute to a one-time airport pickup, start with the people, route and schedule." /><Link to="/services" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary">All services <ArrowRight size={16} /></Link></div><div className="mt-9"><ServiceCards compact /></div></section>

    <section className="bg-secondary/45 py-16 sm:py-20 lg:py-24"><div className="site-container"><SectionHeading eyebrow="A little more considered" title="Good transportation starts with good planning." description="No one-size-fits-all routes. Let’s begin with what your organisation and your people actually need." /><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{reasons.map(({ title, body, icon: Icon }) => <article key={title} className="rounded-3xl border border-border bg-card p-5 shadow-sm"><span className="grid size-11 place-items-center rounded-xl bg-brand-orange/10 text-brand-orange"><Icon size={20} /></span><h3 className="display-title mt-4 text-base font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></article>)}</div></div></section>

    <section className="site-container py-16 sm:py-20 lg:py-24"><div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between"><SectionHeading eyebrow="A fleet for the journey" title="The right fit for every group." description="Explore vehicle categories, then confirm current availability, seating and luggage requirements with our team." /><Link to="/fleet" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary">Explore fleet <ArrowRight size={16} /></Link></div><div className="mt-9"><FleetCards compact /></div></section>

    <section className="bg-primary py-16 text-primary-foreground sm:py-20"><div className="site-container"><div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">How it works</p><h2 className="display-title mt-3 text-3xl font-bold sm:text-4xl">Three simple steps. One smoother journey.</h2><p className="mt-4 leading-7 text-primary-foreground/75">Start a conversation and we’ll work through the details together.</p></div><div className="grid gap-4 sm:grid-cols-3">{steps.map(([number, title, text]) => <article key={number} className="rounded-3xl border border-primary-foreground/15 bg-primary-foreground/5 p-5"><span className="font-display text-sm font-bold text-brand-orange">{number}</span><h3 className="display-title mt-4 text-xl font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-primary-foreground/70">{text}</p></article>)}</div></div></div></section>

    <section className="site-container grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:items-center lg:py-24"><div><SectionHeading eyebrow="One partner, many moving parts" title="Corporate transport with the bigger picture in mind." description="Discuss monthly contracts, shift-based routing, centralised billing, reporting and a dedicated account contact—all shaped around your organisation." /><Link to="/corporate-solutions" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">Explore corporate solutions <ArrowRight size={16} /></Link></div><div className="grid gap-3 sm:grid-cols-2">{["Monthly arrangements", "Shift-based routing", "Centralised billing", "Service reporting"].map((item) => <div key={item} className="rounded-2xl border border-border bg-card p-5"><span className="grid size-9 place-items-center rounded-xl bg-primary/8 text-primary"><BadgeCheck size={17} /></span><p className="mt-4 text-sm font-semibold">{item}</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Discuss requirements for your organisation.</p></div>)}</div></section>

    <section className="bg-secondary/45 py-16 sm:py-20"><div className="site-container grid gap-7 lg:grid-cols-2 lg:items-center"><div><SectionHeading eyebrow="Built on real relationships" title="Your team’s experience should speak for itself." description="We don’t publish client logos or quotes without approval. As partnerships grow, this is where real stories can appear." /></div><div className="rounded-3xl border border-dashed border-brand-blue/35 bg-background p-7"><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">Client stories · awaiting approved content</p><p className="mt-3 text-sm leading-7 text-muted-foreground">Add verified client names, logos and testimonials here with permission. Until then, talk with our team about your own transportation needs.</p><Link to="/clients" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">Meet us first <ArrowRight size={15} /></Link></div></div></section>

    <PrimaryCta />
  </>;
}