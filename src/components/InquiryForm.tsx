import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { buildWhatsAppMessage, enquirySchema, type EnquiryInput } from "../lib/enquiry-schema";

const fieldClass = "mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-hidden transition placeholder:text-muted-foreground/75 focus:border-primary focus:ring-3 focus:ring-primary/15";

type EnquiryType = "quote" | "contact" | "callback";

const WEB3FORMS_KEY = "04e855a7-e939-4f28-b907-90ff8abd7392";

async function sendEnquiry({ data }: { data: EnquiryInput }) {
  if (data.trap) return { success: true };

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `New Sky Orbits ${data.enquiryType} enquiry`,
      from_name: "Sky Orbits Website",
      name: data.name,
      phone: data.phone,
      email: data.email || undefined,
      message: buildWhatsAppMessage(data),
    }),
  });

  const result = await response.json();
  if (!result.success) throw new Error("Submission failed");
  return { success: true };
}

export function InquiryForm({ type = "quote", compact = false }: { type?: EnquiryType; compact?: boolean }) {
  const mutation = useMutation({ mutationFn: sendEnquiry });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(false);
    const form = event.currentTarget;
    const values: EnquiryInput = {
      enquiryType: type,
      name: String(new FormData(form).get("name") ?? ""),
      company: String(new FormData(form).get("company") ?? ""),
      phone: String(new FormData(form).get("phone") ?? ""),
      email: String(new FormData(form).get("email") ?? ""),
      pickup: String(new FormData(form).get("pickup") ?? ""),
      dropoff: String(new FormData(form).get("dropoff") ?? ""),
      requestedDate: String(new FormData(form).get("requestedDate") ?? ""),
      requestedTime: String(new FormData(form).get("requestedTime") ?? ""),
      vehicleType: String(new FormData(form).get("vehicleType") ?? ""),
      passengers: String(new FormData(form).get("passengers") ?? ""),
      message: String(new FormData(form).get("message") ?? ""),
      trap: String(new FormData(form).get("website") ?? ""),
    };
    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    if (type === "quote") {
      const text = encodeURIComponent(buildWhatsAppMessage(parsed.data));
      window.open(`https://wa.me/919989020777?text=${text}`, "_blank", "noopener,noreferrer");
    }
    try {
      const result = await mutation.mutateAsync({ data: parsed.data });
      if (result.success) {
        setSaved(true);
        form.reset();
      }
    } catch {
      // The form shows a plain-language message; submission details are never written to console.
    }
  }

  const title = type === "quote" ? "Tell us about your trip" : type === "callback" ? "Request a callback" : "Send us a message";

  return (
    <div>
      {saved ? (
        <div role="status" className="rounded-2xl border border-primary/20 bg-primary/5 p-5 text-sm leading-6">
          <div className="flex items-center gap-2 font-semibold text-primary"><CheckCircle2 size={18} /> Thank you! We have received your enquiry.</div>
          <p className="mt-2 text-muted-foreground">{type === "quote" ? "WhatsApp opened with your trip details ready to review and send." : "Our team will contact you."}</p>
          {type === "quote" && <a className="mt-3 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline" href="https://wa.me/919989020777" target="_blank" rel="noreferrer">Continue in WhatsApp <ArrowUpRight size={15} /></a>}
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {!compact && <div><h2 className="display-title text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Fields marked * are needed to get started. Your details are sent to our team.</p></div>}
          {compact && <h3 className="display-title text-xl font-bold">{title}</h3>}

          <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true"><label htmlFor={`website-${type}`}>Leave this field empty</label><input id={`website-${type}`} name="website" tabIndex={-1} autoComplete="off" /></div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium" htmlFor={`name-${type}`}>Name *<input id={`name-${type}`} name="name" className={fieldClass} autoComplete="name" maxLength={100} required aria-invalid={Boolean(fieldErrors["name"])} aria-describedby={fieldErrors["name"] ? `name-error-${type}` : undefined} placeholder="Your name" />{fieldErrors["name"] && <span id={`name-error-${type}`} className="mt-1 block text-xs text-destructive">{fieldErrors["name"]}</span>}</label>
            <label className="text-sm font-medium" htmlFor={`phone-${type}`}>Phone *<input id={`phone-${type}`} name="phone" className={fieldClass} type="tel" autoComplete="tel" maxLength={24} required aria-invalid={Boolean(fieldErrors["phone"])} aria-describedby={fieldErrors["phone"] ? `phone-error-${type}` : undefined} placeholder="Your phone number" />{fieldErrors["phone"] && <span id={`phone-error-${type}`} className="mt-1 block text-xs text-destructive">{fieldErrors["phone"]}</span>}</label>
            {!compact && type !== "callback" && <>
              {type === "quote" && <label className="text-sm font-medium" htmlFor="company-quote">Company<input id="company-quote" name="company" className={fieldClass} autoComplete="organization" maxLength={140} placeholder="Company or organisation" /></label>}
              <label className="text-sm font-medium" htmlFor={`email-${type}`}>Email<input id={`email-${type}`} name="email" className={fieldClass} type="email" autoComplete="email" maxLength={255} aria-invalid={Boolean(fieldErrors["email"])} aria-describedby={fieldErrors["email"] ? `email-error-${type}` : undefined} placeholder="name@company.com" />{fieldErrors["email"] && <span id={`email-error-${type}`} className="mt-1 block text-xs text-destructive">{fieldErrors["email"]}</span>}</label>
              {type === "quote" && <>
                <label className="text-sm font-medium" htmlFor="pickup-quote">Pickup location *<input id="pickup-quote" name="pickup" className={fieldClass} maxLength={180} required aria-invalid={Boolean(fieldErrors["pickup"])} aria-describedby={fieldErrors["pickup"] ? "pickup-error-quote" : undefined} placeholder="Where should we pick you up?" />{fieldErrors["pickup"] && <span id="pickup-error-quote" className="mt-1 block text-xs text-destructive">{fieldErrors["pickup"]}</span>}</label>
                <label className="text-sm font-medium" htmlFor="dropoff-quote">Drop-off location *<input id="dropoff-quote" name="dropoff" className={fieldClass} maxLength={180} required aria-invalid={Boolean(fieldErrors["dropoff"])} aria-describedby={fieldErrors["dropoff"] ? "dropoff-error-quote" : undefined} placeholder="Where are you heading?" />{fieldErrors["dropoff"] && <span id="dropoff-error-quote" className="mt-1 block text-xs text-destructive">{fieldErrors["dropoff"]}</span>}</label>
                <label className="text-sm font-medium" htmlFor="date-quote">Date<input id="date-quote" name="requestedDate" className={fieldClass} type="date" /></label>
                <label className="text-sm font-medium" htmlFor="time-quote">Time<input id="time-quote" name="requestedTime" className={fieldClass} type="time" /></label>
                <label className="text-sm font-medium" htmlFor="vehicle-quote">Vehicle preference<input id="vehicle-quote" name="vehicleType" className={fieldClass} maxLength={80} list="vehicle-options" placeholder="Choose or type a vehicle" /><datalist id="vehicle-options"><option value="Sedan" /><option value="SUV" /><option value="Innova" /><option value="Tempo Traveller" /><option value="Bus" /></datalist></label>
                <label className="text-sm font-medium" htmlFor="passengers-quote">Passengers<input id="passengers-quote" name="passengers" className={fieldClass} type="number" min="1" max="1000" step="1" placeholder="Number of passengers" aria-invalid={Boolean(fieldErrors["passengers"])} aria-describedby={fieldErrors["passengers"] ? "passengers-error-quote" : undefined} />{fieldErrors["passengers"] && <span id="passengers-error-quote" className="mt-1 block text-xs text-destructive">{fieldErrors["passengers"]}</span>}</label>
              </>}
            </>}
          </div>
          {!compact && type !== "callback" && <label className="block text-sm font-medium" htmlFor={`message-${type}`}>{type === "quote" ? "Anything else we should know?" : "Message"}<textarea id={`message-${type}`} name="message" className={`${fieldClass} min-h-28 resize-y`} maxLength={2000} placeholder="Share any details that will help us understand your request." /></label>}
          {mutation.isError && <p role="alert" className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive">We couldn’t send your enquiry just now. Please try again or call 99890 20777.</p>}
          <button type="submit" disabled={mutation.isPending} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto">
            {mutation.isPending ? <><LoaderCircle size={17} className="animate-spin" /> Sending…</> : <>{type === "quote" ? "Request my quote" : type === "callback" ? "Request a callback" : "Send enquiry"}<ArrowUpRight size={16} /></>}
          </button>
          <p className="text-xs leading-5 text-muted-foreground">Your details are used to respond to this request. Please review our <Link className="underline underline-offset-2" to="/privacy">privacy notice</Link>.</p>
        </form>
      )}
    </div>
  );
}