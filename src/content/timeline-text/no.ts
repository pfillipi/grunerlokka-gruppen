/** Timeline texts, keyed by entry id (date-kind). */
const text: Record<string, string> = {
  "1928-01-02-personal": "Født i Ota bydel i Tokyo, i en familie som dyrket tang.",
  "1930-11-18-parallel":
    "Makiguchis bok om verdiskapende pedagogikk trykkes for første gang. Datoen regnes som Soka Gakkais grunnleggelse.",
  "1941-12-07-parallel": "Japan angriper Pearl Harbor, og krigen i Stillehavet begynner.",
  "1943-07-06-parallel":
    "Makiguchi og Toda arresteres og fengsles for å ha nektet å underkaste seg militærregimets statsreligion.",
  "1944-11-18-parallel":
    "Tsunesaburo Makiguchi, Soka Gakkais første president, dør i fengsel etter mishandling og sult.",
  "1945-05-24-personal": "Familiens hjem brenner ned etter et flyangrep på Tokyo.",
  "1945-07-03-parallel": "Josei Toda løslates fra fengselet i Tokyo.",
  "1945-08-parallel":
    "Atombombene over Hiroshima (6. august) og Nagasaki (9. august). Krigen ender 15. august.",
  "1945-10-24-parallel": "De forente nasjoner (FN) opprettes.",
  "1947-05-30-personal":
    "Familien får vite at den eldste broren, Kiichi, har falt i Burma (Myanmar).",
  "1947-08-14-personal": "Møter Josei Toda på et samtalemøte. Toda blir hans mentor for livet.",
  "1947-08-24-personal": "Blir medlem av Soka Gakkai og begynner å praktisere Nichiren-buddhismen.",
  "1949-01-03-personal": "Begynner i Todas forlag som redaktør for et magasin for gutter.",
  "1951-05-03-parallel": "Josei Toda blir Soka Gakkais andre president.",
  "1952-05-03-personal": "Gifter seg med Kaneko Shiraki.",
  "1953-01-02-personal": "Blir leder for ungdomsavdelingen.",
  "1957-07-03-personal":
    "Arrestert i Osaka på falske anklager om brudd på valgloven. Han ble senere frifunnet fullt ut.",
  "1957-09-08-parallel": "Toda legger fram sin erklæring om avskaffelse av atomvåpen.",
  "1958-04-02-parallel": "Josei Toda dør.",
  "1960-05-03-personal": "Blir Soka Gakkais tredje president, 32 år gammel.",
  "1960-10-02-personal":
    "Første utenlandsreise: USA, Canada og Brasil – starten på en verdensomspennende bevegelse.",
  "1961-08-13-parallel": "Berlinmuren bygges og deler byen i 28 år.",
  "1961-10-04-personal": "Første reise til Europa, med besøk i ni land.",
  "1962-01-25-personal": "Frifunnet i Osaka tingrett for anklagene fra 1957.",
  "1962-01-27-personal": "Grunnlegger Institute of Oriental Philosophy.",
  "1962-10-22-parallel": "Cubakrisen.",
  "1963-10-18-personal": "Grunnlegger konsertforeningen Min-On.",
  "1964-11-17-personal": "Grunnlegger partiet Komeito.",
  "1964-12-02-personal": "Begynner å skrive Den menneskelige revolusjon, på Okinawa.",
  "1968-04-personal":
    "Den første Soka-skolen, en ungdomsskole og videregående skole i Tokyo, åpner.",
  "1968-09-08-personal":
    "Foreslår offentlig at Japan og Kina normaliserer de diplomatiske forbindelsene.",
  "1971-04-personal": "Soka-universitetet åpner i Hachioji i Tokyo.",
  "1972-05-05-personal":
    "Møter historikeren Arnold Toynbee i London. Samtalene deres blir boken Choose Life.",
  "1972-09-29-parallel": "Japan og Kina normaliserer de diplomatiske forbindelsene.",
  "1974-05-30-personal": "Første besøk i Kina.",
  "1974-09-08-personal":
    "Første besøk i Sovjetunionen, der han møter statsminister Aleksej Kosygin.",
  "1974-12-05-personal": "Møter Kinas statsminister Zhou Enlai i Beijing.",
  "1975-01-10-parallel":
    "Ungdom i Soka Gakkai overleverer ti millioner underskrifter for avskaffelse av atomvåpen til FN.",
  "1975-01-26-personal":
    "Soka Gakkai International (SGI) grunnlegges på Guam med deltakere fra 51 land. Ikeda blir president.",
  "1975-05-27-personal":
    "Holder foredrag ved Moskva statsuniversitet og mottar sin første æresdoktorgrad.",
  "1978-05-22-personal":
    "Legger fram et tipunkts forslag om atomnedrustning for FNs første spesialsesjon om nedrustning.",
  "1979-04-24-personal": "Trer av som president i Soka Gakkai, men fortsetter som president i SGI.",
  "1983-01-25-personal":
    "Det første av de årlige fredsforslagene til FN publiseres. Det siste kommer i 2022.",
  "1983-05-12-parallel":
    "SGI får konsultativ status som frivillig organisasjon i FNs økonomiske og sosiale råd (ECOSOC).",
  "1983-08-08-personal": "Mottar FNs fredsmedalje.",
  "1983-11-03-personal": "Grunnlegger Tokyo Fuji kunstmuseum.",
  "1984-10-03-personal": "Sønnen Shirohisa dør, 29 år gammel.",
  "1987-02-personal": "Soka University of America innvier sitt første campus, i California.",
  "1989-11-09-parallel": "Berlinmuren faller.",
  "1990-02-11-parallel": "Nelson Mandela løslates fra fengsel i Sør-Afrika.",
  "1990-07-27-personal": "Møter Mikhail Gorbatsjov i Kreml for første gang.",
  "1990-10-31-personal": "Møter Nelson Mandela i Tokyo, kort tid etter at Mandela ble løslatt.",
  "1993-01-30-personal": "Møter borgerrettighetsforkjemperen Rosa Parks i Los Angeles.",
  "1993-08-06-personal": "Begynner å skrive Den nye menneskelige revolusjon.",
  "1993-09-24-personal":
    "Grunnlegger senteret i Boston som i dag heter Ikeda Center for Peace, Learning, and Dialogue.",
  "1995-11-23-parallel": "SGIs charter vedtas.",
  "1996-02-11-personal":
    "Grunnlegger Toda-instituttet for global fred og politikkforskning, i dag Toda Peace Institute.",
  "1996-06-13-personal":
    "Holder foredrag om utdanning til verdensborgerskap ved Columbia University i New York.",
  "1998-10-26-parallel":
    "SGI overleverer over 13 millioner underskrifter for avskaffelse av atomvåpen til FN.",
  "2001-05-personal": "Soka University of America åpner sitt campus i Aliso Viejo i California.",
  "2001-09-11-parallel": "Terrorangrepene mot World Trade Center i New York og Pentagon.",
  "2005-01-26-parallel": "SGI feirer 30 år, med rundt tolv millioner medlemmer.",
  "2005-02-18-personal": "Møter fredsprisvinneren Wangari Maathai i Tokyo.",
  "2006-10-07-personal": "Mottar sin 200. æresdoktorgrad, fra Beijing Normal University.",
  "2007-09-08-parallel": "SGI starter Folkets tiår for avskaffelse av atomvåpen.",
  "2009-09-08-personal":
    "Legger fram et forslag i fem punkter for global solidaritet mot atomvåpen.",
  "2011-03-11-parallel":
    "Det store jordskjelvet og tsunamien i Øst-Japan, og atomulykken i Fukushima.",
  "2013-11-parallel": "Hall of the Great Vow for Kosen-rufu åpner i Tokyo.",
  "2018-08-06-personal": "Fullfører Den nye menneskelige revolusjon etter 25 år – 30 bind.",
  "2020-03-11-parallel": "Verdens helseorganisasjon erklærer covid-19 som en pandemi.",
  "2021-01-22-parallel": "FN-traktaten om forbud mot atomvåpen trer i kraft.",
  "2022-04-28-personal":
    "Mottar sin 400. akademiske utmerkelse, fra Chungbuk National University i Sør-Korea.",
  "2023-11-15-personal": "Daisaku Ikeda dør fredelig i sitt hjem i Tokyo, 95 år gammel.",
  "2023-11-23-parallel":
    "Soka Gakkai holder minnestund for Daisaku Ikeda, sendt til rundt 1000 steder.",
};

export default text;
