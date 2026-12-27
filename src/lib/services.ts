import { BusFront, CarFront, Clock3, MapPin, Route as RouteIcon, UsersRound } from "lucide-react";
export const services = [
  { id: "employee", title: "Employee transportation", icon: UsersRound, text: "Daily commutes planned around your shifts, pickup points and working patterns.", points: ["Pickup and drop planning by area", "Vehicle options matched to team size", "A contact path for roster changes"], share: "Shift timings, pickup areas, team size and working days." },
  { id: "executive", title: "Executive travel", icon: CarFront, text: "Car travel for leadership, guests and important meetings.", points: ["Sedan and SUV options", "Multi-stop meeting days", "Guest pickups on your schedule"], share: "Schedule, stops, number of guests and vehicle preference." },
  { id: "outstation", title: "Outstation journeys", icon: RouteIcon, text: "Intercity travel from Hyderabad for work visits and team trips.", points: ["One-way or return enquiries", "Cars or group vehicles", "Charges confirmed before booking"], share: "Destination, travel dates, passengers and luggage." },
  { id: "events", title: "Events and group travel", icon: BusFront, text: "Move colleagues and guests together for offsites, conferences and functions.", points: ["Tempo Traveller and bus options", "Multiple pickup points", "One coordinator for the plan"], share: "Venue, event timings, headcount and pickup points." },
  { id: "shift", title: "Shift-based routing", icon: Clock3, text: "Recurring routes for teams that start and finish at different hours.", points: ["Routes grouped by shift", "Review as your roster changes", "Late-hour needs discussed in advance"], share: "Shift roster, employee localities and safety requirements." },
];

