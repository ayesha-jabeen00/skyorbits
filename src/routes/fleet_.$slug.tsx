import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { vehicles } from "../lib/fleet";
import { PageIntro, PrimaryCta } from "../components/SiteContent";
export const Route = createFileRoute("/fleet_/$slug")({ loader: ({ params }) => { if (!vehicles.some((x) => x.slug === params.slug)) throw notFound(); }, component: Page });
function Page() {
  const params = Route.useParams();
  const item = vehicles.find((x) => x.slug === params.slug)!;
  return <><PageIntro eyebrow={item.category} title={item.name} description={`Best for: ${item.best}.`} /><section className="site-container grid gap-6 py-8 lg:grid-cols-2"><figure><img src={item.img} alt="" className="aspect-[16/10] w-full rounded-3xl object-cover" /></figure><div><h2 className="text-2xl font-bold">Cab details</h2><dl className="mt-4 divide-y divide-border">{[["Passenger seats (indicative)", item.seats], ["Luggage (indicative)", item.luggage], ["Air conditioning", "Confirm on booking"], ["Trip types", "Local, shift, outstation"], ["Price", "Quoted for your route"]].map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl><Link to="/quote" className="mt-6 inline-block rounded-full bg-brand-orange px-6 py-3 text-sm font-bold text-white">Get a quote</Link></div></section><PrimaryCta /></>;
}
