"use server";

import { domainAcceptsMail, suggestEmail } from "@/lib/email-check";

export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  whatsapp: boolean;
  message: string;
  consent: boolean;
};

export type ContactState = {
  status:
    | "idle"
    | "success"
    | "invalid"
    | "emailNotFound"
    | "emailSuggestion"
    | "phoneInvalid"
    | "whatsappNeedsPhone"
    | "error";
  /** What the visitor typed, so the form keeps it after a problem. */
  values?: ContactValues;
  /** A corrected email, e.g. gmail.com for gmial.com. */
  suggestion?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Sends a contact message by email through Resend (https://resend.com), using its EU region.
 * Nothing is stored on the website itself.
 * Needs RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL (an address on a domain verified in Resend).
 */
export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real people never fill in this hidden field.
  if (String(formData.get("website") || "")) return { status: "success" };

  const name = String(formData.get("name") || "")
    .trim()
    .slice(0, 200);
  const email = String(formData.get("email") || "")
    .trim()
    .slice(0, 200);
  const message = String(formData.get("message") || "")
    .trim()
    .slice(0, 5000);
  const phone = String(formData.get("phone") || "")
    .trim()
    .slice(0, 40);
  const whatsapp = formData.get("whatsapp") === "on";
  const consent = formData.get("consent") === "on";
  const lang = String(formData.get("lang") || "no").slice(0, 5);
  // An address the visitor has already been asked about once, and chose to keep.
  const keptEmail = String(formData.get("keptEmail") || "");
  const values: ContactValues = { name, email, phone, whatsapp, message, consent };

  if (!name || !EMAIL_RE.test(email) || message.length < 2 || !consent)
    return { status: "invalid", values };

  // Phone is optional, but if given it should look like a number: 6–15 digits, with + spaces ( ) - allowed.
  const digits = phone.replace(/\D/g, "");
  if (phone && (!/^\+?[\d\s().-]+$/.test(phone) || digits.length < 6 || digits.length > 15))
    return { status: "phoneInvalid", values };
  if (whatsapp && !phone) return { status: "whatsappNeedsPhone", values };

  const suggestion = suggestEmail(email);
  if (suggestion && keptEmail !== email) return { status: "emailSuggestion", values, suggestion };
  if (!(await domainAcceptsMail(email))) return { status: "emailNotFound", values, suggestion };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error(
      "Contact form is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.",
    );
    return { status: "error", values };
  }

  const phoneLine = phone
    ? `Telefon: ${phone}${whatsapp ? " (kan kontaktes på WhatsApp)" : ""}\n`
    : "";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Ny melding fra nettsiden: ${name}`,
        text: `Navn: ${name}\nE-post: ${email}\n${phoneLine}Språk: ${lang}\nSamtykke gitt: ja (${new Date().toISOString()})\n\n${message}`,
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return { status: "error", values };
    }
    return { status: "success" };
  } catch (error) {
    console.error("Contact form failed", error);
    return { status: "error", values };
  }
}
