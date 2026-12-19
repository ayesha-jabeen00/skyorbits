import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarClock, ChartNoAxesCombined, CreditCard, Headset, Route as RouteIcon } from "lucide-react";
import { PageIntro, PrimaryCta } from "../components/SiteContent";
import { pageHead } from "../lib/seo";

export const Route = createFileRoute("/corporate-solutions")({ head: () => pageHead("Corporate Employee Transport Solutions | Sky Orbits", "Discuss recurring employee transport, shift-based routes, billing, reporting and account support in Hyderabad."), component: CorporatePage });

const solutions = [
  ["Monthly arrangements", "Discuss recurring travel needs and the service scope that fits your organisation.", CalendarClock],
  ["Shift-based routing", "Plan pickup times and route requirements around your team’s shifts.", RouteIcon],
  ["Centralised billing", "Ask about coordinating trip records and billing through a central business contact.", CreditCard],
  ["Service reporting", "Define which route and trip updates your organisation wants to review.", ChartNoAxesCombined],
  ["Dedicated coordination", "Discuss a regular point of contact for planning, changes and service questions.", Headset],
];

function CorporatePage() {
  return <><PageIntro eyebrow="Corporate solutions" title="A transport plan that works around your workplace." description="Build the conversation around your shifts, team locations and internal processes. We’ll confirm a practical arrangement with you before any service begins." /><section className="site-container py-14 sm:py-20"><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{solutions.map(([title, detail, Icon]) => { const Visual = Icon as typeof CalendarClock; return <article key={String(title)} className="rounded-3xl border border-border bg-card p-6"><Visual size={23} className="text-brand-orange" /><h2 className="display-title mt-5 text-lg font-bold">{String(title)}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{String(detail)}</p></article>; })}</div><div className="mt-9 rounded-3xl bg-secondary/55 p-6 sm:p-9"><h2 className="display-title text-2xl font-bold">Start with the details</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">To scope a corporate arrangement, share the pickup areas, shift timings, expected team size, operating days and the best person to coordinate with.</p><Link to="/quote" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">Discuss your requirements <ArrowRight size={16} /></Link></div></section><PrimaryCta title="Let’s design a commute around your team." /></>;
}