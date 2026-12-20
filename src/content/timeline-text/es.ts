/** Timeline texts, keyed by entry id (date-kind). */
const text: Record<string, string> = {
  "1928-01-02-personal":
    "Nace en el distrito de Ota, en Tokio, en una familia dedicada al cultivo de algas.",
  "1930-11-18-parallel":
    "Primera impresión del libro de Makiguchi sobre la pedagogía de la creación de valor. La fecha marca la fundación de la Soka Gakkai.",
  "1941-12-07-parallel": "Japón ataca Pearl Harbor y comienza la guerra del Pacífico.",
  "1943-07-06-parallel":
    "Makiguchi y Toda son detenidos y encarcelados por negarse a someterse a la religión de Estado del régimen militar.",
  "1944-11-18-parallel":
    "Tsunesaburo Makiguchi, primer presidente de la Soka Gakkai, muere en prisión por malos tratos y desnutrición.",
  "1945-05-24-personal": "La casa familiar se incendia tras un bombardeo sobre Tokio.",
  "1945-07-03-parallel": "Josei Toda sale de la prisión en Tokio.",
  "1945-08-parallel":
    "Bombas atómicas sobre Hiroshima (6 de agosto) y Nagasaki (9 de agosto). La guerra termina el 15 de agosto.",
  "1945-10-24-parallel": "Se funda la Organización de las Naciones Unidas (ONU).",
  "1947-05-30-personal":
    "La familia se entera de que su hermano mayor, Kiichi, murió en Birmania (Myanmar).",
  "1947-08-14-personal":
    "Conoce a Josei Toda en una reunión de diálogo. Toda se convierte en su maestro de por vida.",
  "1947-08-24-personal": "Ingresa en la Soka Gakkai y empieza a practicar el budismo Nichiren.",
  "1949-01-03-personal":
    "Empieza a trabajar en la editorial de Toda como editor de una revista juvenil.",
  "1951-05-03-parallel": "Josei Toda se convierte en el segundo presidente de la Soka Gakkai.",
  "1952-05-03-personal": "Se casa con Kaneko Shiraki.",
  "1953-01-02-personal": "Es nombrado responsable de la división de jóvenes.",
  "1957-07-03-personal":
    "Es detenido en Osaka por falsas acusaciones de infringir la ley electoral. Más tarde fue absuelto por completo.",
  "1957-09-08-parallel": "Toda proclama su declaración por la abolición de las armas nucleares.",
  "1958-04-02-parallel": "Fallece Josei Toda.",
  "1960-05-03-personal": "Se convierte en el tercer presidente de la Soka Gakkai, a los 32 años.",
  "1960-10-02-personal":
    "Primer viaje al extranjero: Estados Unidos, Canadá y Brasil, el comienzo de un movimiento mundial.",
  "1961-08-13-parallel": "Se levanta el Muro de Berlín, que dividirá la ciudad durante 28 años.",
  "1961-10-04-personal": "Primer viaje a Europa, con visitas a nueve países.",
  "1962-01-25-personal":
    "Absuelto por el Tribunal de Distrito de Osaka de las acusaciones de 1957.",
  "1962-01-27-personal": "Funda el Instituto de Filosofía Oriental.",
  "1962-10-22-parallel": "Crisis de los misiles de Cuba.",
  "1963-10-18-personal": "Funda la Asociación de Conciertos Min-On.",
  "1964-11-17-personal": "Funda el partido Komeito.",
  "1964-12-02-personal": "Empieza a escribir La revolución humana, en Okinawa.",
  "1968-04-personal": "Abre la primera escuela Soka, de secundaria, en Tokio.",
  "1968-09-08-personal":
    "Propone públicamente normalizar las relaciones diplomáticas entre Japón y China.",
  "1971-04-personal": "Se inaugura la Universidad Soka en Hachioji, Tokio.",
  "1972-05-05-personal":
    "Se reúne con el historiador Arnold Toynbee en Londres. Sus diálogos se convierten en el libro Escoge la vida.",
  "1972-09-29-parallel": "Japón y China normalizan sus relaciones diplomáticas.",
  "1974-05-30-personal": "Primera visita a China.",
  "1974-09-08-personal":
    "Primera visita a la Unión Soviética, donde se reúne con el primer ministro Alekséi Kosyguin.",
  "1974-12-05-personal": "Se reúne con el primer ministro chino Zhou Enlai en Pekín.",
  "1975-01-10-parallel":
    "Jóvenes de la Soka Gakkai entregan a la ONU diez millones de firmas por la abolición de las armas nucleares.",
  "1975-01-26-personal":
    "Se funda la Soka Gakkai Internacional (SGI) en Guam, con miembros de 51 países. Ikeda es su presidente.",
  "1975-05-27-personal":
    "Da una conferencia en la Universidad Estatal de Moscú y recibe su primer doctorado honoris causa.",
  "1978-05-22-personal":
    "Presenta una propuesta de diez puntos sobre desarme nuclear a la primera Sesión Especial de la ONU sobre Desarme.",
  "1979-04-24-personal": "Deja la presidencia de la Soka Gakkai y sigue como presidente de la SGI.",
  "1983-01-25-personal":
    "Se publica la primera de sus propuestas de paz anuales a la ONU. La última llegaría en 2022.",
  "1983-05-12-parallel":
    "La SGI obtiene estatus consultivo como ONG ante el Consejo Económico y Social de la ONU (ECOSOC).",
  "1983-08-08-personal": "Recibe la Medalla de la Paz de las Naciones Unidas.",
  "1983-11-03-personal": "Funda el Museo de Arte Fuji de Tokio.",
  "1984-10-03-personal": "Su hijo Shirohisa fallece a los 29 años.",
  "1987-02-personal": "La Universidad Soka de América inaugura su primer campus, en California.",
  "1989-11-09-parallel": "Cae el Muro de Berlín.",
  "1990-02-11-parallel": "Nelson Mandela sale de prisión en Sudáfrica.",
  "1990-07-27-personal": "Se reúne por primera vez con Mijaíl Gorbachov, en el Kremlin.",
  "1990-10-31-personal": "Se reúne con Nelson Mandela en Tokio, meses después de su liberación.",
  "1993-01-30-personal":
    "Se reúne con la activista por los derechos civiles Rosa Parks en Los Ángeles.",
  "1993-08-06-personal": "Empieza a escribir La nueva revolución humana.",
  "1993-09-24-personal":
    "Funda en Boston el centro hoy conocido como Centro Ikeda para la Paz, el Aprendizaje y el Diálogo.",
  "1995-11-23-parallel": "Se adopta la Carta de la SGI.",
  "1996-02-11-personal":
    "Funda el Instituto Toda para la Paz Global y la Investigación de Políticas, hoy Instituto Toda para la Paz.",
  "1996-06-13-personal":
    "Da una conferencia sobre educación para la ciudadanía global en la Universidad de Columbia, Nueva York.",
  "1998-10-26-parallel":
    "La SGI entrega a la ONU más de 13 millones de firmas por la abolición de las armas nucleares.",
  "2001-05-personal": "La Universidad Soka de América abre su campus en Aliso Viejo, California.",
  "2001-09-11-parallel":
    "Atentados terroristas contra el World Trade Center de Nueva York y el Pentágono.",
  "2005-01-26-parallel": "La SGI celebra su 30.º aniversario, con unos doce millones de miembros.",
  "2005-02-18-personal": "Se reúne en Tokio con Wangari Maathai, premio Nobel de la Paz.",
  "2006-10-07-personal":
    "Recibe su doctorado honoris causa número 200, de la Universidad Normal de Pekín.",
  "2007-09-08-parallel": "La SGI lanza el Decenio de los Pueblos para la Abolición Nuclear.",
  "2009-09-08-personal":
    "Presenta una propuesta de cinco puntos por la solidaridad mundial hacia la abolición nuclear.",
  "2011-03-11-parallel":
    "El gran terremoto y tsunami del este de Japón, y el desastre nuclear de Fukushima.",
  "2013-11-parallel": "Se inaugura en Tokio la Sala del Gran Juramento por el Kosen-rufu.",
  "2018-08-06-personal": "Completa La nueva revolución humana tras 25 años: 30 volúmenes.",
  "2020-03-11-parallel": "La Organización Mundial de la Salud declara la COVID-19 una pandemia.",
  "2021-01-22-parallel":
    "Entra en vigor el Tratado de la ONU sobre la Prohibición de las Armas Nucleares.",
  "2022-04-28-personal":
    "Recibe su distinción académica número 400, de la Universidad Nacional de Chungbuk, en Corea del Sur.",
  "2023-11-15-personal": "Daisaku Ikeda fallece serenamente en su casa de Tokio, a los 95 años.",
  "2023-11-23-parallel":
    "La Soka Gakkai celebra un acto en memoria de Daisaku Ikeda, transmitido a unos mil lugares.",
};

export default text;
