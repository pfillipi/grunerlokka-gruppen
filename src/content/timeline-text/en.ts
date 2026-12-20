/** Timeline texts, keyed by entry id (date-kind). */
const text: Record<string, string> = {
  "1928-01-02-personal": "Born in Ota Ward, Tokyo, into a family of seaweed farmers.",
  "1930-11-18-parallel":
    "First printing of Makiguchi's book on value-creating pedagogy. The date marks the founding of the Soka Gakkai.",
  "1941-12-07-parallel": "Japan attacks Pearl Harbor, and the war in the Pacific begins.",
  "1943-07-06-parallel":
    "Makiguchi and Toda are arrested and jailed for refusing to submit to the military regime's state religion.",
  "1944-11-18-parallel":
    "Tsunesaburo Makiguchi, the Soka Gakkai's first president, dies in prison of abuse and malnutrition.",
  "1945-05-24-personal": "The family home burns down after an air raid on Tokyo.",
  "1945-07-03-parallel": "Josei Toda is released from prison in Tokyo.",
  "1945-08-parallel":
    "Atomic bombings of Hiroshima (6 August) and Nagasaki (9 August). The war ends on 15 August.",
  "1945-10-24-parallel": "The United Nations is founded.",
  "1947-05-30-personal":
    "The family learns that his eldest brother, Kiichi, was killed in Burma (Myanmar).",
  "1947-08-14-personal":
    "Meets Josei Toda at a discussion meeting. Toda becomes his lifelong mentor.",
  "1947-08-24-personal": "Joins the Soka Gakkai and begins practising Nichiren Buddhism.",
  "1949-01-03-personal": "Starts work at Toda's publishing company as editor of a boys' magazine.",
  "1951-05-03-parallel": "Josei Toda becomes the Soka Gakkai's second president.",
  "1952-05-03-personal": "Marries Kaneko Shiraki.",
  "1953-01-02-personal": "Appointed youth division leader.",
  "1957-07-03-personal":
    "Arrested in Osaka on false charges of breaking election law. He was later fully acquitted.",
  "1957-09-08-parallel":
    "Toda issues his declaration calling for the abolition of nuclear weapons.",
  "1958-04-02-parallel": "Josei Toda dies.",
  "1960-05-03-personal": "Becomes the Soka Gakkai's third president, aged 32.",
  "1960-10-02-personal":
    "First journey abroad, to the USA, Canada and Brazil – the start of a worldwide movement.",
  "1961-08-13-parallel": "The Berlin Wall is built, dividing the city for 28 years.",
  "1961-10-04-personal": "First journey to Europe, visiting nine countries.",
  "1962-01-25-personal": "Acquitted by the Osaka District Court of the 1957 charges.",
  "1962-01-27-personal": "Founds the Institute of Oriental Philosophy.",
  "1962-10-22-parallel": "The Cuban Missile Crisis.",
  "1963-10-18-personal": "Founds the Min-On Concert Association.",
  "1964-11-17-personal": "Founds the Komeito party.",
  "1964-12-02-personal": "Begins writing The Human Revolution, in Okinawa.",
  "1968-04-personal": "The first Soka school, a junior and senior high school in Tokyo, opens.",
  "1968-09-08-personal":
    "Publicly proposes normalising diplomatic relations between Japan and China.",
  "1971-04-personal": "Soka University opens in Hachioji, Tokyo.",
  "1972-05-05-personal":
    "Meets the historian Arnold Toynbee in London. Their talks become the book Choose Life.",
  "1972-09-29-parallel": "Japan and China normalise diplomatic relations.",
  "1974-05-30-personal": "First visit to China.",
  "1974-09-08-personal": "First visit to the Soviet Union, where he meets Premier Alexei Kosygin.",
  "1974-12-05-personal": "Meets Chinese Premier Zhou Enlai in Beijing.",
  "1975-01-10-parallel":
    "Soka Gakkai youth present ten million signatures for nuclear abolition to the UN.",
  "1975-01-26-personal":
    "The Soka Gakkai International (SGI) is founded in Guam, with members from 51 countries. Ikeda becomes its president.",
  "1975-05-27-personal":
    "Lectures at Moscow State University and receives his first honorary doctorate.",
  "1978-05-22-personal":
    "Submits a ten-point proposal on nuclear disarmament to the first UN Special Session on Disarmament.",
  "1979-04-24-personal":
    "Steps down as president of the Soka Gakkai, continuing as president of the SGI.",
  "1983-01-25-personal":
    "The first of his annual peace proposals to the UN is published. The last follows in 2022.",
  "1983-05-12-parallel":
    "The SGI gains consultative status as an NGO with the UN Economic and Social Council (ECOSOC).",
  "1983-08-08-personal": "Receives the United Nations Peace Medal.",
  "1983-11-03-personal": "Founds the Tokyo Fuji Art Museum.",
  "1984-10-03-personal": "His son Shirohisa dies, aged 29.",
  "1987-02-personal": "Soka University of America dedicates its first campus, in California.",
  "1989-11-09-parallel": "The Berlin Wall falls.",
  "1990-02-11-parallel": "Nelson Mandela is released from prison in South Africa.",
  "1990-07-27-personal": "Meets Mikhail Gorbachev for the first time, at the Kremlin.",
  "1990-10-31-personal": "Meets Nelson Mandela in Tokyo, months after Mandela's release.",
  "1993-01-30-personal": "Meets civil rights pioneer Rosa Parks in Los Angeles.",
  "1993-08-06-personal": "Begins writing The New Human Revolution.",
  "1993-09-24-personal":
    "Founds the Boston centre now known as the Ikeda Center for Peace, Learning, and Dialogue.",
  "1995-11-23-parallel": "The SGI Charter is adopted.",
  "1996-02-11-personal":
    "Founds the Toda Institute for Global Peace and Policy Research, now the Toda Peace Institute.",
  "1996-06-13-personal":
    "Lectures on education for global citizenship at Columbia University, New York.",
  "1998-10-26-parallel":
    "The SGI presents over 13 million signatures for nuclear abolition at the UN.",
  "2001-05-personal": "Soka University of America opens its campus in Aliso Viejo, California.",
  "2001-09-11-parallel":
    "Terrorist attacks on the World Trade Center in New York and the Pentagon.",
  "2005-01-26-parallel":
    "The SGI celebrates its 30th anniversary, with some twelve million members.",
  "2005-02-18-personal": "Meets Nobel Peace laureate Wangari Maathai in Tokyo.",
  "2006-10-07-personal": "Receives his 200th honorary doctorate, from Beijing Normal University.",
  "2007-09-08-parallel": "The SGI launches the People's Decade for Nuclear Abolition.",
  "2009-09-08-personal":
    "Issues a five-point proposal for global solidarity towards nuclear abolition.",
  "2011-03-11-parallel":
    "The Great East Japan Earthquake and tsunami, and the Fukushima nuclear disaster.",
  "2013-11-parallel": "The Hall of the Great Vow for Kosen-rufu opens in Tokyo.",
  "2018-08-06-personal": "Completes The New Human Revolution after 25 years – 30 volumes.",
  "2020-03-11-parallel": "The World Health Organization declares COVID-19 a pandemic.",
  "2021-01-22-parallel": "The UN Treaty on the Prohibition of Nuclear Weapons enters into force.",
  "2022-04-28-personal":
    "Receives his 400th academic honour, from Chungbuk National University in South Korea.",
  "2023-11-15-personal": "Daisaku Ikeda dies peacefully at his home in Tokyo, aged 95.",
  "2023-11-23-parallel":
    "The Soka Gakkai holds a memorial service for Daisaku Ikeda, broadcast to some 1,000 venues.",
};

export default text;
