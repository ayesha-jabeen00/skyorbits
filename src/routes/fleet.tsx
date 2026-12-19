import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { FleetCards, PageIntro, PrimaryCta } from "../components/SiteContent";
import { pageHead } from "../lib/seo";

const fleetSearch = z.object({ category: z.string().optional() });

export const Route = createFileRoute("/fleet")({ validateSearch: fleetSearch, head: () => pageHead("Fleet Options | Sky Orbits LLP Hyderabad", "Explore sedan, SUV, Innova, Tempo Traveller and bus options for employee and corporate journeys."), component: FleetPage });

function FleetPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/fleet" });
  const available = ["All vehicles", "Cars", "Group travel"];
  const selected = available.includes(search.category ?? "") ? search.category ?? "All vehicles" : "All vehicles";
  return <><PageIntro eyebrow="Explore the fleet" title="Choose a vehicle that fits your group." description="Browse the available categories and tell us about your trip. Current availability, seat count, air conditioning and luggage fit are confirmed with each request." /><section className="site-container py-14 sm:py-20"><FleetCards filter={selected} onFilterChange={(category) => { void navigate({ to: ".", search: (previous) => { const { category: _category, ...rest } = previous; return category === "All vehicles" ? rest : { ...rest, category }; } }); }} /><p className="mt-6 text-sm text-muted-foreground">Vehicle specifications vary. Please confirm exact seating, climate-control availability, luggage capacity and current availability when you request a quote.</p></section><PrimaryCta title="Need help choosing?" description="Share your passenger count, luggage and route and we’ll help you discuss a suitable vehicle." /></>;
}