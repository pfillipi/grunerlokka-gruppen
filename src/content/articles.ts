import type { Locale } from "@/i18n/config";
import no from "./articles/no";
import en from "./articles/en";
import pt from "./articles/pt";
import es from "./articles/es";
import fr from "./articles/fr";
import de from "./articles/de";
import it from "./articles/it";
import sv from "./articles/sv";
import ja from "./articles/ja";
import zh from "./articles/zh";
import ko from "./articles/ko";
import hi from "./articles/hi";

/** Pages about the Soka Gakkai, written in our own words. One file per language. */
export const articleSlugs = ["founding-presidents", "makiguchi", "toda"] as const;
export type ArticleSlug = (typeof articleSlugs)[number];

export type Article = {
  /** Short name for menus, e.g. "Josei Toda". */
  menuLabel: string;
  title: string;
  /** Shown under the title and used as the meta description. */
  description: string;
  sections: { heading?: string; paragraphs: string[] }[];
};

export type Articles = Record<ArticleSlug, Article>;

const all: Record<Locale, Articles> = { no, en, pt, es, fr, de, it, sv, ja, zh, ko, hi };

const sokaglobal = "https://www.sokaglobal.org/about-the-soka-gakkai";

/** Facts that are the same in every language: where to read more, and who the page is about. */
export const articleInfo: Record<
  ArticleSlug,
  {
    source: string;
    person?: {
      name: string;
      birthDate: string;
      deathDate: string;
      birthPlace: string;
      wiki: string;
    };
  }
> = {
  "founding-presidents": {
    source: `${sokaglobal}/at-a-glance/legacy-of-the-founding-presidents.html`,
  },
  makiguchi: {
    source: `${sokaglobal}/lives-of-the-founding-presidents/tsunesaburo-makiguchi.html`,
    person: {
      name: "Tsunesaburo Makiguchi",
      birthDate: "1871",
      deathDate: "1944-11-18",
      birthPlace: "Kashiwazaki, Niigata, Japan",
      wiki: "https://en.wikipedia.org/wiki/Tsunesabur%C5%8D_Makiguchi",
    },
  },
  toda: {
    source: `${sokaglobal}/lives-of-the-founding-presidents/josei-toda.html`,
    person: {
      name: "Josei Toda",
      birthDate: "1900-02-11",
      deathDate: "1958-04-02",
      birthPlace: "Ishikawa, Japan",
      wiki: "https://en.wikipedia.org/wiki/J%C5%8Dsei_Toda",
    },
  },
};

export const isArticleSlug = (s: string): s is ArticleSlug =>
  (articleSlugs as readonly string[]).includes(s);

export function getArticle(slug: ArticleSlug, locale: Locale): Article {
  return all[locale][slug];
}
