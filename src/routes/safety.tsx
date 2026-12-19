import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, MapPin, ShieldAlert, ShieldCheck, Sparkles, UserRoundCheck } from "lucide-react";
import { PageIntro, PrimaryCta } from "../components/SiteContent";
import { pageHead } from "../lib/seo";

export const Route = createFileRoute("/safety")({ head: () => pageHead("Safety & Compliance | Sky Orbits LLP", "Learn about driver verification, GPS tracking, women's safety protocols, SOS support, sanitation and insurance considerations."), component: SafetyPage });

const practices = [
  ["Driver verification", "Discuss the verification and onboarding checks in place for drivers assigned to your service.", UserRoundCheck],
  ["GPS tracking", "Ask about trip visibility and how location tracking is used for your service.", MapPin],
  ["Women's safety protocols", "Share any organisation-specific safety expectations and escalation contacts.", ShieldCheck],
  ["SOS support", "Confirm the emergency communication process and support contacts for each journey.", ShieldAlert],
  ["Vehicle sanitation", "Agree the vehicle cleanliness expectations that apply to your trips.", Sparkles],
  ["Insurance", "Request the relevant vehicle and passenger insurance information before service confirmation.", BadgeCheck],
];

function SafetyPage() {
  return <><PageIntro eyebrow="Safety & compliance" title="A clear conversation about the details that matter." description="Safety expectations depend on each organisation and itinerary. Discuss these practices with our team and confirm the service procedures before travel." /><section className="site-container py-14 sm:py-20"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{practices.map(([title, detail, Icon]) => { const Visual = Icon as typeof ShieldCheck; return <article key={String(title)} className="rounded-3xl border border-border bg-card p-6 shadow-sm"><span className="grid size-11 place-items-center rounded-xl bg-primary/8 text-primary"><Visual size={21} /></span><h2 className="display-title mt-5 text-lg font-bold">{String(title)}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{String(detail)}</p></article>; })}</div><div className="mt-8 rounded-3xl border border-brand-orange/20 bg-brand-orange/5 p-6 text-sm leading-7 text-muted-foreground">Specific procedures, coverage and escalation arrangements should be confirmed directly for the requested service; no certification or coverage claim is made by this overview.</div></section><PrimaryCta title="Have a specific safety requirement?" description="Tell us what your organisation needs to confirm before a trip is arranged." /></>;
}