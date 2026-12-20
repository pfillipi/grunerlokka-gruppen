/** Timeline texts, keyed by entry id (date-kind). */
const text: Record<string, string> = {
  "1928-01-02-personal": "Geboren im Tokioter Bezirk Ota, in einer Familie von Seetangbauern.",
  "1930-11-18-parallel":
    "Erstausgabe von Makiguchis Buch über die wertschaffende Pädagogik. Das Datum gilt als Gründungstag der Soka Gakkai.",
  "1941-12-07-parallel": "Japan greift Pearl Harbor an, der Pazifikkrieg beginnt.",
  "1943-07-06-parallel":
    "Makiguchi und Toda werden verhaftet, weil sie sich der Staatsreligion des Militärregimes nicht unterwerfen.",
  "1944-11-18-parallel":
    "Tsunesaburo Makiguchi, der erste Präsident der Soka Gakkai, stirbt im Gefängnis an Misshandlung und Unterernährung.",
  "1945-05-24-personal": "Das Elternhaus brennt nach einem Luftangriff auf Tokio nieder.",
  "1945-07-03-parallel": "Josei Toda wird in Tokio aus dem Gefängnis entlassen.",
  "1945-08-parallel":
    "Atombombenabwürfe auf Hiroshima (6. August) und Nagasaki (9. August). Am 15. August endet der Krieg.",
  "1945-10-24-parallel": "Die Vereinten Nationen werden gegründet.",
  "1947-05-30-personal":
    "Die Familie erfährt, dass sein ältester Bruder Kiichi in Birma (Myanmar) gefallen ist.",
  "1947-08-14-personal":
    "Begegnet Josei Toda bei einem Gesprächstreffen. Toda wird sein Mentor fürs Leben.",
  "1947-08-24-personal":
    "Tritt der Soka Gakkai bei und beginnt, den Nichiren-Buddhismus zu praktizieren.",
  "1949-01-03-personal": "Beginnt in Todas Verlag als Redakteur einer Jungenzeitschrift.",
  "1951-05-03-parallel": "Josei Toda wird zweiter Präsident der Soka Gakkai.",
  "1952-05-03-personal": "Heiratet Kaneko Shiraki.",
  "1953-01-02-personal": "Wird Leiter der Jugendabteilung.",
  "1957-07-03-personal":
    "Wird in Osaka unter falschen Vorwürfen von Wahlrechtsverstößen verhaftet. Später wird er vollständig freigesprochen.",
  "1957-09-08-parallel": "Toda veröffentlicht seine Erklärung zur Abschaffung der Atomwaffen.",
  "1958-04-02-parallel": "Josei Toda stirbt.",
  "1960-05-03-personal": "Wird mit 32 Jahren dritter Präsident der Soka Gakkai.",
  "1960-10-02-personal":
    "Erste Auslandsreise, in die USA, nach Kanada und Brasilien – der Beginn einer weltweiten Bewegung.",
  "1961-08-13-parallel": "Die Berliner Mauer wird gebaut und teilt die Stadt für 28 Jahre.",
  "1961-10-04-personal": "Erste Europareise, durch neun Länder.",
  "1962-01-25-personal": "Wird vom Bezirksgericht Osaka von den Vorwürfen von 1957 freigesprochen.",
  "1962-01-27-personal": "Gründet das Institut für Östliche Philosophie.",
  "1962-10-22-parallel": "Die Kubakrise.",
  "1963-10-18-personal": "Gründet die Konzertvereinigung Min-On.",
  "1964-11-17-personal": "Gründet die Partei Komeito.",
  "1964-12-02-personal":
    "Beginnt auf Okinawa mit der Niederschrift von Die menschliche Revolution.",
  "1968-04-personal": "Die erste Soka-Schule, eine Mittel- und Oberschule in Tokio, wird eröffnet.",
  "1968-09-08-personal":
    "Schlägt öffentlich die Normalisierung der diplomatischen Beziehungen zwischen Japan und China vor.",
  "1971-04-personal": "Die Soka-Universität in Hachioji, Tokio, wird eröffnet.",
  "1972-05-05-personal":
    "Trifft den Historiker Arnold Toynbee in London. Aus ihren Gesprächen entsteht das Buch Wähle das Leben.",
  "1972-09-29-parallel": "Japan und China normalisieren ihre diplomatischen Beziehungen.",
  "1974-05-30-personal": "Erster Besuch in China.",
  "1974-09-08-personal":
    "Erster Besuch in der Sowjetunion, wo er Ministerpräsident Alexei Kossygin trifft.",
  "1974-12-05-personal": "Trifft den chinesischen Ministerpräsidenten Zhou Enlai in Peking.",
  "1975-01-10-parallel":
    "Die Jugend der Soka Gakkai überreicht der UNO zehn Millionen Unterschriften für die Abschaffung der Atomwaffen.",
  "1975-01-26-personal":
    "Die Soka Gakkai International (SGI) wird auf Guam gegründet, mit Mitgliedern aus 51 Ländern. Ikeda wird ihr Präsident.",
  "1975-05-27-personal":
    "Hält eine Vorlesung an der Staatlichen Universität Moskau und erhält seine erste Ehrendoktorwürde.",
  "1978-05-22-personal":
    "Reicht der ersten UN-Sondertagung über Abrüstung einen Zehn-Punkte-Vorschlag zur atomaren Abrüstung ein.",
  "1979-04-24-personal": "Tritt als Präsident der Soka Gakkai zurück und bleibt Präsident der SGI.",
  "1983-01-25-personal":
    "Der erste seiner jährlichen Friedensvorschläge an die UNO erscheint. Der letzte folgt 2022.",
  "1983-05-12-parallel":
    "Die SGI erhält beim Wirtschafts- und Sozialrat der UNO (ECOSOC) beratenden Status als NGO.",
  "1983-08-08-personal": "Erhält die Friedensmedaille der Vereinten Nationen.",
  "1983-11-03-personal": "Gründet das Tokyo Fuji Art Museum.",
  "1984-10-03-personal": "Sein Sohn Shirohisa stirbt mit 29 Jahren.",
  "1987-02-personal":
    "Die Soka University of America weiht ihren ersten Campus in Kalifornien ein.",
  "1989-11-09-parallel": "Die Berliner Mauer fällt.",
  "1990-02-11-parallel": "Nelson Mandela wird in Südafrika aus der Haft entlassen.",
  "1990-07-27-personal": "Trifft Michail Gorbatschow zum ersten Mal, im Kreml.",
  "1990-10-31-personal": "Trifft Nelson Mandela in Tokio, wenige Monate nach dessen Freilassung.",
  "1993-01-30-personal": "Trifft die Bürgerrechtspionierin Rosa Parks in Los Angeles.",
  "1993-08-06-personal": "Beginnt mit der Niederschrift von Die neue menschliche Revolution.",
  "1993-09-24-personal":
    "Gründet in Boston das heutige Ikeda Center for Peace, Learning, and Dialogue.",
  "1995-11-23-parallel": "Die SGI-Charta wird verabschiedet.",
  "1996-02-11-personal":
    "Gründet das Toda-Institut für globalen Frieden und Politikforschung, heute Toda Peace Institute.",
  "1996-06-13-personal":
    "Hält an der Columbia University in New York eine Vorlesung über Bildung für Weltbürgerschaft.",
  "1998-10-26-parallel":
    "Die SGI überreicht der UNO über 13 Millionen Unterschriften für die Abschaffung der Atomwaffen.",
  "2001-05-personal":
    "Die Soka University of America eröffnet ihren Campus in Aliso Viejo, Kalifornien.",
  "2001-09-11-parallel": "Terroranschläge auf das World Trade Center in New York und das Pentagon.",
  "2005-01-26-parallel":
    "Die SGI feiert ihr 30-jähriges Bestehen, mit rund zwölf Millionen Mitgliedern.",
  "2005-02-18-personal": "Trifft die Friedensnobelpreisträgerin Wangari Maathai in Tokio.",
  "2006-10-07-personal":
    "Erhält seine 200. Ehrendoktorwürde, von der Pädagogischen Universität Peking.",
  "2007-09-08-parallel": "Die SGI ruft die Volksdekade für die Abschaffung der Atomwaffen aus.",
  "2009-09-08-personal":
    "Legt einen Fünf-Punkte-Vorschlag für weltweite Solidarität zur Abschaffung der Atomwaffen vor.",
  "2011-03-11-parallel":
    "Das große Tōhoku-Erdbeben, der Tsunami und die Atomkatastrophe von Fukushima.",
  "2013-11-parallel": "Die Halle des großen Gelübdes für Kosen-rufu wird in Tokio eröffnet.",
  "2018-08-06-personal": "Vollendet Die neue menschliche Revolution nach 25 Jahren – 30 Bände.",
  "2020-03-11-parallel": "Die Weltgesundheitsorganisation erklärt COVID-19 zur Pandemie.",
  "2021-01-22-parallel": "Der UN-Vertrag über das Verbot von Atomwaffen tritt in Kraft.",
  "2022-04-28-personal":
    "Erhält seine 400. akademische Auszeichnung, von der Chungbuk National University in Südkorea.",
  "2023-11-15-personal": "Daisaku Ikeda stirbt friedlich mit 95 Jahren in seinem Zuhause in Tokio.",
  "2023-11-23-parallel":
    "Die Soka Gakkai hält eine Gedenkfeier für Daisaku Ikeda ab, übertragen an rund 1 000 Orte.",
};

export default text;
