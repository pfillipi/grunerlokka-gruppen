"use server";

export type ContactState = { status: "idle" | "success" | "invalid" | "error" };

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
  const consent = formData.get("consent") === "on";
  const lang = String(formData.get("lang") || "no").slice(0, 5);

  if (!name || !EMAIL_RE.test(email) || message.length < 2 || !consent)
    return { status: "invalid" };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error(
      "Contact form is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.",
    );
    return { status: "error" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Ny melding fra nettsiden: ${name}`,
        text: `Navn: ${name}\nE-post: ${email}\nSpråk: ${lang}\nSamtykke gitt: ja (${new Date().toISOString()})\n\n${message}`,
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return { status: "error" };
    }
    return { status: "success" };
  } catch (error) {
    console.error("Contact form failed", error);
    return { status: "error" };
  }
}
