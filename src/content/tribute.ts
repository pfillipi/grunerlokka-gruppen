import type { Locale } from "@/i18n/config";

export type Tribute = {
  subtitle: string;
  sections: { heading?: string; paragraphs: string[] }[];
};

const no: Tribute = {
  subtitle:
    "Daisaku Ikeda (1928–2023), ærespresident i Soka Gakkai og president i Soka Gakkai International (SGI)",
  sections: [
    {
      paragraphs: [
        "Den 15. november 2023 sovnet Daisaku Ikeda stille inn, 95 år gammel. Medlemmer av Soka Gakkai over hele verden – et buddhistisk fellesskap med over tolv millioner mennesker – minnes ham som sin mentor. Ettertiden vil huske ham som buddhistisk tenker, fredsbygger, pedagog, forfatter og poet: en mann som hele livet trodde på at varig fred begynner i samtalen mellom mennesker.",
      ],
    },
    {
      heading: "En barndom i krigens skygge",
      paragraphs: [
        "Ikeda ble født i Tokyo 2. januar 1928, den femte sønnen i en stor familie som levde av å dyrke tang. Han var sykelig som ung, plaget av tuberkulose, og få trodde han ville bli mer enn tretti år.",
        "Han vokste opp mens militarismen strammet grepet om Japan, og var bare tretten da landet gikk inn i andre verdenskrig. Alle de eldre brødrene hans ble sendt i krigen. Den eldste hadde fortalt ham om hva han hadde sett i Kina – og han kom aldri hjem; han falt i slaget ved Imphal i Myanmar. Da moren fikk dødsbudskapet i 1947, så Ikeda sorgen hennes. Det synet glemte han aldri, og det ble kilden til hans livslange engasjement for fred.",
      ],
    },
    {
      heading: "Møtet med mentoren",
      paragraphs: [
        "Noen måneder etter krigen ble den unge Ikeda med på et lite møte om filosofi i et privathjem. Der møtte han Josei Toda (1900–1958), som underviste i Nichiren-buddhismen – en lære som ga nytt håp til mennesker preget av fattigdom og nederlag. Toda hadde sittet to år i fengsel fordi han nektet å bøye seg for militærregimet. At denne mannen hadde betalt en så høy pris for sin overbevisning, gjorde inntrykk: Ikeda valgte ham som sin mester og lærer for livet, og arbeidet ved hans side for å spre buddhismen i hele Japan.",
        "I 1957, midt i den kalde krigen og bare måneder før sin død, krevde Toda at atomvåpen måtte avskaffes. Ikeda var til stede, og fra den dagen ble kampen mot atomvåpen en av hans hjertesaker.",
      ],
    },
    {
      heading: "Leder for en bevegelse",
      paragraphs: [
        "I mai 1960, bare 32 år gammel, ble Ikeda Soka Gakkais tredje president. Han reiste landet rundt for å oppmuntre medlemmene, ikke minst de unge, og ga bevegelsen et bredere oppdrag: å fremme fred, kultur og utdanning. Under hans ledelse vokste Soka Gakkai i Japan til over åtte millioner husstander.",
        "Samme år la han ut på den første av mange reiser utenlands for å støtte medlemmer i andre land. I 1975 ble Soka Gakkai International grunnlagt som et verdensomspennende fellesskap, med Ikeda som president.",
      ],
    },
    {
      heading: "Ordets kraft",
      paragraphs: [
        "Ikeda skrev livet igjennom. Over 250 av bøkene hans er oversatt til andre språk – buddhistiske kommentarer, essays om mennesker han beundret, dikt og eventyr for barn. Hans store fortelling om Soka Gakkais historie, Den menneskelige revolusjon (12 bind), ble fulgt opp av Den nye menneskelige revolusjon (30 bind). Gjennom hele forfatterskapet går ett ønske igjen: å gi mennesker mot.",
      ],
    },
    {
      heading: "Fred gjennom dialog",
      paragraphs: [
        "Fra 1970-tallet og utover søkte Ikeda samtale med ledende skikkelser innen politikk, vitenskap, kunst og religion. Han arbeidet for bedre forhold mellom Japan og Kina, i overbevisning om at tillit mellom de to landene var avgjørende for stabiliteten i regionen. Under den kalde krigen møtte han ledere i Kina, Sovjetunionen og USA – ikke som politiker, men som privatperson som trodde på menneskelig kontakt over skillelinjene. Blant samtalepartnerne var historikeren Arnold Toynbee og Mikhail Gorbatsjov, og mer enn sytti av dialogene er utgitt som bøker.",
        "Hvert år fra 1983 til 2022 skrev han et fredsforslag til FN, om nedrustning og avskaffelse av atomvåpen, om miljøvern og om menneskerettigheter. I 1983 fikk SGI også konsultativ status som frivillig organisasjon i FNs økonomiske og sosiale råd (ECOSOC).",
      ],
    },
    {
      heading: "Utdanning som skaper verdier",
      paragraphs: [
        "Ikeda grunnla Soka-skolene, bygget på pedagogikken til Soka Gakkais første president, Tsunesaburo Makiguchi (1871–1944). Soka betyr «verdiskapende». I dag omfatter skolesystemet barnehager i fem land, skoler fra barnetrinn til universitet i Japan, skoler i Brasil og Malaysia og et universitet med liberal arts-profil i USA.",
        "Han tok også initiativ til en rekke kulturelle og faglige institusjoner: konsertforeningen Min-On, Tokyo Fuji kunstmuseum, Institute of Oriental Philosophy, Toda Peace Institute og Ikeda Center for Peace, Learning, and Dialogue. I Japan grunnla han dessuten partiet Komeito for å fremme sosial velferd og fred.",
      ],
    },
    {
      heading: "Mennesket Ikeda",
      paragraphs: [
        "Utenfor det offentlige liv var Ikeda en lidenskapelig poet og en dyktig naturfotograf. Han var far til tre sønner, og opplevde sorgen ved å miste en av dem. Med sin kone Kaneko delte han livet i 71 år; han kalte henne sin nærmeste og mest trofaste kampfelle.",
      ],
    },
    {
      heading: "Arven",
      paragraphs: [
        "Daisaku Ikeda etterlater seg en arv som mentor, forfatter, tenker og forkjemper for dialog. Kjernen i alt han sto for, uttrykte han selv i innledningen til Den menneskelige revolusjon: at en indre forvandling i ett eneste menneske kan forandre et helt folks skjebne – og til slutt hele menneskehetens.",
      ],
    },
  ],
};

const en: Tribute = {
  subtitle:
    "Daisaku Ikeda (1928–2023), Honorary President of the Soka Gakkai and President of the Soka Gakkai International (SGI)",
  sections: [
    {
      paragraphs: [
        "On 15 November 2023, Daisaku Ikeda passed away peacefully at the age of 95. Members of the Soka Gakkai around the world – a Buddhist community of more than twelve million people – remember him as their mentor. He will be remembered as a Buddhist thinker, peacebuilder, educator, writer and poet: a man who believed all his life that lasting peace begins with people talking to one another.",
      ],
    },
    {
      heading: "A childhood in the shadow of war",
      paragraphs: [
        "Ikeda was born in Tokyo on 2 January 1928, the fifth son of a large family that made its living farming seaweed. He was a sickly young man, troubled by tuberculosis, and few expected him to live past thirty.",
        "He grew up as militarism tightened its grip on Japan, and was only thirteen when the country entered the Second World War. All his older brothers were sent to fight. The eldest had told him what he had witnessed in China – and he never came home; he was killed in the Battle of Imphal in Myanmar. When their mother received the news in 1947, Ikeda saw her grief. He never forgot it, and it became the source of his lifelong commitment to peace.",
      ],
    },
    {
      heading: "Meeting his mentor",
      paragraphs: [
        "A few months after the war, the young Ikeda joined a small gathering on philosophy in a private home. There he met Josei Toda (1900–1958), who taught Nichiren Buddhism – a teaching that brought new hope to people worn down by poverty and defeat. Toda had spent two years in prison for refusing to bow to the military regime. That this man had paid such a high price for his convictions made a deep impression: Ikeda chose him as his mentor for life, and worked at his side to spread Buddhism throughout Japan.",
        "In 1957, at the height of the Cold War and only months before his death, Toda called for nuclear weapons to be abolished. Ikeda was there, and from that day the struggle against nuclear weapons became one of the causes closest to his heart.",
      ],
    },
    {
      heading: "Leading a movement",
      paragraphs: [
        "In May 1960, at just 32, Ikeda became the third president of the Soka Gakkai. He travelled the country to encourage members, especially young people, and gave the movement a broader mission: to promote peace, culture and education. Under his leadership the Soka Gakkai in Japan grew to more than eight million households.",
        "That same year he set out on the first of many journeys abroad to support members in other countries. In 1975 the Soka Gakkai International was founded as a worldwide community, with Ikeda as its president.",
      ],
    },
    {
      heading: "The power of words",
      paragraphs: [
        "Ikeda wrote throughout his life. More than 250 of his books have been translated – Buddhist commentaries, essays on people he admired, poetry and stories for children. His great narrative of the Soka Gakkai's history, The Human Revolution (12 volumes), was followed by The New Human Revolution (30 volumes). One wish runs through all his writing: to give people courage.",
      ],
    },
    {
      heading: "Peace through dialogue",
      paragraphs: [
        "From the 1970s onwards, Ikeda sought out conversation with leading figures in politics, science, the arts and religion. He worked for better relations between Japan and China, convinced that trust between the two countries was vital for the stability of the region. During the Cold War he met leaders in China, the Soviet Union and the United States – not as a politician, but as a private citizen who believed in human contact across dividing lines. His partners in dialogue included the historian Arnold Toynbee and Mikhail Gorbachev, and more than seventy of these dialogues have been published as books.",
        "Every year from 1983 to 2022 he wrote a peace proposal to the United Nations, on disarmament and the abolition of nuclear weapons, on environmental protection and on human rights. In 1983 the SGI was also granted consultative status as a non-governmental organisation with the UN Economic and Social Council (ECOSOC).",
      ],
    },
    {
      heading: "Education that creates value",
      paragraphs: [
        "Ikeda founded the Soka schools, built on the educational ideas of the Soka Gakkai's first president, Tsunesaburo Makiguchi (1871–1944). Soka means “value-creating”. Today the system includes kindergartens in five countries, schools from primary to university level in Japan, schools in Brazil and Malaysia, and a liberal arts university in the United States.",
        "He also founded a number of cultural and academic institutions: the Min-On Concert Association, the Tokyo Fuji Art Museum, the Institute of Oriental Philosophy, the Toda Peace Institute and the Ikeda Center for Peace, Learning, and Dialogue. In Japan he also founded the Komeito party to promote social welfare and peace.",
      ],
    },
    {
      heading: "Ikeda the person",
      paragraphs: [
        "Away from public life, Ikeda was a passionate poet and a gifted nature photographer. He was the father of three sons, and knew the grief of losing one of them. He shared 71 years of his life with his wife Kaneko, whom he called his closest and most faithful comrade.",
      ],
    },
    {
      heading: "His legacy",
      paragraphs: [
        "Daisaku Ikeda leaves a legacy as a mentor, writer, thinker and champion of dialogue. He expressed the heart of everything he stood for in the preface to The Human Revolution: that an inner transformation in a single person can change the destiny of a whole nation – and, in the end, of all humankind.",
      ],
    },
  ],
};

const pt: Tribute = {
  subtitle:
    "Daisaku Ikeda (1928–2023), presidente honorário da Soka Gakkai e presidente da Soka Gakkai Internacional (SGI)",
  sections: [
    {
      paragraphs: [
        "Em 15 de novembro de 2023, Daisaku Ikeda faleceu serenamente, aos 95 anos. Membros da Soka Gakkai no mundo inteiro – uma comunidade budista de mais de doze milhões de pessoas – o recordam como seu mestre. Ele ficará na memória como pensador budista, construtor da paz, educador, escritor e poeta: um homem que acreditou a vida toda que a paz duradoura começa no diálogo entre as pessoas.",
      ],
    },
    {
      heading: "Uma infância à sombra da guerra",
      paragraphs: [
        "Ikeda nasceu em Tóquio, em 2 de janeiro de 1928, quinto filho de uma família numerosa que vivia do cultivo de algas marinhas. Foi um jovem de saúde frágil, com tuberculose, e poucos acreditavam que passaria dos trinta anos.",
        "Cresceu enquanto o militarismo apertava o cerco sobre o Japão, e tinha apenas treze anos quando o país entrou na Segunda Guerra Mundial. Todos os seus irmãos mais velhos foram para a guerra. O mais velho havia lhe contado o que viu na China – e nunca voltou; morreu na batalha de Imphal, em Mianmar. Quando a mãe recebeu a notícia, em 1947, Ikeda viu sua dor. Nunca a esqueceu, e ela se tornou a fonte de seu compromisso de toda a vida com a paz.",
      ],
    },
    {
      heading: "O encontro com o mestre",
      paragraphs: [
        "Alguns meses depois da guerra, o jovem Ikeda participou de uma pequena reunião sobre filosofia numa casa particular. Ali conheceu Josei Toda (1900–1958), que ensinava o Budismo Nichiren – um ensinamento que trazia nova esperança a pessoas marcadas pela pobreza e pela derrota. Toda havia passado dois anos na prisão por se recusar a se curvar ao regime militar. Que esse homem tivesse pago um preço tão alto por suas convicções impressionou Ikeda profundamente: ele o escolheu como mestre para a vida toda e trabalhou ao seu lado para difundir o budismo por todo o Japão.",
        "Em 1957, no auge da Guerra Fria e poucos meses antes de morrer, Toda exigiu a abolição das armas nucleares. Ikeda estava presente e, a partir daquele dia, a luta contra as armas nucleares tornou-se uma das causas mais caras ao seu coração.",
      ],
    },
    {
      heading: "À frente de um movimento",
      paragraphs: [
        "Em maio de 1960, com apenas 32 anos, Ikeda tornou-se o terceiro presidente da Soka Gakkai. Percorreu o país para encorajar os membros, sobretudo os jovens, e deu ao movimento uma missão mais ampla: promover a paz, a cultura e a educação. Sob sua liderança, a Soka Gakkai no Japão chegou a mais de oito milhões de famílias.",
        "Naquele mesmo ano, partiu na primeira de muitas viagens ao exterior para apoiar membros de outros países. Em 1975 foi fundada a Soka Gakkai Internacional, uma comunidade mundial, tendo Ikeda como presidente.",
      ],
    },
    {
      heading: "A força das palavras",
      paragraphs: [
        "Ikeda escreveu durante toda a vida. Mais de 250 de seus livros foram traduzidos – comentários budistas, ensaios sobre pessoas que admirava, poemas e histórias para crianças. Sua grande narrativa da história da Soka Gakkai, Revolução Humana (12 volumes), foi seguida por Nova Revolução Humana (30 volumes). Um desejo atravessa toda a sua obra: dar coragem às pessoas.",
      ],
    },
    {
      heading: "Paz por meio do diálogo",
      paragraphs: [
        "A partir dos anos 1970, Ikeda buscou o diálogo com grandes nomes da política, da ciência, das artes e da religião. Trabalhou por melhores relações entre o Japão e a China, convicto de que a confiança entre os dois países era essencial para a estabilidade da região. Durante a Guerra Fria, encontrou-se com líderes da China, da União Soviética e dos Estados Unidos – não como político, mas como cidadão que acreditava no contato humano acima das divisões. Entre seus interlocutores estavam o historiador Arnold Toynbee e Mikhail Gorbachev, e mais de setenta desses diálogos foram publicados em livro.",
        "Todos os anos, de 1983 a 2022, escreveu uma proposta de paz à ONU, sobre desarmamento e abolição das armas nucleares, proteção do meio ambiente e direitos humanos. Em 1983, a SGI também obteve status consultivo como organização não governamental junto ao Conselho Econômico e Social da ONU (ECOSOC).",
      ],
    },
    {
      heading: "Uma educação que cria valor",
      paragraphs: [
        "Ikeda fundou as escolas Soka, baseadas na pedagogia do primeiro presidente da Soka Gakkai, Tsunesaburo Makiguchi (1871–1944). Soka significa “criação de valor”. Hoje o sistema inclui jardins de infância em cinco países, escolas do ensino fundamental à universidade no Japão, escolas no Brasil e na Malásia e uma universidade de artes liberais nos Estados Unidos.",
        "Também fundou diversas instituições culturais e acadêmicas: a Associação de Concertos Min-On, o Museu de Arte Fuji de Tóquio, o Instituto de Filosofia Oriental, o Instituto Toda para a Paz e o Centro Ikeda para Paz, Aprendizado e Diálogo. No Japão, fundou ainda o partido Komeito, para promover o bem-estar social e a paz.",
      ],
    },
    {
      heading: "O ser humano Ikeda",
      paragraphs: [
        "Longe da vida pública, Ikeda era um poeta apaixonado e um talentoso fotógrafo da natureza. Foi pai de três filhos e conheceu a dor de perder um deles. Compartilhou 71 anos de vida com sua esposa, Kaneko, a quem chamava de sua companheira de luta mais próxima e mais fiel.",
      ],
    },
    {
      heading: "O legado",
      paragraphs: [
        "Daisaku Ikeda deixa um legado como mestre, escritor, pensador e defensor do diálogo. Ele mesmo expressou a essência de tudo o que defendia no prefácio de Revolução Humana: uma transformação interior em uma única pessoa pode mudar o destino de toda uma nação – e, por fim, de toda a humanidade.",
      ],
    },
  ],
};

const ja: Tribute = {
  subtitle: "池田大作（1928–2023）創価学会名誉会長、創価学会インタナショナル（SGI）会長",
  sections: [
    {
      paragraphs: [
        "2023年11月15日、池田大作は95歳で安らかに逝去しました。世界1200万人を超える仏教の共同体である創価学会のメンバーは、師匠として池田大作をしのんでいます。仏法の思想家、平和の建設者、教育者、作家、そして詩人として――生涯をかけて、永続的な平和は人と人との対話から始まると信じた人として、その名は語り継がれていくでしょう。",
      ],
    },
    {
      heading: "戦争の影の中の少年時代",
      paragraphs: [
        "池田は1928年1月2日、海苔の製造を営む大家族の五男として東京に生まれました。若い頃は結核に苦しみ、30歳まで生きられないと言われるほど病弱でした。",
        "軍国主義が日本を覆っていく中で育ち、日本が第二次世界大戦に突入したのはわずか13歳の時でした。兄たちは皆、戦地へ送られました。中国で目にしたことを語ってくれた長兄は、ミャンマーのインパール作戦で戦死し、帰ることはありませんでした。1947年にその知らせを受けた母の悲しみを、池田は生涯忘れませんでした。それが、平和への生涯にわたる献身の原点となりました。",
      ],
    },
    {
      heading: "師との出会い",
      paragraphs: [
        "終戦から数か月後、青年池田はある家で開かれた哲学の小さな集いに参加しました。そこで出会ったのが、日蓮仏法を説いていた戸田城聖（1900–1958）です。その教えは、貧困と敗戦に打ちひしがれた人々に新たな希望を与えていました。戸田は軍部政府に屈しなかったために2年間投獄されていました。信念のためにそれほどの代償を払った人物であることに深く感銘を受け、池田は戸田を生涯の師と定め、そのそばで日本中に仏法を広めるために働きました。",
        "冷戦のさなかの1957年、逝去のわずか数か月前に、戸田は核兵器の廃絶を訴えました。その場にいた池田にとって、この日から核兵器との闘いは最も大切な使命の一つとなりました。",
      ],
    },
    {
      heading: "運動の先頭に立って",
      paragraphs: [
        "1960年5月、32歳の若さで池田は創価学会第三代会長に就任しました。全国を回ってメンバー、とりわけ青年を励まし、平和・文化・教育の推進という、より広い使命を運動に与えました。その指導のもと、日本の創価学会は800万世帯を超えるまでに発展しました。",
        "同じ年、海外のメンバーを支えるため、数多くの海外訪問の最初の旅に出発しました。1975年には世界的な連帯として創価学会インタナショナルが発足し、池田が会長に就任しました。",
      ],
    },
    {
      heading: "言葉の力",
      paragraphs: [
        "池田は生涯を通じて書き続けました。仏法の講義、敬愛する人々についての随筆、詩、子どものための童話など、250点を超える著作が各国語に翻訳されています。創価学会の歴史をつづった小説『人間革命』（全12巻）に続き、『新・人間革命』（全30巻）を著しました。その著作のすべてを貫いているのは、人々に勇気を送りたいという願いです。",
      ],
    },
    {
      heading: "対話による平和",
      paragraphs: [
        "1970年代以降、池田は政治、科学、芸術、宗教など各界の指導者との対話を重ねました。日中両国の信頼こそ地域の安定の礎であると確信し、日中関係の改善に尽力しました。冷戦期には中国、ソ連、アメリカの指導者と会見しました。政治家としてではなく、分断を越えた人間同士の交流を信じる一民間人としてです。対談相手には歴史家アーノルド・トインビーやミハイル・ゴルバチョフ元ソ連大統領らがおり、70点を超える対談集が出版されています。",
        "1983年から2022年まで毎年、軍縮と核兵器廃絶、環境保護、人権をテーマに、国連への平和提言を発表しました。1983年には、SGIが国連経済社会理事会（ECOSOC）の協議資格を持つNGOとして登録されています。",
      ],
    },
    {
      heading: "価値を創造する教育",
      paragraphs: [
        "池田は、創価学会初代会長・牧口常三郎（1871–1944）の教育思想に基づく創価教育の学校を創立しました。「創価」とは「価値創造」を意味します。現在、5か国の幼稚園、日本の小学校から大学まで、ブラジルとマレーシアの学校、そしてアメリカのリベラルアーツ大学があります。",
        "さらに、民主音楽協会（民音）、東京富士美術館、東洋哲学研究所、戸田記念国際平和研究所、池田国際対話センターなど、数多くの文化・学術機関を創立しました。日本では社会福祉と平和の推進のため、公明党も創立しています。",
      ],
    },
    {
      heading: "人間・池田大作",
      paragraphs: [
        "公の場を離れれば、池田は情熱的な詩人であり、優れた自然写真家でもありました。三人の息子の父であり、そのうちの一人に先立たれる悲しみも味わいました。妻・香峯子とは71年にわたって人生をともにし、最も身近で誠実な同志と呼んでいました。",
      ],
    },
    {
      heading: "遺したもの",
      paragraphs: [
        "池田大作は、師匠として、作家として、思想家として、そして対話の擁護者として、大きな遺産を残しました。そのすべての核心は、『人間革命』の冒頭に自ら記した言葉に表れています。一人の人間における内面の変革が、やがて一国の宿命をも転換し、さらに全人類の宿命の転換をも可能にする――という確信です。",
      ],
    },
  ],
};

const es: Tribute = {
  subtitle:
    "Daisaku Ikeda (1928–2023), presidente honorario de la Soka Gakkai y presidente de la Soka Gakkai Internacional (SGI)",
  sections: [
    {
      paragraphs: [
        "El 15 de noviembre de 2023, Daisaku Ikeda falleció serenamente a los 95 años. Los miembros de la Soka Gakkai en todo el mundo –una comunidad budista de más de doce millones de personas– lo recuerdan como su maestro. Se le recordará como pensador budista, constructor de paz, educador, escritor y poeta: un hombre que creyó toda su vida que la paz duradera empieza en el diálogo entre las personas.",
      ],
    },
    {
      heading: "Una infancia a la sombra de la guerra",
      paragraphs: [
        "Ikeda nació en Tokio el 2 de enero de 1928, quinto hijo de una familia numerosa que vivía del cultivo de algas marinas. Fue un joven enfermizo, afectado por la tuberculosis, y pocos creían que llegaría a los treinta años.",
        "Creció mientras el militarismo se apoderaba de Japón, y tenía solo trece años cuando el país entró en la Segunda Guerra Mundial. Todos sus hermanos mayores fueron enviados al frente. El mayor le había contado lo que vio en China, y nunca regresó: murió en la batalla de Imphal, en Myanmar. Cuando su madre recibió la noticia en 1947, Ikeda vio su dolor. Nunca lo olvidó, y se convirtió en el origen de su compromiso de por vida con la paz.",
      ],
    },
    {
      heading: "El encuentro con su maestro",
      paragraphs: [
        "Pocos meses después de la guerra, el joven Ikeda asistió a una pequeña reunión sobre filosofía en una casa particular. Allí conoció a Josei Toda (1900–1958), que enseñaba el budismo Nichiren, una enseñanza que daba nueva esperanza a personas golpeadas por la pobreza y la derrota. Toda había pasado dos años en prisión por negarse a someterse al régimen militar. Que aquel hombre hubiera pagado un precio tan alto por sus convicciones le impresionó profundamente: Ikeda lo eligió como maestro para toda la vida y trabajó a su lado para difundir el budismo por todo Japón.",
        "En 1957, en plena Guerra Fría y pocos meses antes de morir, Toda exigió la abolición de las armas nucleares. Ikeda estaba presente y, desde ese día, la lucha contra las armas nucleares se convirtió en una de las causas más cercanas a su corazón.",
      ],
    },
    {
      heading: "Al frente de un movimiento",
      paragraphs: [
        "En mayo de 1960, con solo 32 años, Ikeda se convirtió en el tercer presidente de la Soka Gakkai. Recorrió el país para alentar a los miembros, sobre todo a los jóvenes, y dio al movimiento una misión más amplia: promover la paz, la cultura y la educación. Bajo su liderazgo, la Soka Gakkai en Japón superó los ocho millones de hogares.",
        "Ese mismo año emprendió el primero de muchos viajes al extranjero para apoyar a los miembros de otros países. En 1975 se fundó la Soka Gakkai Internacional como una comunidad mundial, con Ikeda como presidente.",
      ],
    },
    {
      heading: "La fuerza de la palabra",
      paragraphs: [
        "Ikeda escribió durante toda su vida. Más de 250 de sus libros se han traducido: comentarios budistas, ensayos sobre personas que admiraba, poesía y cuentos para niños. Su gran relato de la historia de la Soka Gakkai, La revolución humana (12 volúmenes), continuó con La nueva revolución humana (30 volúmenes). Un mismo deseo atraviesa toda su obra: dar valor a las personas.",
      ],
    },
    {
      heading: "La paz a través del diálogo",
      paragraphs: [
        "A partir de los años setenta, Ikeda buscó el diálogo con figuras destacadas de la política, la ciencia, el arte y la religión. Trabajó por mejorar las relaciones entre Japón y China, convencido de que la confianza entre ambos países era esencial para la estabilidad de la región. Durante la Guerra Fría se reunió con líderes de China, la Unión Soviética y Estados Unidos, no como político, sino como ciudadano que creía en el contacto humano por encima de las divisiones. Entre sus interlocutores estuvieron el historiador Arnold Toynbee y Mijaíl Gorbachov, y más de setenta de esos diálogos se han publicado como libros.",
        "Cada año, de 1983 a 2022, escribió una propuesta de paz a las Naciones Unidas, sobre desarme y abolición de las armas nucleares, protección del medio ambiente y derechos humanos. En 1983 la SGI obtuvo además el estatus consultivo como organización no gubernamental ante el Consejo Económico y Social de la ONU (ECOSOC).",
      ],
    },
    {
      heading: "Una educación que crea valor",
      paragraphs: [
        "Ikeda fundó las escuelas Soka, basadas en la pedagogía del primer presidente de la Soka Gakkai, Tsunesaburo Makiguchi (1871–1944). Soka significa “creación de valor”. Hoy el sistema incluye jardines de infancia en cinco países, escuelas desde primaria hasta la universidad en Japón, escuelas en Brasil y Malasia, y una universidad de artes liberales en Estados Unidos.",
        "También fundó varias instituciones culturales y académicas: la Asociación de Conciertos Min-On, el Museo de Arte Fuji de Tokio, el Instituto de Filosofía Oriental, el Instituto Toda para la Paz y el Centro Ikeda para la Paz, el Aprendizaje y el Diálogo. En Japón fundó además el partido Komeito para promover el bienestar social y la paz.",
      ],
    },
    {
      heading: "Ikeda, el ser humano",
      paragraphs: [
        "Lejos de la vida pública, Ikeda era un poeta apasionado y un talentoso fotógrafo de la naturaleza. Fue padre de tres hijos y conoció el dolor de perder a uno de ellos. Compartió 71 años de su vida con su esposa, Kaneko, a quien llamaba su compañera de lucha más cercana y fiel.",
      ],
    },
    {
      heading: "Su legado",
      paragraphs: [
        "Daisaku Ikeda deja un legado como maestro, escritor, pensador y defensor del diálogo. Él mismo expresó la esencia de todo lo que defendía en el prefacio de La revolución humana: que una transformación interior en una sola persona puede cambiar el destino de toda una nación y, finalmente, el de toda la humanidad.",
      ],
    },
  ],
};

const tributes: Record<Locale, Tribute> = { no, en, pt, ja, es };

export function getTribute(locale: Locale): Tribute {
  return tributes[locale];
}
