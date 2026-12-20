/** Timeline texts, keyed by entry id (date-kind). */
const text: Record<string, string> = {
  "1928-01-02-personal":
    "Nasce no distrito de Ota, em Tóquio, numa família de cultivadores de algas.",
  "1930-11-18-parallel":
    "Primeira impressão do livro de Makiguchi sobre a pedagogia da criação de valor. A data marca a fundação da Soka Gakkai.",
  "1941-12-07-parallel": "O Japão ataca Pearl Harbor, e começa a guerra no Pacífico.",
  "1943-07-06-parallel":
    "Makiguchi e Toda são presos por se recusarem a se submeter à religião de Estado do regime militar.",
  "1944-11-18-parallel":
    "Tsunesaburo Makiguchi, primeiro presidente da Soka Gakkai, morre na prisão em consequência de maus-tratos e desnutrição.",
  "1945-05-24-personal":
    "A casa da família é destruída por um incêndio após um bombardeio a Tóquio.",
  "1945-07-03-parallel": "Josei Toda é libertado da prisão em Tóquio.",
  "1945-08-parallel":
    "Bombas atômicas sobre Hiroshima (6 de agosto) e Nagasaki (9 de agosto). A guerra termina em 15 de agosto.",
  "1945-10-24-parallel": "É fundada a Organização das Nações Unidas (ONU).",
  "1947-05-30-personal":
    "A família recebe a notícia de que o irmão mais velho, Kiichi, morreu na Birmânia (Mianmar).",
  "1947-08-14-personal":
    "Conhece Josei Toda numa reunião de palestra. Toda se torna seu mestre para toda a vida.",
  "1947-08-24-personal": "Ingressa na Soka Gakkai e começa a praticar o Budismo Nichiren.",
  "1949-01-03-personal":
    "Começa a trabalhar na editora de Toda como editor de uma revista juvenil.",
  "1951-05-03-parallel": "Josei Toda torna-se o segundo presidente da Soka Gakkai.",
  "1952-05-03-personal": "Casa-se com Kaneko Shiraki.",
  "1953-01-02-personal": "É nomeado responsável pela divisão dos jovens.",
  "1957-07-03-personal":
    "É preso em Osaka sob falsas acusações de violar a lei eleitoral. Mais tarde foi totalmente absolvido.",
  "1957-09-08-parallel": "Toda faz sua declaração pela abolição das armas nucleares.",
  "1958-04-02-parallel": "Falece Josei Toda.",
  "1960-05-03-personal": "Torna-se o terceiro presidente da Soka Gakkai, aos 32 anos.",
  "1960-10-02-personal":
    "Primeira viagem ao exterior: Estados Unidos, Canadá e Brasil – o início de um movimento mundial.",
  "1961-08-13-parallel": "É erguido o Muro de Berlim, que dividiria a cidade por 28 anos.",
  "1961-10-04-personal": "Primeira viagem à Europa, visitando nove países.",
  "1962-01-25-personal": "Absolvido pelo Tribunal Distrital de Osaka das acusações de 1957.",
  "1962-01-27-personal": "Funda o Instituto de Filosofia Oriental.",
  "1962-10-22-parallel": "Crise dos mísseis de Cuba.",
  "1963-10-18-personal": "Funda a Associação de Concertos Min-On.",
  "1964-11-17-personal": "Funda o partido Komeito.",
  "1964-12-02-personal": "Começa a escrever Revolução Humana, em Okinawa.",
  "1968-04-personal": "Inaugura-se a primeira escola Soka, de ensino médio, em Tóquio.",
  "1968-09-08-personal":
    "Propõe publicamente a normalização das relações diplomáticas entre o Japão e a China.",
  "1971-04-personal": "A Universidade Soka é inaugurada em Hachioji, Tóquio.",
  "1972-05-05-personal":
    "Encontra o historiador Arnold Toynbee em Londres. Os diálogos dão origem ao livro Escolha a Vida.",
  "1972-09-29-parallel": "Japão e China normalizam as relações diplomáticas.",
  "1974-05-30-personal": "Primeira visita à China.",
  "1974-09-08-personal":
    "Primeira visita à União Soviética, onde se encontra com o primeiro-ministro Alexei Kossiguin.",
  "1974-12-05-personal": "Encontra-se com o primeiro-ministro chinês Zhou Enlai, em Pequim.",
  "1975-01-10-parallel":
    "Jovens da Soka Gakkai entregam à ONU dez milhões de assinaturas pela abolição das armas nucleares.",
  "1975-01-26-personal":
    "A Soka Gakkai Internacional (SGI) é fundada em Guam, com membros de 51 países. Ikeda torna-se seu presidente.",
  "1975-05-27-personal":
    "Faz uma palestra na Universidade Estatal de Moscou e recebe seu primeiro doutorado honoris causa.",
  "1978-05-22-personal":
    "Apresenta uma proposta de dez pontos sobre desarmamento nuclear à primeira Sessão Especial da ONU sobre Desarmamento.",
  "1979-04-24-personal": "Deixa a presidência da Soka Gakkai e continua como presidente da SGI.",
  "1983-01-25-personal":
    "É publicada a primeira de suas propostas de paz anuais à ONU. A última sairia em 2022.",
  "1983-05-12-parallel":
    "A SGI obtém status consultivo como ONG junto ao Conselho Econômico e Social da ONU (ECOSOC).",
  "1983-08-08-personal": "Recebe a Medalha da Paz das Nações Unidas.",
  "1983-11-03-personal": "Funda o Museu de Arte Fuji de Tóquio.",
  "1984-10-03-personal": "Seu filho Shirohisa falece, aos 29 anos.",
  "1987-02-personal": "A Universidade Soka da América inaugura seu primeiro campus, na Califórnia.",
  "1989-11-09-parallel": "Cai o Muro de Berlim.",
  "1990-02-11-parallel": "Nelson Mandela é libertado da prisão na África do Sul.",
  "1990-07-27-personal": "Encontra-se pela primeira vez com Mikhail Gorbachev, no Kremlin.",
  "1990-10-31-personal": "Encontra-se com Nelson Mandela em Tóquio, meses após sua libertação.",
  "1993-01-30-personal": "Encontra-se com a ativista dos direitos civis Rosa Parks em Los Angeles.",
  "1993-08-06-personal": "Começa a escrever Nova Revolução Humana.",
  "1993-09-24-personal":
    "Funda em Boston o centro hoje conhecido como Centro Ikeda para Paz, Aprendizado e Diálogo.",
  "1995-11-23-parallel": "É adotada a Carta da SGI.",
  "1996-02-11-personal":
    "Funda o Instituto Toda para a Paz Global e Pesquisa de Políticas, hoje Instituto Toda para a Paz.",
  "1996-06-13-personal":
    "Faz uma palestra sobre educação para a cidadania global na Universidade Columbia, em Nova York.",
  "1998-10-26-parallel":
    "A SGI entrega à ONU mais de 13 milhões de assinaturas pela abolição das armas nucleares.",
  "2001-05-personal":
    "A Universidade Soka da América inaugura seu campus em Aliso Viejo, Califórnia.",
  "2001-09-11-parallel": "Ataques terroristas ao World Trade Center, em Nova York, e ao Pentágono.",
  "2005-01-26-parallel": "A SGI celebra 30 anos, com cerca de doze milhões de membros.",
  "2005-02-18-personal": "Encontra-se em Tóquio com Wangari Maathai, ganhadora do Nobel da Paz.",
  "2006-10-07-personal":
    "Recebe seu 200º doutorado honoris causa, da Universidade Normal de Pequim.",
  "2007-09-08-parallel": "A SGI lança a Década dos Povos pela Abolição Nuclear.",
  "2009-09-08-personal":
    "Apresenta uma proposta de cinco pontos pela solidariedade global rumo à abolição nuclear.",
  "2011-03-11-parallel":
    "O grande terremoto e tsunami do leste do Japão, e o desastre nuclear de Fukushima.",
  "2013-11-parallel": "É inaugurado em Tóquio o Salão do Grande Juramento pelo Kosen-rufu.",
  "2018-08-06-personal": "Conclui Nova Revolução Humana após 25 anos – 30 volumes.",
  "2020-03-11-parallel": "A Organização Mundial da Saúde declara a COVID-19 uma pandemia.",
  "2021-01-22-parallel": "Entra em vigor o Tratado da ONU sobre a Proibição de Armas Nucleares.",
  "2022-04-28-personal":
    "Recebe sua 400ª distinção acadêmica, da Universidade Nacional de Chungbuk, na Coreia do Sul.",
  "2023-11-15-personal": "Daisaku Ikeda falece serenamente em sua casa, em Tóquio, aos 95 anos.",
  "2023-11-23-parallel":
    "A Soka Gakkai realiza uma cerimônia em memória de Daisaku Ikeda, transmitida para cerca de mil locais.",
};

export default text;
