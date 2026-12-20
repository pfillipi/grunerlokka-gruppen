/** Timeline texts, keyed by entry id (date-kind). */
const text: Record<string, string> = {
  "1928-01-02-personal": "Föds i stadsdelen Ota i Tokyo, i en familj som odlar sjögräs.",
  "1930-11-18-parallel":
    "Första upplagan av Makiguchis bok om värdeskapande pedagogik. Datumet räknas som Soka Gakkais grundande.",
  "1941-12-07-parallel": "Japan anfaller Pearl Harbor, och kriget i Stilla havet börjar.",
  "1943-07-06-parallel":
    "Makiguchi och Toda grips och fängslas för att de vägrar underkasta sig militärregimens statsreligion.",
  "1944-11-18-parallel":
    "Tsunesaburo Makiguchi, Soka Gakkais förste president, dör i fängelset av misshandel och undernäring.",
  "1945-05-24-personal": "Familjens hem brinner ned efter ett flyganfall mot Tokyo.",
  "1945-07-03-parallel": "Josei Toda släpps ur fängelset i Tokyo.",
  "1945-08-parallel":
    "Atombomberna över Hiroshima (6 augusti) och Nagasaki (9 augusti). Kriget tar slut den 15 augusti.",
  "1945-10-24-parallel": "Förenta nationerna grundas.",
  "1947-05-30-personal":
    "Familjen får beskedet att den äldste brodern, Kiichi, har stupat i Burma (Myanmar).",
  "1947-08-14-personal": "Möter Josei Toda på ett samtalsmöte. Toda blir hans mentor för livet.",
  "1947-08-24-personal": "Går med i Soka Gakkai och börjar utöva Nichirenbuddhism.",
  "1949-01-03-personal": "Börjar arbeta på Todas förlag som redaktör för en pojktidning.",
  "1951-05-03-parallel": "Josei Toda blir Soka Gakkais andre president.",
  "1952-05-03-personal": "Gifter sig med Kaneko Shiraki.",
  "1953-01-02-personal": "Utses till ledare för ungdomsavdelningen.",
  "1957-07-03-personal":
    "Grips i Osaka på falska anklagelser om brott mot vallagen. Han frikänns senare helt.",
  "1957-09-08-parallel": "Toda håller sin deklaration om att avskaffa kärnvapnen.",
  "1958-04-02-parallel": "Josei Toda dör.",
  "1960-05-03-personal": "Blir Soka Gakkais tredje president, 32 år gammal.",
  "1960-10-02-personal":
    "Första utlandsresan, till USA, Kanada och Brasilien – början på en världsomspännande rörelse.",
  "1961-08-13-parallel": "Berlinmuren byggs och delar staden i 28 år.",
  "1961-10-04-personal": "Första resan till Europa, till nio länder.",
  "1962-01-25-personal": "Frikänns av distriktsdomstolen i Osaka från anklagelserna 1957.",
  "1962-01-27-personal": "Grundar Institutet för österländsk filosofi.",
  "1962-10-22-parallel": "Kubakrisen.",
  "1963-10-18-personal": "Grundar konsertföreningen Min-On.",
  "1964-11-17-personal": "Grundar partiet Komeito.",
  "1964-12-02-personal": "Börjar skriva Den mänskliga revolutionen, på Okinawa.",
  "1968-04-personal": "Den första Soka-skolan, en högstadie- och gymnasieskola i Tokyo, öppnar.",
  "1968-09-08-personal":
    "Föreslår offentligt att Japan och Kina normaliserar sina diplomatiska förbindelser.",
  "1971-04-personal": "Soka-universitetet öppnar i Hachioji, Tokyo.",
  "1972-05-05-personal":
    "Möter historikern Arnold Toynbee i London. Samtalen blir boken Välj livet.",
  "1972-09-29-parallel": "Japan och Kina normaliserar sina diplomatiska förbindelser.",
  "1974-05-30-personal": "Första besöket i Kina.",
  "1974-09-08-personal":
    "Första besöket i Sovjetunionen, där han träffar premiärminister Aleksej Kosygin.",
  "1974-12-05-personal": "Träffar Kinas premiärminister Zhou Enlai i Peking.",
  "1975-01-10-parallel":
    "Soka Gakkais ungdomar lämnar tio miljoner namnunderskrifter för kärnvapenavskaffande till FN.",
  "1975-01-26-personal":
    "Soka Gakkai International (SGI) grundas på Guam, med medlemmar från 51 länder. Ikeda blir dess president.",
  "1975-05-27-personal":
    "Föreläser vid Moskvas statliga universitet och får sin första hedersdoktorstitel.",
  "1978-05-22-personal":
    "Lämnar ett tiopunktsförslag om kärnvapennedrustning till FN:s första särskilda session om nedrustning.",
  "1979-04-24-personal":
    "Avgår som president för Soka Gakkai och fortsätter som president för SGI.",
  "1983-01-25-personal":
    "Det första av hans årliga fredsförslag till FN publiceras. Det sista kommer 2022.",
  "1983-05-12-parallel":
    "SGI får rådgivande status som NGO vid FN:s ekonomiska och sociala råd (ECOSOC).",
  "1983-08-08-personal": "Tilldelas Förenta nationernas fredsmedalj.",
  "1983-11-03-personal": "Grundar Tokyo Fuji Art Museum.",
  "1984-10-03-personal": "Sonen Shirohisa dör, 29 år gammal.",
  "1987-02-personal": "Soka University of America inviger sitt första campus, i Kalifornien.",
  "1989-11-09-parallel": "Berlinmuren faller.",
  "1990-02-11-parallel": "Nelson Mandela släpps ur fängelset i Sydafrika.",
  "1990-07-27-personal": "Möter Michail Gorbatjov för första gången, i Kreml.",
  "1990-10-31-personal": "Möter Nelson Mandela i Tokyo, några månader efter frigivningen.",
  "1993-01-30-personal": "Möter medborgarrättspionjären Rosa Parks i Los Angeles.",
  "1993-08-06-personal": "Börjar skriva Den nya mänskliga revolutionen.",
  "1993-09-24-personal":
    "Grundar centret i Boston som i dag heter Ikeda Center for Peace, Learning, and Dialogue.",
  "1995-11-23-parallel": "SGI:s stadga antas.",
  "1996-02-11-personal":
    "Grundar Toda-institutet för global fred och policyforskning, i dag Toda Peace Institute.",
  "1996-06-13-personal":
    "Föreläser om utbildning för globalt medborgarskap vid Columbia University i New York.",
  "1998-10-26-parallel":
    "SGI lämnar över 13 miljoner namnunderskrifter för kärnvapenavskaffande till FN.",
  "2001-05-personal": "Soka University of America öppnar sitt campus i Aliso Viejo, Kalifornien.",
  "2001-09-11-parallel": "Terrorattackerna mot World Trade Center i New York och Pentagon.",
  "2005-01-26-parallel": "SGI firar 30 år, med omkring tolv miljoner medlemmar.",
  "2005-02-18-personal": "Möter fredspristagaren Wangari Maathai i Tokyo.",
  "2006-10-07-personal": "Tilldelas sin 200:e hedersdoktorstitel, av Beijing Normal University.",
  "2007-09-08-parallel": "SGI lanserar Folkets årtionde för avskaffande av kärnvapen.",
  "2009-09-08-personal":
    "Lägger fram ett fempunktsförslag om global solidaritet för att avskaffa kärnvapnen.",
  "2011-03-11-parallel":
    "Den stora jordbävningen och tsunamin i östra Japan, och kärnkraftsolyckan i Fukushima.",
  "2013-11-parallel": "Den stora löftets sal för kosen-rufu invigs i Tokyo.",
  "2018-08-06-personal": "Fullbordar Den nya mänskliga revolutionen efter 25 år – 30 band.",
  "2020-03-11-parallel": "Världshälsoorganisationen förklarar covid-19 som en pandemi.",
  "2021-01-22-parallel": "FN:s konvention om förbud mot kärnvapen träder i kraft.",
  "2022-04-28-personal":
    "Tilldelas sin 400:e akademiska utmärkelse, av Chungbuk National University i Sydkorea.",
  "2023-11-15-personal": "Daisaku Ikeda somnar fridfullt in i sitt hem i Tokyo, 95 år gammal.",
  "2023-11-23-parallel":
    "Soka Gakkai håller en minnesceremoni för Daisaku Ikeda, sänd till omkring 1 000 platser.",
};

export default text;
