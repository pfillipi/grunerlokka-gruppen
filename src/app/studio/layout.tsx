export { metadata, viewport } from "next-sanity/studio";

/** Root layout for the Sanity Studio editor at /studio, separate from the public site. */
export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nb">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
