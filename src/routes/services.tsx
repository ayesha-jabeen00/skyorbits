import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { services } from "../lib/services";
import { PageIntro, PrimaryCta } from "../components/SiteContent";
import { pageHead } from "../lib/seo";

export const Route = createFileRoute("/services")({ head: () => pageHead("Corporate Transport Services in Hyderabad | Sky Orbits", "Explore employee transportation, outstation travel, executive cars and group journeys from Sky Orbits LLP."), component: ServicesPage });

const steps = [
  ["Send your requirements", "Use the quote form, call or WhatsApp us."],
  ["Confirm the details", "We discuss route, vehicle, availability and price."],
  ["Approve the plan", "Nothing is booked until you agree."],
  ["Travel", "Contact our team if your plans change."],
];

function ServicesPage() {
  return <>
    <PageIntro eyebrow="Our services" title="The right journey for the reason you’re going." description="From a regular staff commute to a one-time event transfer, we start by understanding your schedule, route and group." />
    <nav aria-label="Services on this page" className="site-container flex flex-wrap gap-2 pt-10">
      {services.map((s) => <a key={s.id} href={`#${s.id}`} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-accent">{s.title}</a>)}
    </nav>
    <div className="site-container divide-y divide-border py-6">
      {services.map(({ id, title, icon: Icon, text, points, share }) => <section key={id} id={id} className="grid scroll-mt-28 gap-6 py-10 lg:grid-cols-2">
        <div>
          <Icon size={28} className="text-brand-orange" />
          <h2 className="display-title mt-4 text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="mt-3 max-w-xl leading-7 text-muted-foreground">{text}</p>
          <Link to="/quote" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">Get a quote <ArrowRight size={15} /></Link>
          <a href={`/services/${id}`} className="ml-5 text-sm font-bold text-brand-orange">View details</a>
        </div>
        <div className="rounded-3xl bg-secondary/55 p-6">
          <ul className="space-y-3">{points.map((p) => <li key={p} className="flex gap-2 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-brand-orange" />{p}</li>)}</ul>
          <p className="mt-5 border-t border-border pt-4 text-sm leading-6"><strong>What to share:</strong> {share}</p>
        </div>
      </section>)}
    </div>
    <section className="bg-secondary/45 py-14">
      <div className="site-container">
        <h2 className="display-title text-3xl font-bold">How booking works</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([title, detail], i) => <li key={title} className="border-t-2 border-brand-orange pt-4"><h3 className="font-bold">{i + 1}. {title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p></li>)}</ol>
        <Link to="/corporate-solutions" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary">Planning a monthly arrangement? See corporate solutions <ArrowRight size={15} /></Link>
      </div>
    </section>
    <PrimaryCta />
  </>;
}
