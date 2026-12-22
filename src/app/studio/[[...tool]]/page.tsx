import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { projectId } from "@/sanity/env";

export default function StudioPage() {
  // Without a project id the Studio only shows an endless spinner, so say what is missing.
  if (!projectId) {
    return (
      <main
        style={{
          fontFamily: "system-ui, sans-serif",
          maxWidth: 560,
          margin: "15vh auto",
          padding: 24,
          lineHeight: 1.5,
        }}
      >
        <h1 style={{ fontSize: 22 }}>Sanity er ikke koblet til ennå</h1>
        <p>
          Miljøvariabelen <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> mangler. Legg inn
          prosjekt-ID-en fra sanity.io (og <code>NEXT_PUBLIC_SANITY_DATASET</code>) i Vercel eller i{" "}
          <code>.env.local</code>, og bygg siden på nytt.
        </p>
      </main>
    );
  }
  return <NextStudio config={config} />;
}
