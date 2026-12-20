/** Timeline texts, keyed by entry id (date-kind). */
const text: Record<string, string> = {
  "1928-01-02-personal":
    "Nasce nel quartiere di Ota, a Tokyo, in una famiglia di coltivatori di alghe.",
  "1930-11-18-parallel":
    "Prima edizione del libro di Makiguchi sulla pedagogia della creazione di valore. La data segna la fondazione della Soka Gakkai.",
  "1941-12-07-parallel": "Il Giappone attacca Pearl Harbor: inizia la guerra del Pacifico.",
  "1943-07-06-parallel":
    "Makiguchi e Toda vengono arrestati e incarcerati per essersi rifiutati di sottomettersi alla religione di Stato del regime militare.",
  "1944-11-18-parallel":
    "Tsunesaburo Makiguchi, primo presidente della Soka Gakkai, muore in carcere per maltrattamenti e malnutrizione.",
  "1945-05-24-personal": "La casa di famiglia brucia dopo un bombardamento su Tokyo.",
  "1945-07-03-parallel": "Josei Toda esce di prigione a Tokyo.",
  "1945-08-parallel":
    "Bombardamenti atomici su Hiroshima (6 agosto) e Nagasaki (9 agosto). La guerra finisce il 15 agosto.",
  "1945-10-24-parallel": "Nascono le Nazioni Unite.",
  "1947-05-30-personal":
    "La famiglia viene a sapere che il fratello maggiore, Kiichi, è stato ucciso in Birmania (Myanmar).",
  "1947-08-14-personal":
    "Incontra Josei Toda a una riunione di discussione. Toda diventa il suo maestro per tutta la vita.",
  "1947-08-24-personal": "Entra nella Soka Gakkai e inizia a praticare il Buddismo di Nichiren.",
  "1949-01-03-personal":
    "Inizia a lavorare nella casa editrice di Toda come redattore di una rivista per ragazzi.",
  "1951-05-03-parallel": "Josei Toda diventa il secondo presidente della Soka Gakkai.",
  "1952-05-03-personal": "Sposa Kaneko Shiraki.",
  "1953-01-02-personal": "Viene nominato responsabile della divisione giovani.",
  "1957-07-03-personal":
    "Viene arrestato a Osaka con false accuse di violazione della legge elettorale. Sarà poi assolto con formula piena.",
  "1957-09-08-parallel":
    "Toda pronuncia la sua dichiarazione per l'abolizione delle armi nucleari.",
  "1958-04-02-parallel": "Muore Josei Toda.",
  "1960-05-03-personal": "Diventa il terzo presidente della Soka Gakkai, a 32 anni.",
  "1960-10-02-personal":
    "Primo viaggio all'estero, negli Stati Uniti, in Canada e in Brasile – l'inizio di un movimento mondiale.",
  "1961-08-13-parallel": "Viene costruito il Muro di Berlino, che dividerà la città per 28 anni.",
  "1961-10-04-personal": "Primo viaggio in Europa, in nove paesi.",
  "1962-01-25-personal": "Il tribunale distrettuale di Osaka lo assolve dalle accuse del 1957.",
  "1962-01-27-personal": "Fonda l'Istituto di filosofia orientale.",
  "1962-10-22-parallel": "La crisi dei missili di Cuba.",
  "1963-10-18-personal": "Fonda l'associazione concertistica Min-On.",
  "1964-11-17-personal": "Fonda il partito Komeito.",
  "1964-12-02-personal": "Inizia a scrivere La rivoluzione umana, a Okinawa.",
  "1968-04-personal": "Apre la prima scuola Soka, una scuola media e superiore a Tokyo.",
  "1968-09-08-personal":
    "Propone pubblicamente la normalizzazione dei rapporti diplomatici tra Giappone e Cina.",
  "1971-04-personal": "Apre l'Università Soka a Hachioji, Tokyo.",
  "1972-05-05-personal":
    "Incontra lo storico Arnold Toynbee a Londra. I loro colloqui diventano il libro Dialoghi.",
  "1972-09-29-parallel": "Giappone e Cina normalizzano i rapporti diplomatici.",
  "1974-05-30-personal": "Prima visita in Cina.",
  "1974-09-08-personal":
    "Prima visita in Unione Sovietica, dove incontra il primo ministro Aleksej Kosygin.",
  "1974-12-05-personal": "Incontra il primo ministro cinese Zhou Enlai a Pechino.",
  "1975-01-10-parallel":
    "I giovani della Soka Gakkai consegnano all'ONU dieci milioni di firme per l'abolizione delle armi nucleari.",
  "1975-01-26-personal":
    "Nasce a Guam la Soka Gakkai Internazionale (SGI), con membri di 51 paesi. Ikeda ne diventa presidente.",
  "1975-05-27-personal":
    "Tiene una lezione all'Università statale di Mosca e riceve la sua prima laurea honoris causa.",
  "1978-05-22-personal":
    "Presenta una proposta in dieci punti sul disarmo nucleare alla prima sessione speciale dell'ONU sul disarmo.",
  "1979-04-24-personal": "Lascia la presidenza della Soka Gakkai e resta presidente della SGI.",
  "1983-01-25-personal":
    "Esce la prima delle sue proposte di pace annuali all'ONU. L'ultima seguirà nel 2022.",
  "1983-05-12-parallel":
    "La SGI ottiene lo status consultivo come ONG presso il Consiglio economico e sociale dell'ONU (ECOSOC).",
  "1983-08-08-personal": "Riceve la Medaglia della pace delle Nazioni Unite.",
  "1983-11-03-personal": "Fonda il Tokyo Fuji Art Museum.",
  "1984-10-03-personal": "Muore il figlio Shirohisa, a 29 anni.",
  "1987-02-personal": "La Soka University of America inaugura il suo primo campus, in California.",
  "1989-11-09-parallel": "Cade il Muro di Berlino.",
  "1990-02-11-parallel": "Nelson Mandela viene liberato in Sudafrica.",
  "1990-07-27-personal": "Incontra per la prima volta Michail Gorbačëv, al Cremlino.",
  "1990-10-31-personal": "Incontra Nelson Mandela a Tokyo, pochi mesi dopo la sua liberazione.",
  "1993-01-30-personal": "Incontra Rosa Parks, pioniera dei diritti civili, a Los Angeles.",
  "1993-08-06-personal": "Inizia a scrivere La nuova rivoluzione umana.",
  "1993-09-24-personal":
    "Fonda a Boston il centro oggi chiamato Ikeda Center for Peace, Learning, and Dialogue.",
  "1995-11-23-parallel": "Viene adottata la Carta della SGI.",
  "1996-02-11-personal":
    "Fonda l'Istituto Toda per la pace globale e la ricerca politica, oggi Toda Peace Institute.",
  "1996-06-13-personal":
    "Tiene una lezione sull'educazione alla cittadinanza globale alla Columbia University di New York.",
  "1998-10-26-parallel":
    "La SGI consegna all'ONU oltre 13 milioni di firme per l'abolizione delle armi nucleari.",
  "2001-05-personal": "La Soka University of America apre il campus di Aliso Viejo, in California.",
  "2001-09-11-parallel": "Attacchi terroristici al World Trade Center di New York e al Pentagono.",
  "2005-01-26-parallel":
    "La SGI festeggia il 30° anniversario, con circa dodici milioni di membri.",
  "2005-02-18-personal": "Incontra a Tokyo il premio Nobel per la pace Wangari Maathai.",
  "2006-10-07-personal":
    "Riceve la sua 200ª laurea honoris causa, dall'Università Normale di Pechino.",
  "2007-09-08-parallel":
    "La SGI lancia il Decennio dei popoli per l'abolizione delle armi nucleari.",
  "2009-09-08-personal":
    "Presenta una proposta in cinque punti per una solidarietà mondiale verso l'abolizione delle armi nucleari.",
  "2011-03-11-parallel":
    "Il grande terremoto e tsunami del Giappone orientale e il disastro nucleare di Fukushima.",
  "2013-11-parallel": "Apre a Tokyo la Sala del grande voto per il kosen-rufu.",
  "2018-08-06-personal": "Completa La nuova rivoluzione umana dopo 25 anni – 30 volumi.",
  "2020-03-11-parallel":
    "L'Organizzazione mondiale della sanità dichiara la COVID-19 una pandemia.",
  "2021-01-22-parallel": "Entra in vigore il Trattato ONU sulla proibizione delle armi nucleari.",
  "2022-04-28-personal":
    "Riceve il suo 400° riconoscimento accademico, dall'Università nazionale di Chungbuk, in Corea del Sud.",
  "2023-11-15-personal": "Daisaku Ikeda muore serenamente nella sua casa di Tokyo, a 95 anni.",
  "2023-11-23-parallel":
    "La Soka Gakkai tiene una cerimonia in memoria di Daisaku Ikeda, trasmessa in circa 1.000 sedi.",
};

export default text;
