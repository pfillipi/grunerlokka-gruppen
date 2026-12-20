import { ImageResponse } from "next/og";
import { hasLocale, nonLatinLocales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export const alt = "Grünerløkka";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(hasLocale(lang) && !nonLatinLocales.includes(lang) ? lang : "en");
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#1d2540",
        color: "#faf7f2",
      }}
    >
      <div style={{ fontSize: 30, letterSpacing: 6, color: "#c79a3b", textTransform: "uppercase" }}>
        Grünerløkka · Oslo
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>{t.siteName}</div>
        <div style={{ fontSize: 38, marginTop: 24, color: "#e3d9c8" }}>{t.siteTagline}</div>
      </div>
    </div>,
    size,
  );
}
