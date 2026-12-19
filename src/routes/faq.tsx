import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, PrimaryCta, FaqList } from "../components/SiteContent";
import { pageHead } from "../lib/seo";

export const Route = createFileRoute("/faq")({ head: () => pageHead("FAQs | Sky Orbits LLP Hyderabad", "Answers to common questions about employee transport, airport transfers, vehicle options and requesting a quote."), component: FaqPage });

function FaqPage() {
  return <><PageIntro eyebrow="Frequently asked questions" title="A few helpful answers before you travel." description="If you have a route, schedule or vehicle question not covered here, call or message our team directly." /><section className="site-container max-w-4xl py-12 sm:py-16"><FaqList /></section><PrimaryCta title="Still have a question?" description="Call 99890 20777 or send the details through our contact form." /></>;
}