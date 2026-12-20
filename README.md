# Grünerløkka-gruppen

Nettstedet til Grünerløkka-gruppen: møter, nyheter for medlemmer, en hyllest til Daisaku Ikeda og en tidslinje over livet hans – på norsk, engelsk, portugisisk, japansk og spansk.

Bygget med Next.js 16 (App Router, statisk generert med Cache Components), Tailwind CSS og Sanity som redigeringsverktøy.

## Sider

| Side       | Adresse                       | Innhold fra                             |
| ---------- | ----------------------------- | --------------------------------------- |
| Forside    | `/no`                         | Sanity (møter, nyheter) + tekst i koden |
| Møter      | `/no/meetings`                | Sanity                                  |
| Nyheter    | `/no/news`, `/no/news/<slug>` | Sanity                                  |
| Hyllest    | `/no/ikeda`                   | `src/content/tribute.ts`                |
| Tidslinje  | `/no/ikeda/timeline`          | `src/content/timeline.ts`               |
| Kontakt    | `/no/contact`                 | Skjema som sender e-post via Resend     |
| Personvern | `/no/privacy`                 | `src/i18n/dictionaries.ts`              |
| Redigering | `/studio`                     | Sanity Studio (ikke indeksert)          |

Bytt `no` med `en`, `pt`, `ja` eller `es` for de andre språkene. Besøkende som går til `/` sendes til språket nettleseren deres foretrekker.

## Kom i gang lokalt

```bash
npm install
cp .env.example .env.local
npm run dev
```

Uten Sanity-prosjekt viser siden eksempelinnhold, så du kan se hvordan den ser ut.

## Koble til Sanity

1. Lag et gratis prosjekt på https://www.sanity.io/manage (velg datasett `development` og senere `production`).
2. Legg prosjekt-ID-en i `.env.local` som `NEXT_PUBLIC_SANITY_PROJECT_ID`.
3. Under **API → CORS origins** i Sanity, legg til `http://localhost:3000` og adressen(e) til nettstedet, med «Allow credentials».
4. Åpne `/studio`, logg inn og skriv møter og nyheter. Endringer vises på nettstedet innen 5 minutter.

Bare norsk tekst er påkrevd. Mangler en oversettelse, vises den norske teksten.

## Kontaktskjema

Skjemaet lagrer ingenting selv; det sender en e-post via [Resend](https://resend.com). Opprett et domene i EU-regionen, og sett `RESEND_API_KEY`, `CONTACT_TO_EMAIL` og `CONTACT_FROM_EMAIL`.

## Miljøer

Som i alle prosjektene: `development` → `preview` → `main`, med egne variabler per miljø i Vercel og eget Sanity-datasett. Bare produksjon indekseres av søkemotorer (se `src/app/robots.ts`).

## SEO

- Statisk HTML for alle sider, unik tittel og beskrivelse per side og språk
- `hreflang` og kanoniske adresser, `sitemap.xml` og `robots.txt`
- Strukturerte data (schema.org): Organization, WebSite, Event (møter), Article/NewsArticle og Person (Daisaku Ikeda)
- Delingsbilde (Open Graph) generert per språk
