"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schema";
import { dataset, projectId } from "./src/sanity/env";

export default defineConfig({
  name: "grunerlokka",
  title: "Grünerløkka-gruppen",
  basePath: "/studio",
  projectId: projectId || "missing-project-id",
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Innhold")
          .items([
            S.documentTypeListItem("meeting").title("Møter"),
            S.documentTypeListItem("post").title("Nyheter"),
            S.documentTypeListItem("timelinePhoto").title("Foto til tidslinjen"),
          ]),
    }),
  ],
});
