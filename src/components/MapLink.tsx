import type { Dictionary } from "@/i18n/dictionaries";
import { ExternalLink } from "./ExternalLink";

/** An address that opens in Google Maps. */
export function MapLink({ venue, address, t }: { venue: string; address: string; t: Dictionary }) {
  return (
    <ExternalLink
      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
      title={venue}
      text={`${address}. ${t.links.map}`}
      site="Google Maps"
      newTab={t.links.newTab}
    >
      {address}
    </ExternalLink>
  );
}
