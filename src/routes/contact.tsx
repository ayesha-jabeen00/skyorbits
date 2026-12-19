import { createFileRoute } from "@tanstack/react-router";
import { MapEmbed, PageIntro, InquiryPanel, ContactDetails } from "../components/SiteContent";
import { pageHead } from "../lib/seo";

export const Route = createFileRoute("/contact")({ head: () => pageHead("Contact Sky Orbits LLP | Gachibowli, Hyderabad", "Call, WhatsApp or visit the registered and corporate office of Sky Orbits LLP in Gachibowli, Hyderabad."), component: ContactPage });

function ContactPage() {
  return <><PageIntro eyebrow="Contact us" title="Let’s talk about your next journey." description="For a quote, a corporate transport discussion or a quick question, reach the Sky Orbits team in Gachibowli." /><section className="site-container grid gap-8 py-12 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-start"><div className="space-y-7"><ContactDetails /><MapEmbed /></div><InquiryPanel type="contact" /></section></>;
}