# Grünerløkka-gruppen

Nettstedet til Grünerløkka-gruppen: møter, nyheter for medlemmer, en hyllest til Daisaku Ikeda og en tidslinje over livet hans – på tolv språk: norsk, engelsk, portugisisk, spansk, fransk, tysk, italiensk, svensk, japansk, kinesisk (forenklet), koreansk og hindi.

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

Bytt `no` med `en`, `pt`, `es`, `fr`, `de`, `it`, `sv`, `ja`, `zh`, `ko` eller `hi` for de andre språkene. Besøkende som går til `/` sendes til språket nettleseren deres foretrekker.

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

## Faste møter

De faste møtene på SGI-Norges hovedkvarter (Christian Krohgs gate 34) ligger i koden, i `src/content/meetings.ts`, og vises automatisk:

- 1. januar 2027 kl. 15.00: nyttårsgongyo
- hver onsdag kl. 17.30–18.30 fra 13. januar 2027: sjant
- første søndag i hver måned kl. 11.00: kosen-rufu-gongyo

Andre møter legges inn i Sanity Studio som før, og vises sammen med de faste.

## Lyst og mørkt utseende

Fargene følger innstillingen på telefonen eller datamaskinen (dag- eller nattmodus) automatisk. Fargene ligger i `src/app/globals.css`.
