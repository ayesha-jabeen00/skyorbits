import { z } from "zod";

const optionalText = (limit: number) => z.string().trim().max(limit).optional().default("");

export const enquirySchema = z.object({
  enquiryType: z.enum(["quote", "contact", "callback"]),
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  company: optionalText(140),
  phone: z.string().trim().min(8, "Please enter a valid phone number.").max(24).regex(/^[+\d\s().-]+$/, "Please enter a valid phone number.").refine((value) => { const digits = value.replace(/\D/g, "").length; return digits >= 8 && digits <= 15; }, "Please enter a valid phone number."),
  email: z.union([z.literal(""), z.string().trim().email("Please enter a valid email address.").max(255)]).optional().default(""),
  pickup: optionalText(180),
  dropoff: optionalText(180),
  requestedDate: z.union([z.literal(""), z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => { const date = new Date(`${value}T00:00:00Z`); return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value; }, "Please enter a real calendar date.")]).optional().default(""),
  requestedTime: z.union([z.literal(""), z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, "Please enter a valid time.")]).optional().default(""),
  vehicleType: optionalText(80),
  passengers: z.union([z.literal(""), z.coerce.number().int().min(1).max(1000)]).optional().default(""),
  message: optionalText(2000),
  trap: optionalText(200),
});

export type EnquiryInput = z.input<typeof enquirySchema>;

export function buildWhatsAppMessage(data: EnquiryInput) {
  const lines = [
    `Hello Sky Orbits LLP, I would like to ${data.enquiryType === "quote" ? "request a travel quote" : data.enquiryType === "callback" ? "request a callback" : "make an enquiry"}.`,
    `Name: ${data.name.trim()}`,
    data.company?.trim() ? `Company: ${data.company.trim()}` : "",
    `Phone: ${data.phone.trim()}`,
    data.email?.trim() ? `Email: ${data.email.trim()}` : "",
    data.pickup?.trim() ? `Pickup: ${data.pickup.trim()}` : "",
    data.dropoff?.trim() ? `Drop-off: ${data.dropoff.trim()}` : "",
    data.requestedDate ? `Date: ${data.requestedDate}` : "",
    data.requestedTime ? `Time: ${data.requestedTime}` : "",
    data.vehicleType?.trim() ? `Vehicle: ${data.vehicleType.trim()}` : "",
    data.passengers ? `Passengers: ${data.passengers}` : "",
    data.message?.trim() ? `Notes: ${data.message.trim()}` : "",
  ].filter(Boolean);

  return lines.join("\n");
}