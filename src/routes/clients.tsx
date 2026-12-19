import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageSquareQuote } from "lucide-react";
import { EditablePlaceholder, PageIntro, PrimaryCta } from "../components/SiteContent";
import { pageHead } from "../lib/seo";

export const Route = createFileRoute("/clients")({ head: () => pageHead("Clients & Testimonials | Sky Orbits LLP", "Learn how to share your organisation's transport requirements with Sky Orbits LLP."), component: ClientsPage });

function ClientsPage() {
  return <><PageIntro eyebrow="Clients & stories" title="The best stories are the ones our partners can verify." description="Trust is built over time. We’ll only feature client names, logos and testimonials when the organisation has approved them." /><section className="site-container grid gap-5 py-14 sm:py-20 lg:grid-cols-2"><EditablePlaceholder title="Client logos"><span>Approved client marks will appear here once they’re provided and cleared for use. There are no client logos published in this first version.</span></EditablePlaceholder><div className="rounded-3xl border border-dashed border-brand-blue/35 bg-secondary/45 p-7 sm:p-9"><MessageSquareQuote size={22} className="text-brand-blue" /><h2 className="display-title mt-4 text-xl font-bold">Real experiences, shared with permission.</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">We have not added sample customer reviews. When verified feedback is available, this page can share the organisation’s words without inventing a testimonial.</p><Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">Talk with our team <ArrowRight size={15} /></Link></div></section><PrimaryCta /></>;
}