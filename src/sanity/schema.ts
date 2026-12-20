import { defineField, defineType } from "sanity";
import { timeline } from "../content/timeline";
import { localeNames, locales } from "../i18n/config";

const languages = locales.map((id) => ({ id, title: localeNames[id] }));

/** A short text in every language. Norwegian is required; missing translations fall back to English, then Norwegian. */
const localeString = defineType({
  name: "localeString",
  title: "Tekst på flere språk",
  type: "object",
  fieldsets: [
    {
      name: "translations",
      title: "Oversettelser",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: languages.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: "string",
      fieldset: lang.id === "no" ? undefined : "translations",
      validation: lang.id === "no" ? (rule) => rule.required() : undefined,
    }),
  ),
});

/** A longer text in every language. Leave an empty line between paragraphs. */
const localeText = defineType({
  name: "localeText",
  title: "Lengre tekst på flere språk",
  type: "object",
  fieldsets: [
    {
      name: "translations",
      title: "Oversettelser",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: languages.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: "text",
      rows: 6,
      fieldset: lang.id === "no" ? undefined : "translations",
    }),
  ),
});

const meeting = defineType({
  name: "meeting",
  title: "Møte",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Tittel",
      type: "localeString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "kind",
      title: "Type møte",
      type: "string",
      initialValue: "discussion",
      options: {
        list: [
          { title: "Samtalemøte", value: "discussion" },
          { title: "Studiemøte", value: "study" },
          { title: "Sjant", value: "chanting" },
          { title: "Gongyo", value: "gongyo" },
          { title: "Ungdomsmøte", value: "youth" },
          { title: "Annet", value: "other" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "start",
      title: "Starter",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "end", title: "Slutter", type: "datetime" }),
    defineField({ name: "description", title: "Beskrivelse", type: "localeText" }),
    defineField({
      name: "publicVenue",
      title: "Offentlig sted (valgfritt)",
      type: "string",
      description:
        "Fyll ut bare hvis møtet er på et offentlig sted, f.eks. SGI-Norges hovedkvarter eller et bibliotek. La feltet stå tomt for møter i private hjem – da står det «Sted oppgis ved henvendelse».",
    }),
  ],
  orderings: [{ title: "Dato", name: "startAsc", by: [{ field: "start", direction: "asc" }] }],
  preview: {
    select: { title: "title.no", start: "start" },
    prepare: ({ title, start }) => ({
      title,
      subtitle: start
        ? new Date(start).toLocaleString("nb-NO", { dateStyle: "medium", timeStyle: "short" })
        : "",
    }),
  },
});

const post = defineType({
  name: "post",
  title: "Nyhet",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Tittel",
      type: "localeString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Adresse (slug)",
      type: "slug",
      options: { source: "title.no", maxLength: 80 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Publisert",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Ingress",
      type: "localeText",
      description: "Ett eller to setninger. Vises i lister og i Google.",
    }),
    defineField({
      name: "body",
      title: "Tekst",
      type: "localeText",
      description: "La det være en tom linje mellom avsnitt.",
    }),
  ],
  orderings: [
    {
      title: "Nyeste først",
      name: "publishedDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: { select: { title: "title.no", subtitle: "publishedAt" } },
});

/** A photo shown next to one event on the Daisaku Ikeda timeline. */
const timelinePhoto = defineType({
  name: "timelinePhoto",
  title: "Foto til tidslinjen",
  type: "document",
  fields: [
    defineField({
      name: "entry",
      title: "Hendelse",
      type: "string",
      description: "Hvilken hendelse på tidslinjen bildet hører til.",
      options: {
        list: timeline.map((e) => ({ title: `${e.date} – ${e.text.no}`, value: e.id })),
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Bilde",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "alt",
      title: "Bildetekst",
      type: "localeString",
      description: "Beskriv hva bildet viser. Brukes av skjermlesere og Google.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "credit",
      title: "Fotograf / kilde",
      type: "string",
      description:
        "Hvem som eier bildet. Bruk bare bilder dere har lov til å publisere, f.eks. egne bilder eller bilder med tillatelse.",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: "entry", subtitle: "credit", media: "image" } },
});

export const schemaTypes = [localeString, localeText, meeting, post, timelinePhoto];
