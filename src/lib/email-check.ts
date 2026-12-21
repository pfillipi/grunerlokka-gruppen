import "server-only";
import { promises as dns } from "node:dns";

/** Common email providers, used to spot typing mistakes such as "gmial.com". */
const COMMON_DOMAINS = [
  "gmail.com",
  "googlemail.com",
  "hotmail.com",
  "hotmail.no",
  "outlook.com",
  "live.com",
  "live.no",
  "yahoo.com",
  "yahoo.no",
  "icloud.com",
  "me.com",
  "online.no",
  "proton.me",
  "protonmail.com",
  "gmx.com",
  "gmx.de",
  "msn.com",
  "aol.com",
];

/** How many single-letter edits turn one word into the other. */
function distance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = temp;
    }
  }
  return row[b.length];
}

/** A corrected address if the domain looks like a typo of a common provider, e.g. "ola@gmial.com" → "ola@gmail.com". */
export function suggestEmail(email: string): string | undefined {
  const at = email.lastIndexOf("@");
  const domain = email.slice(at + 1).toLowerCase();
  if (COMMON_DOMAINS.includes(domain)) return undefined;
  const best = COMMON_DOMAINS.map((d) => ({ d, n: distance(domain, d) })).sort(
    (x, y) => x.n - y.n,
  )[0];
  return best && best.n > 0 && best.n <= 2 ? `${email.slice(0, at)}@${best.d}` : undefined;
}

const withTimeout = <T>(p: Promise<T>, ms: number) =>
  Promise.race([
    p,
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), ms)),
  ]);

/**
 * Checks that the email's domain exists and can receive mail (it has MX records, or at least an address).
 * Returns false only when we are sure it can't; if the lookup itself fails, we let the message through.
 */
export async function domainAcceptsMail(email: string): Promise<boolean> {
  const domain = email.slice(email.lastIndexOf("@") + 1).toLowerCase();
  const missing = (e: unknown) => {
    const code = (e as { code?: string }).code;
    return code === "ENOTFOUND" || code === "ENODATA" || code === "ENONAME";
  };
  try {
    const mx = await withTimeout(dns.resolveMx(domain), 3000);
    return mx.some((r) => r.exchange && r.exchange !== ".");
  } catch (e) {
    if (!missing(e)) return true;
  }
  try {
    const a = await withTimeout(dns.resolve(domain), 3000);
    return a.length > 0;
  } catch (e) {
    return !missing(e);
  }
}
