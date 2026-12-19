import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { enquirySchema } from "./enquiry-schema";
import { buildWhatsAppMessage } from "./enquiry-schema";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    if (data.trap) return { success: true, ownerAlertSent: false };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("enquiry_submissions").insert({
      id,
      enquiry_type: data.enquiryType,
      name: data.name,
      company: data.company || null,
      phone: data.phone,
      email: data.email || null,
      pickup: data.pickup || null,
      dropoff: data.dropoff || null,
      requested_date: data.requestedDate || null,
      requested_time: data.requestedTime || null,
      vehicle_type: data.vehicleType || null,
      passengers: data.passengers === "" ? null : Number(data.passengers),
      message: data.message || null,
    });

    if (error) {
      console.error("Could not save an enquiry", error.message);
      return { success: false, ownerAlertSent: false };
    }

    const alert = await notifyOwner(
      {
        subject: `New Sky Orbits ${data.enquiryType} enquiry`,
        text: `${buildWhatsAppMessage(data)}\n\nEnquiry ID: ${id}`,
        ...(data.email ? { replyTo: data.email } : {}),
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `sky-orbits-enquiry-${id}`,
      },
    );

    return { success: true, ownerAlertSent: alert.sent };
  });