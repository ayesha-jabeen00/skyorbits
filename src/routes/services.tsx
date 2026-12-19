import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { PageIntro, PrimaryCta, ServiceCards } from "../components/SiteContent";
import { pageHead } from "../lib/seo";

export const Route = createFileRoute("/services")({ head: () => pageHead("Corporate Transport Services in Hyderabad | Sky Orbits", "Explore employee transportation, airport transfers, outstation travel, executive cars and group journeys from Sky Orbits LLP."), component: ServicesPage });

function ServicesPage() {
  return <><PageIntro eyebrow="Our services" title="The right journey for the reason you’re going." description="From a regular staff commute to a one-time event transfer, we start by understanding your schedule, route and group." /><section className="site-container py-14 sm:py-20"><ServiceCards /><div className="mt-10 rounded-3xl border border-border bg-secondary/45 p-6 sm:p-8"><h2 className="display-title text-xl font-bold">Planning an ongoing service?</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Monthly arrangements, shift-based routing, centralised billing and service reporting can be discussed with our team.</p><ul className="mt-5 grid gap-3 sm:grid-cols-2">{["Share routes and shift timings", "Discuss passenger and vehicle needs", "Confirm a service plan together", "Keep one point of contact for coordination"].map((item) => <li key={item} className="flex items-center gap-2 text-sm"><Check size={16} className="text-brand-orange" />{item}</li>)}</ul><Link to="/corporate-solutions" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">Corporate solutions <ArrowRight size={15} /></Link></div></section><PrimaryCta /></>;
}