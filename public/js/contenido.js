// ====== CONTENIDO DEL JUEGO ======  Podés editar, borrar o agregar lo que quieras.
// t: título · a: otras respuestas válidas · y: año · yt: id del video de YouTube (lo que va después de "v=")
// e: emojis · s: la versión de tu tía · m: [búsqueda de música, palabra que debe aparecer en el resultado]
export const PELIS = [
 {t:'Matrix',a:['The Matrix'],y:1999,yt:'vKQi3bBA1y8',e:'💊🕶️💻🥄',s:'Un muchacho que trabaja en computación toma una pastilla que le da un pelado y le empiezan a doblar las cucharas.',m:['Matrix Clubbed to Death Rob Dougan','clubbed']},
 {t:'Titanic',y:1997,yt:'kVrqfYjkTdQ',e:'🚢🧊💔🚪',s:'Una chica rica conoce a un pibe en un crucero. En la puerta entraban los dos, yo lo dije en el cine.',m:['My Heart Will Go On Titanic Celine Dion','heart']},
 {t:'Jurassic Park',a:['Parque Jurásico'],y:1993,yt:'lc0UehYemQA',e:'🦖🏝️🦟🚙',s:'Un abuelo abre un zoológico sin habilitación municipal y se le escapan los bichos.',m:['Theme from Jurassic Park John Williams','jurassic']},
 {t:'Pulp Fiction',a:['Tiempos violentos'],y:1994,yt:'s7EdQ4FqbhY',e:'🍔💉💼🕺',s:'Dos señores de traje discuten de hamburguesas y buscan una valija. Está toda desordenada, para mí la pasaron mal.',m:['Misirlou Dick Dale Pulp Fiction','misirlou']},
 {t:'Forrest Gump',y:1994,yt:'bLvqoHBptjg',e:'🏃🍫🦐🪑',s:'Un señor le cuenta la vida entera a gente que solo quería tomarse el ómnibus.',m:['Forrest Gump Suite Alan Silvestri','gump']},
 {t:'Batman: El caballero de la noche',a:['El caballero de la noche','The Dark Knight','Batman','El caballero oscuro','Batman el caballero oscuro'],y:2008,yt:'EXeTwQWrcwY',e:'🦇🃏🌃🔥',s:'Un millonario se disfraza de noche y lo vuelve loco un payaso al que no le dan bola.',m:['Why So Serious Hans Zimmer Dark Knight','dark knight']},
 {t:'Interestelar',a:['Interstellar'],y:2014,yt:'zSWdZVtXT7E',e:'🚀🌽🕳️📚',s:'Un padre se va a comprar repuestos al espacio y cuando vuelve la nena es más vieja que él.',m:['Cornfield Chase Interstellar Hans Zimmer','interstellar']},
 {t:'Volver al futuro',a:['Back to the Future','Regreso al futuro'],y:1985,yt:'qvsgGtivCgs',e:'🚗⚡⏰👟',s:'Un gurí se hace amigo de un viejo raro, le presta el auto y casi termina de novio con la madre.',m:['Back to the Future theme Alan Silvestri','future']},
 {t:'El rey león',a:['The Lion King','Rey leon'],y:1994,yt:'4sj1MT05lAA',e:'🦁👑🐗🌅',s:'Es Hamlet pero con un chancho que se tira gases.',m:['Circle of Life Lion King','circle of life']},
 {t:'Toy Story',y:1995,yt:'v-PjgYDrg70',e:'🤠🚀🧸🛏️',s:'Los juguetes hablan cuando te vas. Yo desde ese día saludo a la licuadora.',m:["You've Got a Friend in Me Randy Newman",'friend in me']},
 {t:'Star Wars',a:['La guerra de las galaxias','Star Wars una nueva esperanza','Una nueva esperanza'],y:1977,yt:'1g3_CFmnU7k',e:'⚔️🌌🤖👨‍👦',s:'Un muchacho de campo pelea con un tubo de luz contra un señor asmático que resulta ser pariente.',m:['Star Wars Main Title John Williams','star wars']},
 {t:'Sueño de fuga',a:['The Shawshank Redemption','Cadena perpetua','Sueños de libertad'],y:1994,yt:'NmzuHjWmXOc',e:'🔨🧱🌧️🏖️',s:'Un contador muy prolijo hace un pozo durante veinte años y nadie corre el póster.',m:['Shawshank Redemption Thomas Newman','shawshank']},
 {t:'El club de la pelea',a:['Fight Club'],y:1999,yt:'qtRKdVHc-cE',e:'🥊🧼🤫🏢',s:'Un oficinista con insomnio hace jabón y se pega solo. De eso no puedo hablar.',m:['Where Is My Mind Pixies','where is my mind']},
 {t:'Gladiador',a:['Gladiator'],y:2000,yt:'owK1qxDselE',e:'⚔️🏟️🌾🐅',s:'Echan mal a un empleado con mucha antigüedad y lo arregla en el estadio.',m:['Now We Are Free Gladiator','now we are free']},
 {t:'El señor de los anillos: La comunidad del anillo',a:['El señor de los anillos','The Lord of the Rings','La comunidad del anillo','Lord of the rings'],y:2001,yt:'V75dMMIW2B4',e:'💍🌋🧙‍♂️🦶',s:'Nueve tipos caminan tres horas para devolver una alhaja. Y no llegan.',m:['Concerning Hobbits Howard Shore','hobbits']},
 {t:'Harry Potter y la piedra filosofal',a:['Harry Potter','Harry Potter and the Sorcerers Stone','La piedra filosofal'],y:2001,yt:'VyHV0BRtdxo',e:'⚡🦉🧙🚂',s:'Un nene que duerme abajo de la escalera se va pupilo a un colegio carísimo.',m:["Hedwig's Theme John Williams",'hedwig']},
 {t:'Avengers: Endgame',a:['Avengers','Los vengadores','Vengadores Endgame','Endgame'],y:2019,yt:'TcMBFSGVi1c',e:'🧤💎🫰🛡️',s:'Un grandote violeta chasquea los dedos y le lleva tres horas a todo el gremio arreglarlo.',m:['Portals Avengers Endgame Alan Silvestri','avengers']},
 {t:'Frozen',a:['Frozen una aventura congelada','El reino del hielo'],y:2013,yt:'TbQm5doF_Uc',e:'❄️👸⛄🎤',s:'Una chica se encierra porque le hace frío a todo el mundo. La canción no me la saqué más.',m:['Let It Go Idina Menzel','let it go']},
 {t:'Shrek',y:2001,yt:'CwXOrWvPBPk',e:'🟢🐴🧅👸',s:'Un ogro quería estar tranquilo en su casa y le cae un burro que no para de hablar. Como tu tío.',m:['All Star Smash Mouth','all star']},
 {t:'Buscando a Nemo',a:['Finding Nemo','Nemo'],y:2003,yt:'wZdpNglLbt8',e:'🐠🌊🔍🐢',s:'Un padre cruza el océano con una pescada que se olvida de todo. Llegan igual.',m:['Nemo Egg Thomas Newman','nemo']},
 {t:'Guasón',a:['Joker','El guason'],y:2019,yt:'zAGVQLHvwOY',e:'🤡🪜🚬📺',s:'Un payaso flaquito baila en una escalera. Alguien tendría que haberle preguntado cómo estaba.',m:['Joker Hildur Gudnadottir','joker']},
 {t:'Parásitos',a:['Parasite','Parasitos'],y:2019,yt:'5xH0HfJHsaY',e:'🏠🍑🪳🔪',s:'Una familia entera entra a trabajar en la misma casa sin decir que son parientes. En el sótano había más gente.',m:['Parasite Jung Jae Il Belt of Faith','parasite']},
 {t:'Avatar',y:2009,yt:'5PSNL1qE6VY',e:'🔵🌳🐉🧬',s:'Pocahontas, pero azules y altísimos.',m:['Avatar James Horner Becoming One','avatar']},
 {t:'El resplandor',a:['The Shining'],y:1980,yt:'S014oGZiSdI',e:'🪓🏨❄️👯‍♀️',s:'Un señor agarra un trabajo tranquilo en un hotel para escribir y no escribe nada. Así terminó.',m:['The Shining main title Wendy Carlos','shining']},
 {t:'Tiburón',a:['Jaws'],y:1975,yt:'U1fu_sA7XhE',e:'🦈🏖️🚤🎻',s:'Hay un bicho en la playa y el intendente dice que está todo divino, que no se suspende la temporada.',m:['Jaws Main Title John Williams','jaws']},
 {t:'E.T. el extraterrestre',a:['ET','E.T.','El extraterrestre'],y:1982,yt:'qYAETtIIClk',e:'👽🚲🌕☎️',s:'Un nene esconde en el ropero a uno que solo quería llamar por teléfono.',m:['Flying Theme E.T. John Williams','e.t.']},
 {t:'Alien: El octavo pasajero',a:['Alien','El octavo pasajero'],y:1979,yt:'LjLamj-b0I8',e:'👾🚀🥚🐈',s:'A uno le cae mal la comida en la nave. La que se salva es la que volvió por el gato.',m:['Alien Main Title Jerry Goldsmith','alien']},
 {t:'Terminator 2: El juicio final',a:['Terminator','Terminator 2','El juicio final'],y:1991,yt:'CRRlbK5w8AE',e:'🤖🏍️🕶️👍',s:'Un robot grandote hace de niñero. Lo mejor que le pasó a ese chiquilín.',m:['Terminator 2 Theme Brad Fiedel','terminator']},
 {t:'Mi pobre angelito',a:['Home Alone','Solo en casa'],y:1990,yt:'jEDaVHmw7r4',e:'🏠👦🪤🎄',s:'Se olvidan al nene en casa y el nene casi mata a dos señores con una plancha.',m:['Home Alone Somewhere in My Memory John Williams','home alone']},
 {t:'Los cazafantasmas',a:['Ghostbusters','Cazafantasmas'],y:1984,yt:'6hDkhw5Wkas',e:'👻🚫🚗🧪',s:'Cuatro desempleados ponen una empresa de limpieza rarísima.',m:['Ghostbusters Ray Parker Jr','ghostbusters']},
 {t:'Rocky',y:1976,yt:'3VUblDwa648',e:'🥊🥩🏃🔔',s:'Un muchacho toma huevos crudos, sube una escalera y pierde, pero todos contentos.',m:['Gonna Fly Now Bill Conti Rocky','gonna fly now']},
 {t:'Deadpool',y:2016,yt:'ONHBaC-pfsk',e:'🔴⚔️🦄🌮',s:'Uno de rojo que no se calla ni cuando le pegan. Me hablaba a mí, te juro.',m:['Shoop Salt-N-Pepa','shoop']},
 {t:'Mad Max: Furia en el camino',a:['Mad Max','Mad Max Fury Road','Furia en el camino'],y:2015,yt:'hEJnMQG9ev8',e:'🏜️🚚🔥🎸',s:'Van para un lado, no les gusta y vuelven por el mismo camino. Dos horas. Y uno tocando la guitarra.',m:['Mad Max Fury Road Junkie XL Brothers in Arms','mad max']},
 {t:'La La Land',a:['La ciudad de las estrellas','Ciudad de sueños'],y:2016,yt:'0pdqf4P9MB8',e:'💃🎹🌆💛',s:'Dos que cantan en un embotellamiento se enamoran y después no, por el laburo.',m:['City of Stars La La Land','city of stars']},
 {t:'Whiplash',a:['Whiplash música y obsesión'],y:2014,yt:'7d_jQycdQGo',e:'🥁🩸😡🎷',s:'Un profesor de música que necesitaba vacaciones le tira una silla a un alumno.',m:['Whiplash Hank Levy Caravan','whiplash']},
 {t:'¡Huye!',a:['Get Out','Huye','Déjame salir'],y:2017,yt:'DzfpyUB60YY',e:'☕🥄😨🏡',s:'Un muchacho va a conocer a los suegros y todavía no terminó de arrepentirse.',m:['Sikiliza Kwa Wahenga Michael Abels','sikiliza']},
 {t:'John Wick',a:['Sin control','Otro dia para matar'],y:2014,yt:'2AUmvWm5ZDQ',e:'🐶🔫🚗😠',s:'Le tocan el perro. Con razón.',m:['John Wick Think Marilyn Manson Tyler Bates','killer']},
 {t:'Psicosis',a:['Psycho'],y:1960,yt:'Wz719b9QUqY',e:'🚿🔪🏨👵',s:'Una chica para en un hotel de ruta. Dos estrellas: bien la ducha, regular la madre del dueño.',m:['Psycho The Murder Bernard Herrmann','psycho']},
 {t:'Kill Bill',a:['Kill Bill Vol 1','Kill Bill Volumen 1'],y:2003,yt:'7kSuas6mRpk',e:'👰⚔️💛🩸',s:'Le arruinan el casamiento y hace una lista. Muy organizada la rubia.',m:['Battle Without Honor or Humanity Tomoyasu Hotei','battle without honor']},
 {t:'El origen',a:['Inception','Origen'],y:2010,yt:'YoHD9XEInc0',e:'😴🌀🏙️💭',s:'Un tipo se duerme en un avión y le meten una idea. Yo me dormí también y no me metieron nada.',m:['Time Hans Zimmer Inception','inception']},
 {t:'El padrino',a:['The Godfather','Padrino'],y:1972,yt:'UaVTIH8mujA',e:'🤵🐴🌹🍊',s:'Una familia muy unida, con un negocio de aceite que no termina de cerrar.',m:['Godfather Love Theme Nino Rota','godfather']},
 {t:'El silencio de los inocentes',a:['The Silence of the Lambs','El silencio de los corderos'],y:1991,yt:'W6Mm8Sbe__o',e:'🐑🤫🍷🦋',s:'Una chica del FBI le pide consejo a un doctor muy educado, de buen comer.',m:['Silence of the Lambs Howard Shore','lambs']},
 {t:'Sexto sentido',a:['The Sixth Sense','El sexto sentido'],y:1999,yt:'3-ZP95NF_Wk',e:'👦👻🥶🔴',s:'Un nene ve gente que ya no está. El psicólogo fue el último en enterarse, como siempre.'},
 {t:'The Truman Show',a:['Truman Show','El show de Truman'],y:1998,yt:'dlnmQbPGuls',e:'📺🌅⛵👋',s:'Gran Hermano, pero al pobre no le avisaron.',m:['Truman Sleeps Philip Glass','truman']},
 {t:'El gran hotel Budapest',a:['The Grand Budapest Hotel','Gran hotel Budapest'],y:2014,yt:'1Fg5iWmQjwk',e:'🏨🎀🖼️🧁',s:'El conserje de un hotel rosado se lleva un cuadro de una viejita. Todo en el medio de la pantalla, prolijísimo.',m:['Grand Budapest Hotel Alexandre Desplat','budapest']},
 {t:'Chicas pesadas',a:['Mean Girls'],y:2004,yt:'oDU84nmSDZY',e:'💅📖🎀🚌',s:'Una nena criada en África descubre que la secundaria es más peligrosa. Los miércoles van de rosado.'},
 {t:'¿Qué pasó ayer?',a:['The Hangover','Resacon en Las Vegas','Que paso ayer'],y:2009,yt:'tcdUhdOlz9M',e:'🐯🎰👶🦷',s:'Se van de despedida, pierden al novio y ganan un tigre.'},
 {t:'Barbie',y:2023,yt:'pBk4NYhWNMM',e:'👱‍♀️💗👠🏖️',s:'Una muñeca descubre los pies planos y al novio le agarra con los caballos.',m:["I'm Just Ken Ryan Gosling",'ken']},
 {t:'Oppenheimer',y:2023,yt:'uYPbbksJxIg',e:'💥🎩⚛️🏜️',s:'Tres horas de señores en una oficina y un ruido fuerte.',m:['Can You Hear the Music Oppenheimer','hear the music']},
 {t:'Duna',a:['Dune'],y:2021,yt:'8g18jFHCLXk',e:'🏜️🪱👁️🥄',s:'Se mudan a un lugar lleno de arena por trabajo. Hay lombrices. Yo ni loca.',m:["Paul's Dream Dune Hans Zimmer",'dune']},
 {t:'Coco',y:2017,yt:'xlnPHQ3TLX8',e:'💀🎸🌼👵',s:'Un nene se cuela en una fiesta de finados por una guitarra. Lloré desde que empezó.',m:['Recuérdame Coco','recu']},
 {t:'Ratatouille',y:2007,yt:'NgsQ8mVkN8w',e:'🐀👨‍🍳🍲🗼',s:'Hay una rata en la cocina y le ponen cinco estrellas. Bromatología, ausente.',m:['Le Festin Camille Ratatouille','festin']},
 {t:'Up: Una aventura de altura',a:['Up','Up una aventura de altura'],y:2009,yt:'ORFWdXl_zJ4',e:'🎈🏠👴🐕',s:'Un viudo prefiere irse volando con casa y todo antes que hablar con la inmobiliaria.',m:['Married Life Michael Giacchino Up','married life']},
 {t:'WALL-E',a:['Wall e','Walle'],y:2008,yt:'CZ1CATNbXg0',e:'🤖🌱🚀💚',s:'Un robot recolector se enamora de una heladera moderna.',m:['Define Dancing Wall-E Thomas Newman','dancing']},
 {t:'Monsters, Inc.',a:['Monsters Inc','Monstruos SA','Monsters'],y:2001,yt:'CGbgaHoapFM',e:'👁️🚪👧😱',s:'Una fábrica de sustos descubre las energías renovables gracias a una nena.',m:['Monsters Inc Randy Newman','monsters']},
 {t:'Stranger Things',y:2016,yt:'b9EkMc79ZSU',e:'🚲🧇👧🔦',s:'Se pierde un nene y la madre compra todas las lucecitas de Navidad del pueblo.',m:['Stranger Things Kyle Dixon Michael Stein','stranger things']},
 {t:'Breaking Bad',y:2008,yt:'HhesaQXLuRY',e:'🧪👨‍🏫🚐💎',s:'Un profesor de química no llega a fin de mes y se pone un emprendimiento en una casa rodante.',m:['Breaking Bad Main Title Theme Dave Porter','breaking bad']},
 {t:'Game of Thrones',a:['Juego de tronos'],y:2011,yt:'KPLWWIOCOOQ',e:'🐉❄️👑🗡️',s:'Un montón de primos peleando por una silla incomodísima. El final, mejor no hablemos.',m:['Game of Thrones Main Title Ramin Djawadi','thrones']},
 {t:'La casa de papel',a:['Money Heist'],y:2017,yt:'3y-6iaveY6c',e:'🎭💶🏦🔴',s:'Unos con nombre de ciudad se encierran a imprimir billetes con un plan que dura cinco temporadas.',m:['My Life Is Going On Cecilia Krull','going on']},
 {t:'El juego del calamar',a:['Squid Game','Juego del calamar'],y:2021,yt:'oqxAJKy0ii4',e:'🦑🟢🔺💀',s:'Gente endeudada juega a la mancha estatua. No recomiendo perder.',m:['Way Back Then Jung Jae Il Squid Game','way back then']},
 {t:'Merlina',a:['Wednesday','Miercoles','Merlina Addams'],y:2022,yt:'Di310WS8zLk',e:'🖤🖐️🎻💃',s:'Una nena de trenzas que no pestañea anda con una mano suelta para todos lados.',m:['Goo Goo Muck The Cramps','goo goo muck']},
 {t:'La sociedad de la nieve',a:['Society of the Snow'],y:2023,yt:'l9tP4M8URhQ',e:'✈️🏔️🏉❄️',s:'Los muchachos del rugby que se salvaron en los Andes. Con esa no se hacen chistes, se aplaude.'},
 {t:'El secreto de sus ojos',y:2009,yt:'hKa8U-8vsfU',e:'👁️📁⚽🚂',s:'Dos empleados judiciales resuelven un caso viejo mirando fotos y una cancha. A la máquina de escribir le falta la A.'},
 {t:'Relatos salvajes',a:['Wild Tales'],y:2014,yt:'CzJM3jYKjAg',e:'✈️🚗💣👰',s:'Seis personas que ese día no tenían paciencia. Entiendo a todas.'},
 {t:'El Eternauta',a:['The Eternaut','Eternauta'],y:2025,yt:'mhR5vqWBJYM',e:'❄️😷♠️🏙️',s:'Nieva en Buenos Aires mientras juegan al truco. Ahí ya tendrían que haber sospechado.'},
];
// Más títulos para que el autocompletar del celular despiste
export const SENUELOS = ['Rápido y furioso','Misión imposible','Indiana Jones','Piratas del Caribe','El conjuro','It','Los Simpson: La película','Friends','The Office','Lost','Dark','Peaky Blinders','Spider-Man','Los increíbles','Intensamente','Moana','Encanto','Nueve reinas','Whisky','Los simuladores','Casados con hijos','El laberinto del fauno','Amélie','Trainspotting','El gran Lebowski','Kung Fu Panda','Madagascar','Crepúsculo','Los juegos del hambre','El diablo viste a la moda','Búsqueda implacable','Top Gun','Náufrago','La máscara','Zoolander','El conde de Montecristo','Black Mirror','The Last of Us','Better Call Saul','House'];

// Escenas para DOBLAJE. desde: segundo en que arranca (el jugador puede correrlo desde el celular)
export const ESCENAS = [
 {t:'El señor de los anillos',n:'Gandalf no deja pasar a nadie',yt:'3bReJswiMGM',desde:55},
 {t:'Cuestión de honor',n:'La verdad y quién puede manejarla',yt:'9FnO3igOkOk',desde:35},
 {t:'Búsqueda implacable',n:'La llamada menos amable del cine',yt:'jZOywn1qArI',desde:6},
 {t:'Jerry Maguire',n:'Gritos por teléfono sobre plata',yt:'FFrag8ll85w',desde:90},
 {t:'Forrest Gump',n:'¡Corré, Forrest!',yt:'bSMxl1V8FSg',desde:30},
 {t:'Batman: El caballero de la noche',n:'El Guasón pregunta por qué tan serio',yt:'TC_gixd1ZP0',desde:50},
 {t:'El Imperio contraataca',n:'Una noticia familiar difícil',yt:'m1q2lgZNc4U',desde:150},
 {t:'El secreto de sus ojos',n:'Un pedacito del tráiler',yt:'hKa8U-8vsfU',desde:40},
 {t:'Relatos salvajes',n:'Un pedacito del tráiler',yt:'CzJM3jYKjAg',desde:20},
 {t:'La sociedad de la nieve',n:'Un pedacito del tráiler',yt:'l9tP4M8URhQ',desde:45},
];

export const FOLEY = [
 ['Titanic','El barco choca contra el iceberg'],['Tiburón','El tiburón se acerca nadando'],['Jurassic Park','El T-Rex camina y tiembla el vaso de agua'],['Star Wars','Pelea de sables láser'],
 ['Psicosis','La escena de la ducha'],['Rocky','Rocky entrenando con la bolsa'],['Rápido y furioso','Dos autos arrancan una picada'],['Los cazafantasmas','Atrapan un fantasma con los rayos'],
 ['El rey león','La estampida de los ñus'],['Mi pobre angelito','El ladrón pisa los adornos y resbala'],['WALL-E','El robot compacta basura'],['Volver al futuro','El auto llega a 140 y desaparece'],
 ['Whiplash','Solo de batería con el profesor gritando'],['E.T.','La bicicleta despega'],['Harry Potter','Partido de escobas voladoras'],['El conjuro','Se abre una puerta y no hay nadie'],
 ['Forrest Gump','Le salen volando los fierros de las piernas'],['Toy Story','Buzz «vuela» y rebota por todo el cuarto'],['Top Gun','Un avión pasa rozando la torre'],['Náufrago','Por fin prende el fuego'],
];

export const ACTORES = [
 ['Ricardo Darín',['Nueve reinas','El hijo de la novia','El secreto de sus ojos','Relatos salvajes','Un cuento chino','Carancho','Elefante blanco','Truman','Luna de Avellaneda','Argentina, 1985','El Eternauta','XXY','La odisea de los giles']],
 ['Leonardo DiCaprio',['Titanic','El origen','El renacido','El lobo de Wall Street','La isla siniestra','Los infiltrados','Atrápame si puedes','Romeo + Julieta','El gran Gatsby','Django sin cadenas','Había una vez en Hollywood','No miren arriba']],
 ['Tom Hanks',['Forrest Gump','Náufrago','Toy Story','Rescatando al soldado Ryan','Milagros inesperados','El código Da Vinci','La terminal','Filadelfia','Quisiera ser grande','Apolo 13','Atrápame si puedes','Sully']],
 ['Meryl Streep',['El diablo viste a la moda','Mamma Mia!','Kramer vs. Kramer','La decisión de Sofía','Los puentes de Madison','La dama de hierro','África mía','Las horas','Julie & Julia','No miren arriba','La muerte le sienta bien']],
 ['Brad Pitt',['El club de la pelea','Pecados capitales','Troya','Sr. y Sra. Smith','Bastardos sin gloria','La gran estafa','Doce monos','Guerra mundial Z','Había una vez en Hollywood','Snatch','Tren bala','El curioso caso de Benjamin Button']],
 ['Scarlett Johansson',['Perdidos en Tokio','Lucy','Los vengadores','Her','Historia de un matrimonio','Jojo Rabbit','Match Point','El gran truco','Viuda negra','Bajo la piel','La isla']],
 ['Will Smith',['Hombres de negro','Día de la independencia','En busca de la felicidad','Soy leyenda','Yo, robot','Hitch','Dos policías rebeldes','Ali','Aladdín','Escuadrón suicida','Rey Richard','Siete almas']],
 ['Jim Carrey',['La máscara','Ace Ventura','Mentiroso, mentiroso','The Truman Show','Eterno resplandor de una mente sin recuerdos','Todopoderoso','El Grinch','Tonto y retonto','Sí señor','Sonic','Irene, yo y mi otro yo']],
 ['Guillermo Francella',['El secreto de sus ojos','El clan','Corazón de león','Casados con hijos','El encargado','Mi obra maestra','El robo del siglo','Animal','Homo Argentum','Granizo','Rudo y Cursi']],
 ['Keanu Reeves',['Matrix','John Wick','Máxima velocidad','Constantine','Punto límite','El abogado del diablo','La casa del lago','Toy Story 4','Mi mundo privado','Drácula de Bram Stoker','47 Ronin']],
 ['Penélope Cruz',['Volver','Todo sobre mi madre','Vicky Cristina Barcelona','Vanilla Sky','Dolor y gloria','Madres paralelas','Piratas del Caribe 4','Blow','Jamón, jamón','Abre los ojos','Los abrazos rotos','Todos lo saben']],
 ['Tom Cruise',['Misión imposible','Top Gun','Jerry Maguire','Minority Report','Rain Man','Ojos bien cerrados','Vanilla Sky','El último samurái','La guerra de los mundos','Colateral','Cuestión de honor','Entrevista con el vampiro']],
 ['Emma Stone',['La La Land','Pobres criaturas','Cruella','Historias cruzadas','Birdman','El sorprendente Hombre Araña','Zombieland','La favorita','Se dice de mí','Supercool','Loco y estúpido amor']],
 ['Adam Sandler',['Click','Como si fuera la primera vez','Un papá genial','Son como niños','La mejor de mis bodas','Happy Gilmore','Diamantes en bruto','Hotel Transylvania','El aguador','Misterio a bordo','Locos de ira']],
 ['Morgan Freeman',['Sueño de fuga','Pecados capitales','Todopoderoso','Million Dollar Baby','Batman inicia','Invictus','Conduciendo a Miss Daisy','Lucy','Nada es imposible','Ahora me ves','Antes de partir']],
 ['Natalie Portman',['El cisne negro','V de venganza','Star Wars: Episodio I','El perfecto asesino','Thor','Closer','Jackie','Aniquilación','Amigos con derechos','Tiempo de volver']],
 ['Ryan Reynolds',['Deadpool','La propuesta','Free Guy','Enterrado','Linterna Verde','Detective Pikachu','Alerta roja','El proyecto Adam','Van Wilder','Deadpool y Wolverine']],
 ['Pedro Pascal',['The Last of Us','The Mandalorian','Narcos','Game of Thrones','Mujer Maravilla 1984','Gladiador II','El peso del talento','Kingsman: El círculo dorado','Triple frontera','Los 4 Fantásticos: Primeros pasos']],
 ['Julia Roberts',['Mujer bonita','Un lugar llamado Notting Hill','Erin Brockovich','Comer, rezar, amar','La gran estafa','Novia fugitiva','Closer','Quédate a mi lado','La boda de mi mejor amigo','Extraordinario']],
 ['Samuel L. Jackson',['Pulp Fiction','Los vengadores','Django sin cadenas','Star Wars: Episodio I','Jurassic Park','Serpientes a bordo','El protegido','Los ocho más odiados','Kingsman','Jackie Brown','Duro de matar 3','Los increíbles']],
 ['Margot Robbie',['Barbie','El lobo de Wall Street','Escuadrón suicida','Yo, Tonya','Babylon','Había una vez en Hollywood','Focus','Aves de presa','El escándalo','Amsterdam']],
 ['Robert De Niro',['Taxi Driver','Toro salvaje','El padrino II','Buenos muchachos','Casino','El irlandés','La familia de mi novia','Fuego contra fuego','Cabo de miedo','Pasante de moda','Los intocables','Guasón']],
];

// [título en castellano, dónde, original]
export const TRADUCTOR = [
 ['Mi pobre angelito','Latinoamérica','Home Alone'],['Duro de matar','Latinoamérica','Die Hard'],['Este muerto está muy vivo','España',"Weekend at Bernie's"],['¡Olvídate de mí!','España','Eternal Sunshine of the Spotless Mind'],
 ['¿Qué pasó ayer?','Latinoamérica','The Hangover'],['Perdidos en Tokio','Latinoamérica','Lost in Translation'],['Experto en diversión','Latinoamérica',"Ferris Bueller's Day Off"],['Cadena perpetua','España','The Shawshank Redemption'],
 ['Con faldas y a lo loco','España','Some Like It Hot'],['Tú a Boston y yo a California','España','The Parent Trap'],['La fiera de mi niña','España','Bringing Up Baby'],['¿Y dónde está el piloto?','Latinoamérica','Airplane!'],
 ['El club de los cinco','España','The Breakfast Club'],['Amor sin escalas','Latinoamérica','Up in the Air'],['Ligeramente embarazada','Latinoamérica','Knocked Up'],['Secreto en la montaña','Latinoamérica','Brokeback Mountain'],
 ['Diario de una pasión','Latinoamérica','The Notebook'],['Perros de la calle','Latinoamérica','Reservoir Dogs'],['Supercool','Latinoamérica','Superbad'],['Vaselina','México','Grease'],['Soñando, soñando... triunfé patinando','España','Ice Princess'],['El silencio de los inocentes','Latinoamérica','The Silence of the Lambs'],
];

export const PRENDAS = ['Hablá como superhéroe con la voz ronca','Hablá como narrador de documental de animales','Terminá cada frase con «…o eso creían»','Contestá todo susurrando, como en un velorio','Hablá como doblaje mexicano de los 90','Sos una vieja de telenovela: todo te ofende','Relatá lo que hacés como partido de fútbol','Hablá como robot al que se le acaba la batería','No podés decir «sí» ni «no»','Sos el villano: reíte antes de cada frase','Hablá como tráiler: «En un mundo donde…»','Tratá a todos de usted y pediles autógrafo','Actuá en cámara lenta cada vez que te muevas','Decí todo como si fuera un secreto de Estado'];

export const CHIPS_MUSICA = ['Careless Whisper','Macarena','Baby Shark','Despacito','Eye of the Tiger','Tango','Cumbia','Benny Hill Yakety Sax','Barry White','Ameno Era','Tarantella','My Heart Will Go On'];

export const FRASES = {
 turno:['{j}, a escena.','Le toca a {j}. Bajen el celular.','{j} entra en cuadro.','Luces, cámara, {j}.','Silencio en la sala: juega {j}.'],
 gana:['¡La crítica te ama, {j}!','Cinco estrellas para {j}.','Se paró la sala entera por {j}.','{j}, dale lugar a otro en el póster.'],
 pierde:['Directo a la batea de ofertas, {j}.','Un tomate y medio sobre diez.','{j} pide que saquen su nombre de los créditos.','Escena eliminada. Gracias, {j}.'],
 roba:['{j} se robó la escena.','{j} estaba soplando del fondo y cobró.'],
 castigo:['Uy. {j} leyó los comentarios.','A {j} no le renovaron la temporada.'],
};
export function parecido(a, b) { // compara títulos con tolerancia a tildes, artículos y dedazos
  const n = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\b(el|la|los|las|the|a|un|una)\b/g, ' ').replace(/\s+/g, ' ').trim();
  a = n(a); b = n(b); if (!a || !b) return false; if (a === b) return true;
  const A = a.replace(/ /g, ''), B = b.replace(/ /g, ''); if (A === B) return true; if (Math.min(A.length, B.length) < 4) return false;
  const d = Array.from({ length: B.length + 1 }, (_, i) => i);
  for (let i = 1; i <= A.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= B.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (A[i - 1] !== B[j - 1])); p = t; } }
  return d[B.length] <= Math.floor(B.length / 5);
}
export const acierta = (txt, p) => [p.t, ...(p.a || [])].some(x => parecido(txt, x));
export const TITULOS = [...new Set([...PELIS.map(p => p.t), ...SENUELOS])].sort();
