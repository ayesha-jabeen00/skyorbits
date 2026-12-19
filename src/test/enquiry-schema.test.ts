import { describe, expect, it } from "vitest";
import { buildWhatsAppMessage, enquirySchema } from "../lib/enquiry-schema";

const validEnquiry = {
  enquiryType: "quote" as const,
  name: "Asha Rao",
  company: "",
  phone: "+91 99890 20777",
  email: "",
  pickup: "Gachibowli",
  dropoff: "Airport",
  requestedDate: "2027-01-15",
  requestedTime: "09:30",
  vehicleType: "Sedan",
  passengers: "2",
  message: "Airport transfer",
  trap: "",
};

describe("enquiry validation", () => {
  it("accepts a complete quote and creates a readable WhatsApp message", () => {
    const parsed = enquirySchema.parse(validEnquiry);
    expect(parsed.name).toBe("Asha Rao");
    expect(buildWhatsAppMessage(parsed)).toContain("Pickup: Gachibowli");
    expect(buildWhatsAppMessage(parsed)).toContain("Passengers: 2");
  });

  it("rejects incomplete contact details and impossible dates or times", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, phone: "abcdefghij" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...validEnquiry, requestedDate: "2027-02-31" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...validEnquiry, requestedTime: "25:90" }).success).toBe(false);
  });
});