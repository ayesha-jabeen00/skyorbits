import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { services } from "../lib/services";
import { PageIntro, PrimaryCta } from "../components/SiteContent";
export const Route = createFileRoute("/services_/$slug")({ loader: ({ params }) => { if (!services.some((x) => x.id === params.slug)) throw notFound(); }, component: Page });
function Page() {
  const params = Route.useParams();
  const item = services.find((x) => x.id === params.slug)!;
  return <><PageIntro eyebrow="Our services" title={item.title} description={item.text} /><section className="site-container grid gap-6 py-8 md:grid-cols-2"><div className="rounded-3xl border-t-4 border-brand-orange bg-card p-6 shadow"><h2 className="text-xl font-bold">What’s included</h2><ul className="mt-4 space-y-3">{item.points.map((p) => <li key={p}>✓ {p}</li>)}</ul></div><div className="rounded-3xl bg-secondary p-6"><h2 className="text-xl font-bold">What to share with us</h2><p className="mt-4">{item.share}</p><Link to="/quote" className="mt-6 inline-block rounded-full bg-brand-orange px-6 py-3 text-sm font-bold text-white">Get a quote</Link></div></section><PrimaryCta /></>;
}
