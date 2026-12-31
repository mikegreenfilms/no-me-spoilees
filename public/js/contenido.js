// ====== CONTENIDO DEL JUEGO ======  Podés editar, borrar o agregar lo que quieras.
// t: título · a: otras respuestas válidas · y: año · yt: id del video de YouTube (lo que va después de "v=")
// c: categorías (la primera manda): accion drama comedia terror fantasia anime disney · serie:1 si es serie
// e: emojis · s: la versión de tu tía · m: [búsqueda de música, palabra que debe aparecer en el resultado]
export const PELIS = [
 {t:'Matrix',a:['The Matrix'],y:1999,yt:'vKQi3bBA1y8',c:'fantasia,accion',e:'💊🕶️💻🥄',s:'Un muchacho que trabaja en computación toma una pastilla que le da un pelado y le empiezan a doblar las cucharas.',m:['Matrix Clubbed to Death Rob Dougan','clubbed']},
 {t:'Titanic',y:1997,yt:'kVrqfYjkTdQ',c:'drama',e:'🚢🧊💔🚪',s:'Una chica rica conoce a un pibe en un crucero. En la puerta entraban los dos, yo lo dije en el cine.',m:['My Heart Will Go On Titanic Celine Dion','heart']},
 {t:'Jurassic Park',a:['Parque Jurásico'],y:1993,yt:'lc0UehYemQA',c:'accion,fantasia',e:'🦖🏝️🦟🚙',s:'Un abuelo abre un zoológico sin habilitación municipal y se le escapan los bichos.',m:['Theme from Jurassic Park John Williams','jurassic']},
 {t:'Pulp Fiction',a:['Tiempos violentos'],y:1994,yt:'s7EdQ4FqbhY',c:'accion,drama',e:'🍔💉💼🕺',s:'Dos señores de traje discuten de hamburguesas y buscan una valija. Está toda desordenada, para mí la pasaron mal.',m:['Misirlou Dick Dale Pulp Fiction','misirlou']},
 {t:'Forrest Gump',y:1994,yt:'bLvqoHBptjg',c:'drama,comedia',e:'🏃🍫🦐🪑',s:'Un señor le cuenta la vida entera a gente que solo quería tomarse el ómnibus.',m:['Forrest Gump Suite Alan Silvestri','gump']},
 {t:'Batman: El caballero de la noche',a:['El caballero de la noche','The Dark Knight','Batman','El caballero oscuro','Batman el caballero oscuro'],y:2008,yt:'EXeTwQWrcwY',c:'accion',e:'🦇🃏🌃🔥',s:'Un millonario se disfraza de noche y lo vuelve loco un payaso al que no le dan bola.',m:['Why So Serious Hans Zimmer Dark Knight','dark knight']},
 {t:'Interestelar',a:['Interstellar'],y:2014,yt:'zSWdZVtXT7E',c:'fantasia,drama',e:'🚀🌽🕳️📚',s:'Un padre se va a comprar repuestos al espacio y cuando vuelve la nena es más vieja que él.',m:['Cornfield Chase Interstellar Hans Zimmer','interstellar']},
 {t:'Volver al futuro',a:['Back to the Future','Regreso al futuro'],y:1985,yt:'qvsgGtivCgs',c:'fantasia,comedia',e:'🚗⚡⏰👟',s:'Un gurí se hace amigo de un viejo raro, le presta el auto y casi termina de novio con la madre.',m:['Back to the Future theme Alan Silvestri','future']},
 {t:'El rey león',a:['The Lion King','Rey leon'],y:1994,yt:'4sj1MT05lAA',c:'disney',e:'🦁👑🐗🌅',s:'Es Hamlet pero con un chancho que se tira gases.',m:['Circle of Life Lion King','circle of life']},
 {t:'Toy Story',y:1995,yt:'v-PjgYDrg70',c:'disney',e:'🤠🚀🧸🛏️',s:'Los juguetes hablan cuando te vas. Yo desde ese día saludo a la licuadora.',m:["You've Got a Friend in Me Randy Newman",'friend in me']},
 {t:'Star Wars',a:['La guerra de las galaxias','Star Wars una nueva esperanza','Una nueva esperanza'],y:1977,yt:'1g3_CFmnU7k',c:'fantasia,accion',e:'⚔️🌌🤖👨‍👦',s:'Un muchacho de campo pelea con un tubo de luz contra un señor asmático que resulta ser pariente.',m:['Star Wars Main Title John Williams','star wars']},
 {t:'Sueño de fuga',a:['The Shawshank Redemption','Cadena perpetua','Sueños de libertad'],y:1994,yt:'NmzuHjWmXOc',c:'drama',e:'🔨🧱🌧️🏖️',s:'Un contador muy prolijo hace un pozo durante veinte años y nadie corre el póster.',m:['Shawshank Redemption Thomas Newman','shawshank']},
 {t:'El club de la pelea',a:['Fight Club'],y:1999,yt:'qtRKdVHc-cE',c:'drama',e:'🥊🧼🤫🏢',s:'Un oficinista con insomnio hace jabón y se pega solo. De eso no puedo hablar.',m:['Where Is My Mind Pixies','where is my mind']},
 {t:'Gladiador',a:['Gladiator'],y:2000,yt:'owK1qxDselE',c:'accion,drama',e:'⚔️🏟️🌾🐅',s:'Echan mal a un empleado con mucha antigüedad y lo arregla en el estadio.',m:['Now We Are Free Gladiator','now we are free']},
 {t:'El señor de los anillos: La comunidad del anillo',a:['El señor de los anillos','The Lord of the Rings','La comunidad del anillo','Lord of the rings'],y:2001,yt:'V75dMMIW2B4',c:'fantasia,accion',e:'💍🌋🧙‍♂️🦶',s:'Nueve tipos caminan tres horas para devolver una alhaja. Y no llegan.',m:['Concerning Hobbits Howard Shore','hobbits']},
 {t:'Harry Potter y la piedra filosofal',a:['Harry Potter','Harry Potter and the Sorcerers Stone','La piedra filosofal'],y:2001,yt:'VyHV0BRtdxo',c:'fantasia',e:'⚡🦉🧙🚂',s:'Un nene que duerme abajo de la escalera se va pupilo a un colegio carísimo.',m:["Hedwig's Theme John Williams",'hedwig']},
 {t:'Avengers: Endgame',a:['Avengers','Los vengadores','Vengadores Endgame','Endgame'],y:2019,yt:'TcMBFSGVi1c',c:'accion,fantasia',e:'🧤💎🫰🛡️',s:'Un grandote violeta chasquea los dedos y le lleva tres horas a todo el gremio arreglarlo.',m:['Portals Avengers Endgame Alan Silvestri','avengers']},
 {t:'Frozen',a:['Frozen una aventura congelada','El reino del hielo'],y:2013,yt:'TbQm5doF_Uc',c:'disney',e:'❄️👸⛄🎤',s:'Una chica se encierra porque le hace frío a todo el mundo. La canción no me la saqué más.',m:['Let It Go Idina Menzel','let it go']},
 {t:'Shrek',y:2001,yt:'CwXOrWvPBPk',c:'anime,comedia',e:'🟢🐴🧅👸',s:'Un ogro quería estar tranquilo en su casa y le cae un burro que no para de hablar. Como tu tío.',m:['All Star Smash Mouth','all star']},
 {t:'Buscando a Nemo',a:['Finding Nemo','Nemo'],y:2003,yt:'wZdpNglLbt8',c:'disney',e:'🐠🌊🔍🐢',s:'Un padre cruza el océano con una pescada que se olvida de todo. Llegan igual.',m:['Nemo Egg Thomas Newman','nemo']},
 {t:'Guasón',a:['Joker','El guason'],y:2019,yt:'zAGVQLHvwOY',c:'drama',e:'🤡🪜🚬📺',s:'Un payaso flaquito baila en una escalera. Alguien tendría que haberle preguntado cómo estaba.',m:['Joker Hildur Gudnadottir','joker']},
 {t:'Parásitos',a:['Parasite','Parasitos'],y:2019,yt:'5xH0HfJHsaY',c:'drama',e:'🏠🍑🪳🔪',s:'Una familia entera entra a trabajar en la misma casa sin decir que son parientes. En el sótano había más gente.',m:['Parasite Jung Jae Il Belt of Faith','parasite']},
 {t:'Avatar',y:2009,yt:'5PSNL1qE6VY',c:'fantasia,accion',e:'🔵🌳🐉🧬',s:'Pocahontas, pero azules y altísimos.',m:['Avatar James Horner Becoming One','avatar']},
 {t:'El resplandor',a:['The Shining'],y:1980,yt:'S014oGZiSdI',c:'terror',e:'🪓🏨❄️👯‍♀️',s:'Un señor agarra un trabajo tranquilo en un hotel para escribir y no escribe nada. Así terminó.',m:['The Shining main title Wendy Carlos','shining']},
 {t:'Tiburón',a:['Jaws'],y:1975,yt:'U1fu_sA7XhE',c:'terror',e:'🦈🏖️🚤🎻',s:'Hay un bicho en la playa y el intendente dice que está todo divino, que no se suspende la temporada.',m:['Jaws Main Title John Williams','jaws']},
 {t:'E.T. el extraterrestre',a:['ET','E.T.','El extraterrestre'],y:1982,yt:'qYAETtIIClk',c:'fantasia',e:'👽🚲🌕☎️',s:'Un nene esconde en el ropero a uno que solo quería llamar por teléfono.',m:['Flying Theme E.T. John Williams','e.t.']},
 {t:'Alien: El octavo pasajero',a:['Alien','El octavo pasajero'],y:1979,yt:'LjLamj-b0I8',c:'terror,fantasia',e:'👾🚀🥚🐈',s:'A uno le cae mal la comida en la nave. La que se salva es la que volvió por el gato.',m:['Alien Main Title Jerry Goldsmith','alien']},
 {t:'Terminator 2: El juicio final',a:['Terminator','Terminator 2','El juicio final'],y:1991,yt:'CRRlbK5w8AE',c:'accion,fantasia',e:'🤖🏍️🕶️👍',s:'Un robot grandote hace de niñero. Lo mejor que le pasó a ese chiquilín.',m:['Terminator 2 Theme Brad Fiedel','terminator']},
 {t:'Mi pobre angelito',a:['Home Alone','Solo en casa'],y:1990,yt:'jEDaVHmw7r4',c:'comedia',e:'🏠👦🪤🎄',s:'Se olvidan al nene en casa y el nene casi mata a dos señores con una plancha.',m:['Home Alone Somewhere in My Memory John Williams','home alone']},
 {t:'Los cazafantasmas',a:['Ghostbusters','Cazafantasmas'],y:1984,yt:'6hDkhw5Wkas',c:'comedia,fantasia',e:'👻🚫🚗🧪',s:'Cuatro desempleados ponen una empresa de limpieza rarísima.',m:['Ghostbusters Ray Parker Jr','ghostbusters']},
 {t:'Rocky',y:1976,yt:'3VUblDwa648',c:'drama,accion',e:'🥊🥩🏃🔔',s:'Un muchacho toma huevos crudos, sube una escalera y pierde, pero todos contentos.',m:['Gonna Fly Now Bill Conti Rocky','gonna fly now']},
 {t:'Deadpool',y:2016,yt:'ONHBaC-pfsk',c:'accion,comedia',e:'🔴⚔️🦄🌮',s:'Uno de rojo que no se calla ni cuando le pegan. Me hablaba a mí, te juro.',m:['Shoop Salt-N-Pepa','shoop']},
 {t:'Mad Max: Furia en el camino',a:['Mad Max','Mad Max Fury Road','Furia en el camino'],y:2015,yt:'hEJnMQG9ev8',c:'accion',e:'🏜️🚚🔥🎸',s:'Van para un lado, no les gusta y vuelven por el mismo camino. Dos horas. Y uno tocando la guitarra.',m:['Mad Max Fury Road Junkie XL Brothers in Arms','mad max']},
 {t:'La La Land',a:['La ciudad de las estrellas','Ciudad de sueños'],y:2016,yt:'0pdqf4P9MB8',c:'drama',e:'💃🎹🌆💛',s:'Dos que cantan en un embotellamiento se enamoran y después no, por el laburo.',m:['City of Stars La La Land','city of stars']},
 {t:'Whiplash',a:['Whiplash música y obsesión'],y:2014,yt:'7d_jQycdQGo',c:'drama',e:'🥁🩸😡🎷',s:'Un profesor de música que necesitaba vacaciones le tira una silla a un alumno.',m:['Whiplash Hank Levy Caravan','whiplash']},
 {t:'¡Huye!',a:['Get Out','Huye','Déjame salir'],y:2017,yt:'DzfpyUB60YY',c:'terror',e:'☕🥄😨🏡',s:'Un muchacho va a conocer a los suegros y todavía no terminó de arrepentirse.',m:['Sikiliza Kwa Wahenga Michael Abels','sikiliza']},
 {t:'John Wick',a:['Sin control','Otro dia para matar'],y:2014,yt:'2AUmvWm5ZDQ',c:'accion',e:'🐶🔫🚗😠',s:'Le tocan el perro. Con razón.',m:['John Wick Think Marilyn Manson Tyler Bates','killer']},
 {t:'Psicosis',a:['Psycho'],y:1960,yt:'Wz719b9QUqY',c:'terror',e:'🚿🔪🏨👵',s:'Una chica para en un hotel de ruta. Dos estrellas: bien la ducha, regular la madre del dueño.',m:['Psycho The Murder Bernard Herrmann','psycho']},
 {t:'Kill Bill',a:['Kill Bill Vol 1','Kill Bill Volumen 1'],y:2003,yt:'7kSuas6mRpk',c:'accion',e:'👰⚔️💛🩸',s:'Le arruinan el casamiento y hace una lista. Muy organizada la rubia.',m:['Battle Without Honor or Humanity Tomoyasu Hotei','battle without honor']},
 {t:'El origen',a:['Inception','Origen'],y:2010,yt:'YoHD9XEInc0',c:'fantasia,accion',e:'😴🌀🏙️💭',s:'Un tipo se duerme en un avión y le meten una idea. Yo me dormí también y no me metieron nada.',m:['Time Hans Zimmer Inception','inception']},
 {t:'El padrino',a:['The Godfather','Padrino'],y:1972,yt:'UaVTIH8mujA',c:'drama',e:'🤵🐴🌹🍊',s:'Una familia muy unida, con un negocio de aceite que no termina de cerrar.',m:['Godfather Love Theme Nino Rota','godfather']},
 {t:'El silencio de los inocentes',a:['The Silence of the Lambs','El silencio de los corderos'],y:1991,yt:'W6Mm8Sbe__o',c:'terror',e:'🐑🤫🍷🦋',s:'Una chica del FBI le pide consejo a un doctor muy educado, de buen comer.',m:['Silence of the Lambs Howard Shore','lambs']},
 {t:'Sexto sentido',a:['The Sixth Sense','El sexto sentido'],y:1999,yt:'3-ZP95NF_Wk',c:'terror',e:'👦👻🥶🔴',s:'Un nene ve gente que ya no está. El psicólogo fue el último en enterarse, como siempre.'},
 {t:'The Truman Show',a:['Truman Show','El show de Truman'],y:1998,yt:'dlnmQbPGuls',c:'comedia,drama',e:'📺🌅⛵👋',s:'Gran Hermano, pero al pobre no le avisaron.',m:['Truman Sleeps Philip Glass','truman']},
 {t:'El gran hotel Budapest',a:['The Grand Budapest Hotel','Gran hotel Budapest'],y:2014,yt:'1Fg5iWmQjwk',c:'comedia',e:'🏨🎀🖼️🧁',s:'El conserje de un hotel rosado se lleva un cuadro de una viejita. Todo en el medio de la pantalla, prolijísimo.',m:['Grand Budapest Hotel Alexandre Desplat','budapest']},
 {t:'Chicas pesadas',a:['Mean Girls'],y:2004,yt:'oDU84nmSDZY',c:'comedia',e:'💅📖🎀🚌',s:'Una nena criada en África descubre que la secundaria es más peligrosa. Los miércoles van de rosado.'},
 {t:'¿Qué pasó ayer?',a:['The Hangover','Resacon en Las Vegas','Que paso ayer'],y:2009,yt:'tcdUhdOlz9M',c:'comedia',e:'🐯🎰👶🦷',s:'Se van de despedida, pierden al novio y ganan un tigre.'},
 {t:'Barbie',y:2023,yt:'pBk4NYhWNMM',c:'comedia',e:'👱‍♀️💗👠🏖️',s:'Una muñeca descubre los pies planos y al novio le agarra con los caballos.',m:["I'm Just Ken Ryan Gosling",'ken']},
 {t:'Oppenheimer',y:2023,yt:'uYPbbksJxIg',c:'drama',e:'💥🎩⚛️🏜️',s:'Tres horas de señores en una oficina y un ruido fuerte.',m:['Can You Hear the Music Oppenheimer','hear the music']},
 {t:'Duna',a:['Dune'],y:2021,yt:'8g18jFHCLXk',c:'fantasia,accion',e:'🏜️🪱👁️🥄',s:'Se mudan a un lugar lleno de arena por trabajo. Hay lombrices. Yo ni loca.',m:["Paul's Dream Dune Hans Zimmer",'dune']},
 {t:'Coco',y:2017,yt:'xlnPHQ3TLX8',c:'disney',e:'💀🎸🌼👵',s:'Un nene se cuela en una fiesta de finados por una guitarra. Lloré desde que empezó.',m:['Recuérdame Coco','recu']},
 {t:'Ratatouille',y:2007,yt:'NgsQ8mVkN8w',c:'disney',e:'🐀👨‍🍳🍲🗼',s:'Hay una rata en la cocina y le ponen cinco estrellas. Bromatología, ausente.',m:['Le Festin Camille Ratatouille','festin']},
 {t:'Up: Una aventura de altura',a:['Up','Up una aventura de altura'],y:2009,yt:'ORFWdXl_zJ4',c:'disney',e:'🎈🏠👴🐕',s:'Un viudo prefiere irse volando con casa y todo antes que hablar con la inmobiliaria.',m:['Married Life Michael Giacchino Up','married life']},
 {t:'WALL-E',a:['Wall e','Walle'],y:2008,yt:'CZ1CATNbXg0',c:'disney',e:'🤖🌱🚀💚',s:'Un robot recolector se enamora de una heladera moderna.',m:['Define Dancing Wall-E Thomas Newman','dancing']},
 {t:'Monsters, Inc.',a:['Monsters Inc','Monstruos SA','Monsters'],y:2001,yt:'CGbgaHoapFM',c:'disney',e:'👁️🚪👧😱',s:'Una fábrica de sustos descubre las energías renovables gracias a una nena.',m:['Monsters Inc Randy Newman','monsters']},
 {t:'Stranger Things',y:2016,yt:'b9EkMc79ZSU',c:'fantasia,terror',serie:1,e:'🚲🧇👧🔦',s:'Se pierde un nene y la madre compra todas las lucecitas de Navidad del pueblo.',m:['Stranger Things Kyle Dixon Michael Stein','stranger things']},
 {t:'Breaking Bad',y:2008,yt:'HhesaQXLuRY',c:'drama,accion',serie:1,e:'🧪👨‍🏫🚐💎',s:'Un profesor de química no llega a fin de mes y se pone un emprendimiento en una casa rodante.',m:['Breaking Bad Main Title Theme Dave Porter','breaking bad']},
 {t:'Game of Thrones',a:['Juego de tronos'],y:2011,yt:'KPLWWIOCOOQ',c:'fantasia,drama',serie:1,e:'🐉❄️👑🗡️',s:'Un montón de primos peleando por una silla incomodísima. El final, mejor no hablemos.',m:['Game of Thrones Main Title Ramin Djawadi','thrones']},
 {t:'La casa de papel',a:['Money Heist'],y:2017,yt:'3y-6iaveY6c',c:'accion,drama',serie:1,e:'🎭💶🏦🔴',s:'Unos con nombre de ciudad se encierran a imprimir billetes con un plan que dura cinco temporadas.',m:['My Life Is Going On Cecilia Krull','going on']},
 {t:'El juego del calamar',a:['Squid Game','Juego del calamar'],y:2021,yt:'oqxAJKy0ii4',c:'terror,drama',serie:1,e:'🦑🟢🔺💀',s:'Gente endeudada juega a la mancha estatua. No recomiendo perder.',m:['Way Back Then Jung Jae Il Squid Game','way back then']},
 {t:'Merlina',a:['Wednesday','Miercoles','Merlina Addams'],y:2022,yt:'Di310WS8zLk',c:'terror,comedia',serie:1,e:'🖤🖐️🎻💃',s:'Una nena de trenzas que no pestañea anda con una mano suelta para todos lados.',m:['Goo Goo Muck The Cramps','goo goo muck']},
 {t:'La sociedad de la nieve',a:['Society of the Snow'],y:2023,yt:'l9tP4M8URhQ',c:'drama',e:'✈️🏔️🏉❄️',s:'Los muchachos del rugby que se salvaron en los Andes. Con esa no se hacen chistes, se aplaude.'},
 {t:'El secreto de sus ojos',y:2009,yt:'hKa8U-8vsfU',c:'drama',e:'👁️📁⚽🚂',s:'Dos empleados judiciales resuelven un caso viejo mirando fotos y una cancha. A la máquina de escribir le falta la A.'},
 {t:'Relatos salvajes',a:['Wild Tales'],y:2014,yt:'CzJM3jYKjAg',c:'comedia,drama',e:'✈️🚗💣👰',s:'Seis personas que ese día no tenían paciencia. Entiendo a todas.'},
 {t:'El Eternauta',a:['The Eternaut','Eternauta'],y:2025,yt:'mhR5vqWBJYM',c:'fantasia,accion',serie:1,e:'❄️😷♠️🏙️',s:'Nieva en Buenos Aires mientras juegan al truco. Ahí ya tendrían que haber sospechado.'},
 // ---- más pelis ----
 {t:'Indiana Jones y los cazadores del arca perdida',a:['Indiana Jones','Los cazadores del arca perdida','En busca del arca perdida','Raiders of the Lost Ark'],y:1981,yt:'Rh_BJXG1-44',c:'accion',e:'🤠🐍🪨🏺',s:'Un profesor falta a clase para robarse una estatua y lo persigue una piedra redonda. Le tiene miedo a las víboras, el valiente.',m:['Raiders March John Williams','raiders']},
 {t:'Piratas del Caribe: La maldición del Perla Negra',a:['Piratas del Caribe','La maldición del Perla Negra','Pirates of the Caribbean'],y:2003,yt:'naQr0uTrH_s',c:'accion,fantasia',e:'🏴‍☠️🚢💀🥥',s:'Uno con los ojos pintados y olor a ron pierde el barco. Todos se lo quieren sacar y él ni camina derecho.',m:["He's a Pirate Klaus Badelt",'pirate']},
 {t:'Misión imposible',a:['Mision imposible','Mission Impossible'],y:1996,yt:'Ohws8y572KE',c:'accion',e:'🕶️🧨🪢🎭',s:'Un petiso baja del techo atado con un piolín para usar una computadora. Con lo fácil que era pedir la clave.',m:['Mission Impossible theme Lalo Schifrin','mission']},
 {t:'Rápido y furioso',a:['The Fast and the Furious','Rapidos y furiosos','A todo gas'],y:2001,yt:'2TAOizOnNPo',c:'accion',e:'🏎️💨👨‍👨‍👦🍺',s:'Un policía se infiltra entre gente que arregla autos y se encariña. Ahí todos son familia.',m:['See You Again Wiz Khalifa','see you again']},
 {t:'Diario de una pasión',a:['The Notebook','El diario de Noah'],y:2004,yt:'BjJcYdEOI0k',c:'drama',e:'📓🌧️💋🦢',s:'Un viejito le lee un cuaderno a una viejita. Se besaron abajo de la lluvia y nadie se resfrió.'},
 {t:'Nueve reinas',a:['Nine Queens'],y:2000,yt:'MkguK4F8KqA',c:'drama,comedia',e:'👑📮🤝💸',s:'Dos estafadores quieren vender unas estampillas truchas. Al final no sé quién estafó a quién, pero a mí me encantó.'},
 {t:'La máscara',a:['The Mask'],y:1994,yt:'LZl69yk5lEY',c:'comedia,fantasia',e:'🎭💚🕺🐶',s:'Un empleado de banco se pone una careta verde y se vuelve insoportable. Tu tío, pero con traje amarillo.',m:['Cuban Pete Jim Carrey','cuban pete']},
 {t:'Esperando la carroza',y:1985,yt:'GGQGWupakgw',c:'comedia',e:'👵⚰️🥟🍝',s:'Pierden a la abuela, le hacen el velorio y la vieja aparece. Tres empanadas les habían quedado.'},
 {t:'El exorcista',a:['The Exorcist','Exorcista'],y:1973,yt:'BU2eYAO31Cc',c:'terror',e:'👧🛏️🤮✝️',s:'A una nena le cae mal la comida, le gira la cabeza y llaman a dos curas en vez de a un gastroenterólogo.',m:['Tubular Bells Mike Oldfield','tubular']},
 {t:'It',a:['Eso','It Eso'],y:2017,yt:'xKJmEC5ieOk',c:'terror',e:'🤡🎈🚲🕳️',s:'Un payaso vive en la alcantarilla y regala globos. ¿Qué hacía ese nene hablando con la boca de tormenta?'},
 {t:'El conjuro',a:['The Conjuring','Expediente Warren'],y:2013,yt:'k10ETZ41q5o',c:'terror',e:'🏚️👏👻📿',s:'Se mudan a una casa vieja, barata, y algo les aplaude del ropero. Por algo era barata.'},
 {t:'Scream',a:['Scream vigila quien llama'],y:1996,yt:'AWm_mkbdpCA',c:'terror',e:'☎️🔪👻😱',s:'Uno con careta llama por teléfono para preguntarte de películas. Yo le corto y listo.'},
 {t:'El viaje de Chihiro',a:['Chihiro','Spirited Away'],y:2001,yt:'ByXuk9QqQkk',c:'anime',e:'👧🐷🛁🐉',s:'A los padres los convierten en chanchos por comer sin pagar y la nena termina trabajando en unas termas.',m:["One Summer's Day Joe Hisaishi",'summer']},
 {t:'Mi vecino Totoro',a:['Totoro','My Neighbor Totoro'],y:1988,yt:'92a7Hj0ijLs',c:'anime',e:'🌳☔🚌🐱',s:'Dos nenas se hacen amigas de un bicho gigante que duerme en un árbol. Y el ómnibus es un gato.',m:['My Neighbor Totoro Joe Hisaishi','totoro']},
 {t:'Your Name',a:['Tu nombre','Kimi no Na wa'],y:2016,yt:'xU47nhruN-Q',c:'anime,drama',e:'☄️🔁👫🧵',s:'Un chico y una chica se despiertan cambiados y se dejan mensajes en el celular. Y además cae un cometa.',m:['Zenzenzense RADWIMPS','zenzenzense']},
 {t:'Akira',y:1988,yt:'nA8KmHC2Z-g',c:'anime,fantasia',e:'🏍️💊🌆💥',s:'Unos muchachos en moto, uno se siente mal y rompe media ciudad. La campera roja, divina.'},
 {t:'Spider-Man: Un nuevo universo',a:['Spider-Man Into the Spider-Verse','Un nuevo universo','Spiderverse','Spider-Man'],y:2018,yt:'g4Hbz2jLxvQ',c:'anime,accion',e:'🕷️🌀🎨🐷',s:'Hay un montón de hombres araña y uno es un chancho. Yo creí que se me había roto la tele con los colores.',m:['Sunflower Post Malone Swae Lee','sunflower']},
 {t:'Cómo entrenar a tu dragón',a:['How to Train Your Dragon','Como entrenar a tu dragon'],y:2010,yt:'oKiYuIsPxYk',c:'anime,fantasia',e:'🐉🛡️🐟🖤',s:'En el pueblo todos les pegan a los dragones y el flaquito adopta uno. Es un gato negro con alas.',m:['Test Drive John Powell How to Train Your Dragon','dragon']},
 {t:'Kung Fu Panda',y:2008,yt:'PXi3Mv6KMzY',c:'anime,comedia',e:'🐼🥋🍜🐢',s:'Un oso gordito que vende fideos aprende karate. El padre es un pato y nadie dice nada.',m:['Kung Fu Fighting Jack Black','kung fu']},
 {t:'Madagascar',y:2005,yt:'orAqhC-Hp_o',c:'anime,comedia',e:'🦁🦓🐧🏝️',s:'Cuatro del zoológico terminan en una isla con un bicho que canta que le gusta moverla. Los pingüinos, los únicos serios.',m:['I Like to Move It Sacha Baron Cohen','move it']},
 {t:'Mi villano favorito',a:['Despicable Me','Gru'],y:2010,yt:'zzCZ1W_CUoI',c:'anime,comedia',e:'🦹🌙👧🍌',s:'Un pelado narigón se quiere robar la luna y adopta tres nenas para el trámite. Los ayudantes amarillos no hablan ningún idioma.',m:['Happy Pharrell Williams Despicable Me','happy']},
 {t:'La era de hielo',a:['Ice Age'],y:2002,yt:'i4noiCRJRoE',c:'anime,comedia',e:'🦣🦥🌰❄️',s:'Un mamut, un perezoso y un tigre cuidan a un bebé ajeno. Mientras, una ardilla sufre por una bellota.'},
 {t:'Los increíbles',a:['The Incredibles'],y:2004,yt:'-UaGUdNJdRQ',c:'disney',e:'🦸‍♂️👨‍👩‍👧‍👦🏝️👓',s:'Una familia entera de rojo se esconde del vecindario. La modista petisa tiene razón: sin capa.',m:['The Incredits Michael Giacchino','incredit']},
 {t:'Intensamente',a:['Inside Out','Del revés'],y:2015,yt:'yRUAzGQ3nSY',c:'disney',e:'🧠😀😢😡',s:'Una nena se muda y adentro de la cabeza se le arma lío. Ganó la tristeza, y con razón.',m:['Bundle of Joy Inside Out Michael Giacchino','inside out']},
 {t:'Moana',a:['Vaiana','Moana un mar de aventuras'],y:2016,yt:'LKFuXETZUsI',c:'disney',e:'🌊⛵🐔🪝',s:'La hija del jefe se roba una canoa con una gallina que no entiende nada, y se cruza con un grandote tatuado que canta.',m:["How Far I'll Go Auli'i Cravalho",'how far']},
 {t:'Encanto',y:2021,yt:'CaimKeDcudo',c:'disney',e:'🏠🦋🕯️🤫',s:'Todos en la casa tienen un talento menos una. Y hay un tío que vive adentro de la pared del que no se habla.',m:["We Don't Talk About Bruno",'bruno']},
 {t:'Aladdín',a:['Aladdin'],y:1992,yt:'eTjHiQKJUDY',c:'disney',e:'🧞🐒🕌🪔',s:'Un ladronzuelo frota una lámpara, sale uno azul y termina paseando a la princesa en una alfombra sin cinturón.',m:['A Whole New World Aladdin','whole new world']},
 // ---- más series ----
 {t:'Vikingos',a:['Vikings'],y:2013,yt:'9GgxinPwAGc',c:'accion,drama',serie:1,e:'🪓⛵🐦‍⬛🧔',s:'Unos rubios con trencitas cruzan el mar para entrar a los monasterios sin golpear.',m:['If I Had a Heart Fever Ray','if i had a heart']},
 {t:'The Boys',a:['Los muchachos'],y:2019,yt:'M1bhOaLV4FU',c:'accion,comedia',serie:1,e:'🦸🥛💥🧨',s:'Los superhéroes son un desastre y unos muchachos de campera negra se hartan. Yo la veo tapándome un ojo.'},
 {t:'Cobra Kai',y:2018,yt:'xCwwxNbtK6Y',c:'accion,comedia',serie:1,e:'🐍🥋👊🏆',s:'Dos señores siguen peleados por una patada que se dieron en la secundaria. Y ahora meten a los hijos.',m:['Cobra Kai Leo Birenberg Zach Robinson','cobra kai']},
 {t:'Prison Break',a:['En busca de la libertad'],y:2005,yt:'AL9zLctDJaU',c:'accion,drama',serie:1,e:'🧱🔓🗺️👬',s:'Un ingeniero se tatúa el plano de la cárcel y entra a propósito para sacar al hermano. Ese sí es buen hermano.'},
 {t:'Peaky Blinders',y:2013,yt:'oVzVdvGIC7U',c:'drama,accion',serie:1,e:'🧢🐎🥃🚬',s:'Una familia de Birmingham con gorra que apuesta a los caballos. Todos muy elegantes y con el pelo mal cortado.',m:['Red Right Hand Nick Cave','red right hand']},
 {t:"Grey's Anatomy",a:['Greys Anatomy','Anatomía de Grey'],y:2005,yt:'q1pcpgREQ5c',c:'drama',serie:1,e:'👩‍⚕️🏥💔✈️',s:'En ese hospital los médicos se enferman más que los pacientes. Va por la temporada mil.',m:['How to Save a Life The Fray','save a life']},
 {t:'Bridgerton',a:['Los Bridgerton'],y:2020,yt:'gpv7ayf_tyE',c:'drama',serie:1,e:'👗🐝💌☕',s:'Una familia de ocho hermanos en edad de casarse y una vecina chismosa que escribe en el diario.',m:['Bridgerton Kris Bowers','bridgerton']},
 {t:'Dr. House',a:['House','Doctor House','House MD'],y:2004,yt:'MczMB8nU1sY',c:'drama',serie:1,e:'🦯💊🧠🏍️',s:'Un médico rengo trata mal a todo el mundo y al final nunca era lupus.',m:['Teardrop Massive Attack','teardrop']},
 {t:'Friends',a:['Amigos'],y:1994,yt:'8wThS5WCzs4',c:'comedia',serie:1,e:'☕🛋️🦞👫',s:'Seis que no trabajan nunca y viven en unos apartamentos divinos arriba de un café.',m:["I'll Be There for You The Rembrandts",'be there for you']},
 {t:'The Office',a:['La oficina'],y:2005,yt:'tNcDHWpselE',c:'comedia',serie:1,e:'📄☕😐🎥',s:'Filman a los empleados de una papelera y el jefe se cree gracioso. Igualito a mi laburo.',m:['The Office theme The Scrantones','office']},
 {t:'The Big Bang Theory',a:['Big Bang Theory','La teoría del Big Bang'],y:2007,yt:'WBb3fojgW0Q',c:'comedia',serie:1,e:'🔬🛋️🚪👓',s:'Cuatro inteligentísimos que no saben hablar con la vecina. Y uno no deja que te sientes en su lugar.',m:['Big Bang Theory Theme Barenaked Ladies','big bang']},
 {t:'How I Met Your Mother',a:['Cómo conocí a su madre','Como conoci a vuestra madre','Como conoci a tu madre'],y:2005,yt:'aJtVL2_fA5w',c:'comedia',serie:1,e:'☂️👨‍👧‍👦🍻📯',s:'Un padre tiene a los hijos nueve años en el sillón para contarles de una novia que ni era la madre.',m:['Hey Beautiful The Solids','hey beautiful']},
 {t:'El Chavo del 8',a:['El Chavo'],y:1973,c:'comedia',serie:1,e:'🛢️🥪👒🏘️',s:'Un nene vive en un barril y le deben catorce meses de alquiler al señor de la valija.',m:['The Elephant Never Forgets Jean-Jacques Perrey','elephant']},
 {t:'Casados con hijos',a:['Casados con hijos Argentina'],y:2005,yt:'PzKC33RANkw',c:'comedia',serie:1,e:'👞🛋️🍷🐕',s:'Un vendedor de zapatos, una mujer que no cocina, dos hijos bravos y un perro. Los vecinos, unos santos.'},
 {t:'Los simuladores',y:2002,yt:'StEurXMZ_Oc',c:'comedia,drama',serie:1,e:'🕴️🎭📞🚬',s:'Cuatro de traje te solucionan un problema armando un teatro impresionante. Después te piden un favor.'},
 {t:'The Walking Dead',a:['Los muertos vivientes'],y:2010,yt:'R1v0uFms68U',c:'terror,drama',serie:1,e:'🧟🤠🏹🏚️',s:'Un policía se despierta en el hospital y no lo atiende nadie. Los de afuera caminan lento pero son muchos.',m:['The Walking Dead theme Bear McCreary','walking dead']},
 {t:'Black Mirror',y:2011,yt:'jDiYGjp5iFg',c:'terror,fantasia',serie:1,e:'📱🪞😰⭐',s:'Cada capítulo es un aparato nuevo que te arruina la vida. La vi y apagué el celular dos horas.'},
 {t:'Dexter',y:2006,yt:'YQeUmSD1c3g',c:'terror,drama',serie:1,e:'🩸🔪🛥️🍩',s:'Uno que trabaja con la policía y de noche hace unas cosas espantosas, pero prolijo, con nylon.',m:['Dexter Main Title Rolfe Kent','dexter']},
 {t:'Dark',y:2017,yt:'rrwycJ08PSA',c:'fantasia,terror',serie:1,e:'🕳️⏳🌧️☢️',s:'En un pueblo alemán se pierde un nene en una cueva y resulta que cada uno es el abuelo del otro. Hice un cuadro y no me dio.',m:['Goodbye Apparat','goodbye']},
 {t:'The Mandalorian',a:['Mandalorian','El mandaloriano'],y:2019,yt:'aOC8E8z_ifw',c:'fantasia,accion',serie:1,e:'🪖👶💚🚀',s:'Un señor que no se saca el casco ni para comer anda por el espacio con un bebé verde.',m:['The Mandalorian Ludwig Göransson','mandalorian']},
 {t:'The Last of Us',y:2023,yt:'uLtkt8BonwM',c:'fantasia,terror',serie:1,e:'🍄🧟🎒🦒',s:'Un hongo deja a todos hechos un desastre y un señor gruñón cruza el país con una gurisa.',m:['The Last of Us Gustavo Santaolalla','last of us']},
 {t:'Lost',a:['Perdidos'],y:2004,yt:'KTu8iDynwNc',c:'fantasia,drama',serie:1,e:'✈️🏝️🐻‍❄️🔢',s:'Se cae un avión en una isla y hay un oso polar, una escotilla y unos números. Seis años y no me explicaron nada.'},
 {t:'The Witcher',a:['El brujo'],y:2019,yt:'ndl1W4ltcmg',c:'fantasia,accion',serie:1,e:'🐺⚔️🛁👹',s:'Uno de pelo blanco mata monstruos por plata y no dice más que «hmm». Tiene un amigo que canta.',m:['Toss a Coin to Your Witcher','toss a coin']},
 {t:'Los Simpson',a:['The Simpsons','Los Simpsons'],y:1989,c:'anime,comedia',serie:1,e:'🍩👨‍👩‍👧‍👦🛋️🟡',s:'Una familia amarilla que hace treinta años que no cumple años. El padre trabaja en la nuclear, Dios nos libre.',m:['The Simpsons Theme','simpsons']},
 {t:'Dragon Ball Z',a:['Dragon Ball','Dragon Ball Super'],y:1989,yt:'vNNT3bqSkdw',c:'anime,accion',serie:1,e:'🐉🟠👱‍♂️💥',s:'Unos musculosos gritan cuatro capítulos seguidos hasta que se les pone el pelo rubio.',m:['Cha-La Head-Cha-La','cha-la']},
 {t:'Naruto',a:['Naruto Shippuden'],y:2002,yt:'-G9BqkgZXRA',c:'anime,accion',serie:1,e:'🍥🦊🥷🍜',s:'Un nene rubio de jogging naranja que grita, come sopa y corre con los brazos para atrás.',m:['Blue Bird Ikimono Gakari','blue bird']},
 {t:'Attack on Titan',a:['Ataque a los titanes','Shingeki no Kyojin','Ataque de los titanes'],y:2013,yt:'LV-nazLVmgo',c:'anime,accion',serie:1,e:'🧱👹⚔️🕊️',s:'Unos gigantes sin ropa espían por arriba del muro. Y la gente vuela con piolas.',m:['Guren no Yumiya Linked Horizon','guren']},
 {t:'Death Note',a:['Cuaderno de muerte'],y:2006,yt:'NlJZ-YgAt-c',c:'anime',serie:1,e:'📓🍎💀🖊️',s:'Un estudiante de diez encuentra un cuaderno que no era para apuntes. Lo vigila uno que come tortas descalzo.'},
 {t:'One Piece',y:1999,yt:'S8_YwFLCh4U',c:'anime,accion',serie:1,e:'👒🏴‍☠️🍖🌊',s:'Uno de sombrero de paja que se estira quiere ser el rey de los piratas. Van mil capítulos y siguen buscando.',m:['We Are! Hiroshi Kitadani One Piece','we are']},
 {t:'Pokémon',a:['Pokemon'],y:1997,c:'anime',serie:1,e:'⚡🐭🔴🧢',s:'Dejan que un nene de diez años salga solo a juntar bichos. El ratón amarillo no se mete en la pelota.',m:['Pokémon Theme Gotta Catch Em All','pok']},
 {t:'Bob Esponja',a:['Bob Esponja pantalones cuadrados','SpongeBob'],y:1999,c:'anime,comedia',serie:1,e:'🧽🍍⭐🍔',s:'Una esponja vive en un ananá y está contenta de ir a trabajar. Es lo menos creíble de todo.',m:['SpongeBob SquarePants Theme','spongebob']},
 {t:'Arcane',y:2021,yt:'fXmAurh012s',c:'anime,accion',serie:1,e:'💙💥👊⚙️',s:'Dos hermanas, una de pelo rosado que pega y otra de pelo azul que hace explotar todo. Se tendrían que sentar a hablar.',m:['Enemy Imagine Dragons','enemy']},
 {t:'Phineas y Ferb',a:['Phineas and Ferb'],y:2007,yt:'7jbRBEd-W8E',c:'disney',serie:1,e:'🔺🛠️🦫☀️',s:'Dos hermanos construyen una montaña rusa en el fondo y la madre nunca ve nada. El ornitorrinco tiene doble vida.',m:['Today Is Gonna Be a Great Day Phineas and Ferb','today']},
 {t:'Gravity Falls',a:['Gravity Falls un verano de misterios'],y:2012,yt:'yfUDIPUETUg',c:'disney',serie:1,e:'🌲📕🔺👫',s:'Mandan a los mellizos a pasar el verano con el tío que vende porquerías, y en el bosque hay de todo.',m:['Gravity Falls Main Title Brad Breeck','gravity falls']},
 {t:'Hannah Montana',y:2006,c:'disney',serie:1,e:'🎤👱‍♀️🤫🎸',s:'Una gurisa se pone una peluca rubia y nadie, nadie, la reconoce. Es famosísima.',m:['The Best of Both Worlds Hannah Montana','both worlds']},
 {t:'Kim Possible',y:2002,c:'disney',serie:1,e:'👩‍🦰📟🕵️‍♀️🐀',s:'Una colorada salva el mundo después de la práctica de porristas. El amigo tiene una rata pelada en el bolsillo.',m:['Call Me Beep Me Kim Possible Christina Milian','call me']},
 {t:'Patoaventuras',a:['DuckTales','Pato aventuras'],y:1987,c:'disney',serie:1,e:'🦆💰🎩✈️',s:'Un pato avaro nada en monedas y se lleva a los sobrinos a lugares peligrosísimos.',m:['DuckTales Theme','ducktales']},
 {t:'Lilo y Stitch, la serie',a:['Lilo y Stitch','Lilo & Stitch la serie','Stitch'],y:2003,c:'disney',serie:1,e:'🌺💙👽🏄‍♀️',s:'Una nena de Hawái adoptó un perro azul que no era perro, y ahora aparecen los primos: seiscientos y pico.'},
];
// Tráilers doblados al español latino. El juego usa estos primero; si alguno se borra o se bloquea, vuelve al `yt` de la peli.
const LATINO = {
  'Matrix': 'nxlkd0Asr_Y', 'Titanic': 'tbj0r6EHbLQ', 'Batman: El caballero de la noche': '81be0WlT2BU', 'Interestelar': 'LYS2O1nl9iM', 'Volver al futuro': 'azk_NQS2X9M', 'Toy Story': 'dcBfQyx-_08',
  'Gladiador': 'nx9c0SeGy3k', 'Harry Potter y la piedra filosofal': 'tXRXEqd5AhQ', 'Avengers: Endgame': 'u7QErIFCc7k', 'Frozen': 'XW6sBY4zMy0', 'Shrek': 'TMIsxOsuwNA', 'Buscando a Nemo': 'TJ1oKY0T2o8',
  'Deadpool': '0JnRdfiUMa8', 'John Wick': 'gtlg3P2lrts', 'El padrino': 'pA3_JYkhqDM', 'Barbie': 'zh4KhVSMwtQ', 'Oppenheimer': 'gMPEbJQun68', 'Duna': 'ndStFxq8zfU', 'Coco': 'dFy0wYW3LBo',
  'Ratatouille': 'WjjX4pIqXgU', 'Up: Una aventura de altura': 'wJwcASR_TR0', 'Los increíbles': '87xXNb1Qrtg', 'Spider-Man: Un nuevo universo': '11X12iudxPM', 'Piratas del Caribe: La maldición del Perla Negra': 'BhrQ_zI4wIw',
  'Stranger Things': '8XFCGvzbJS0', 'El juego del calamar': 'vcTETLBysgg', 'Merlina': '7aO2PMqnF5c', 'The Boys': '_OWHu4kvJ8Y', 'Cobra Kai': 'FtlwDTqkZbA', 'The Mandalorian': 'fWwBaMqlkOM',
  'The Last of Us': 't6bsfA2gb-0', 'The Witcher': 'OK9PTSn5HUQ', 'Arcane': 'SzlSL_Gyfbc',
};
const HABLADAS = ['La casa de papel', 'La sociedad de la nieve', 'El secreto de sus ojos', 'Relatos salvajes', 'El Eternauta', 'Nueve reinas', 'Esperando la carroza', 'Casados con hijos', 'Los simuladores']; // ya son en español
for (const p of PELIS) { if (LATINO[p.t]) p.la = LATINO[p.t]; if (HABLADAS.includes(p.t)) p.es = true; }
export const enCastellano = p => !!(p.la || p.es);

// CONTALA COMO PUEDAS: las 5 palabras que no se pueden decir para cada título
export const PROHIBIDAS = {
 "Matrix": ["pastilla", "Neo", "computadora", "Keanu Reeves", "simulación"],
 "Titanic": ["barco", "iceberg", "Jack", "hundirse", "DiCaprio"],
 "Jurassic Park": ["dinosaurio", "isla", "T-Rex", "Spielberg", "parque"],
 "Pulp Fiction": ["Tarantino", "valija", "baile", "Travolta", "hamburguesa"],
 "Forrest Gump": ["correr", "bombones", "Tom Hanks", "Jenny", "banco"],
 "Batman: El caballero de la noche": ["Guasón", "murciélago", "Robin", "Bruce Wayne", "superhéroe"],
 "Interestelar": ["espacio", "Nolan", "agujero negro", "tiempo", "astronauta"],
 "Volver al futuro": ["tiempo", "auto", "Marty", "doctor", "DeLorean"],
 "El rey león": ["Simba", "Disney", "Mufasa", "selva", "hakuna matata"],
 "Toy Story": ["juguetes", "Woody", "Buzz", "Pixar", "vaquero"],
 "Star Wars": ["sable", "Darth Vader", "galaxia", "Yoda", "fuerza"],
 "Sueño de fuga": ["cárcel", "escapar", "Morgan Freeman", "póster", "túnel"],
 "El club de la pelea": ["jabón", "Brad Pitt", "golpes", "regla", "Tyler"],
 "Gladiador": ["Roma", "arena", "espada", "Máximo", "emperador"],
 "El señor de los anillos: La comunidad del anillo": ["Frodo", "Gandalf", "hobbit", "Gollum", "Mordor"],
 "Harry Potter y la piedra filosofal": ["mago", "Hogwarts", "varita", "cicatriz", "Voldemort"],
 "Avengers: Endgame": ["Thanos", "Iron Man", "Marvel", "superhéroes", "chasquido"],
 "Frozen": ["Elsa", "nieve", "hielo", "Olaf", "Disney"],
 "Shrek": ["ogro", "burro", "verde", "Fiona", "pantano"],
 "Buscando a Nemo": ["pez", "mar", "payaso", "Dory", "padre"],
 "Guasón": ["payaso", "Batman", "risa", "escalera", "Joaquin Phoenix"],
 "Parásitos": ["coreana", "sótano", "familia", "pobres", "casa"],
 "Avatar": ["azul", "Pandora", "James Cameron", "planeta", "extraterrestre"],
 "El resplandor": ["hotel", "hacha", "Jack Nicholson", "gemelas", "Kubrick"],
 "Tiburón": ["mar", "playa", "Spielberg", "aleta", "morder"],
 "E.T. el extraterrestre": ["teléfono", "bicicleta", "casa", "Spielberg", "dedo"],
 "Alien: El octavo pasajero": ["espacio", "nave", "Ripley", "monstruo", "extraterrestre"],
 "Terminator 2: El juicio final": ["robot", "Schwarzenegger", "futuro", "moto", "volveré"],
 "Mi pobre angelito": ["Navidad", "ladrones", "Kevin", "trampas", "solo"],
 "Los cazafantasmas": ["fantasma", "rayos", "Nueva York", "equipo", "malvavisco"],
 "Rocky": ["boxeo", "Stallone", "escaleras", "ring", "Balboa"],
 "Deadpool": ["Marvel", "rojo", "Ryan Reynolds", "superhéroe", "máscara"],
 "Mad Max: Furia en el camino": ["desierto", "autos", "Tom Hardy", "nafta", "Furiosa"],
 "La La Land": ["musical", "jazz", "Emma Stone", "bailar", "Hollywood"],
 "Whiplash": ["batería", "profesor", "música", "jazz", "platillo"],
 "¡Huye!": ["suegros", "novia", "hipnosis", "taza", "terror"],
 "John Wick": ["perro", "Keanu Reeves", "asesino", "venganza", "pistola"],
 "Psicosis": ["ducha", "Hitchcock", "madre", "cuchillo", "motel"],
 "Kill Bill": ["katana", "Tarantino", "novia", "amarillo", "venganza"],
 "El origen": ["sueño", "trompo", "DiCaprio", "Nolan", "dormir"],
 "El padrino": ["mafia", "Corleone", "Marlon Brando", "oferta", "familia"],
 "El silencio de los inocentes": ["Hannibal", "caníbal", "FBI", "cárcel", "corderos"],
 "Sexto sentido": ["muertos", "niño", "Bruce Willis", "fantasmas", "psicólogo"],
 "The Truman Show": ["Jim Carrey", "cámaras", "televisión", "programa", "falso"],
 "El gran hotel Budapest": ["conserje", "rosado", "Wes Anderson", "cuadro", "botones"],
 "Chicas pesadas": ["secundaria", "rosado", "Lindsay Lohan", "miércoles", "Regina"],
 "¿Qué pasó ayer?": ["Las Vegas", "despedida", "tigre", "resaca", "bebé"],
 "Barbie": ["muñeca", "Ken", "rosado", "Margot Robbie", "plástico"],
 "Oppenheimer": ["bomba", "atómica", "Nolan", "científico", "guerra"],
 "Duna": ["arena", "desierto", "gusano", "Zendaya", "especia"],
 "Coco": ["México", "muertos", "guitarra", "Miguel", "abuela"],
 "Ratatouille": ["rata", "cocina", "París", "chef", "restaurante"],
 "Up: Una aventura de altura": ["globos", "casa", "viejo", "volar", "perro"],
 "WALL-E": ["robot", "basura", "espacio", "Pixar", "planta"],
 "Monsters, Inc.": ["puerta", "Sulley", "asustar", "Boo", "monstruo"],
 "Stranger Things": ["Once", "Demogorgon", "Netflix", "ochenta", "luces"],
 "Breaking Bad": ["droga", "química", "profesor", "Heisenberg", "Walter"],
 "Game of Thrones": ["dragón", "trono", "Jon Snow", "invierno", "Lannister"],
 "La casa de papel": ["robo", "máscara", "Profesor", "banco", "Tokio"],
 "El juego del calamar": ["Corea", "muñeca", "jugadores", "deuda", "triángulo"],
 "Merlina": ["Addams", "trenzas", "mano", "baile", "Jenna Ortega"],
 "La sociedad de la nieve": ["avión", "Andes", "uruguayos", "rugby", "montaña"],
 "El secreto de sus ojos": ["Darín", "Francella", "juzgado", "asesino", "estadio"],
 "Relatos salvajes": ["Darín", "avión", "casamiento", "grúa", "seis"],
 "El Eternauta": ["Darín", "nieve", "Buenos Aires", "historieta", "truco"],
 "Indiana Jones y los cazadores del arca perdida": ["látigo", "sombrero", "Harrison Ford", "arqueólogo", "víboras"],
 "Piratas del Caribe: La maldición del Perla Negra": ["Jack Sparrow", "Johnny Depp", "barco", "ron", "mar"],
 "Misión imposible": ["Tom Cruise", "agente", "mensaje", "máscara", "explota"],
 "Rápido y furioso": ["autos", "familia", "Vin Diesel", "Toretto", "carreras"],
 "Diario de una pasión": ["Ryan Gosling", "cuaderno", "lluvia", "memoria", "carta"],
 "Nueve reinas": ["Darín", "estampillas", "estafa", "hotel", "argentina"],
 "La máscara": ["Jim Carrey", "verde", "careta", "perro", "amarillo"],
 "Esperando la carroza": ["Mamá Cora", "empanadas", "velorio", "abuela", "argentina"],
 "El exorcista": ["cura", "demonio", "cabeza", "nena", "vómito"],
 "It": ["payaso", "globo", "Stephen King", "alcantarilla", "rojo"],
 "El conjuro": ["fantasma", "Warren", "muñeca", "casa", "aplauso"],
 "Scream": ["teléfono", "máscara", "cuchillo", "asesino", "grito"],
 "El viaje de Chihiro": ["Miyazaki", "chanchos", "baños", "japonesa", "bruja"],
 "Mi vecino Totoro": ["Miyazaki", "gato", "árbol", "paraguas", "japonesa"],
 "Your Name": ["cometa", "cuerpos", "japonesa", "sueño", "cambiar"],
 "Akira": ["moto", "Tokio", "rojo", "japonesa", "poderes"],
 "Spider-Man: Un nuevo universo": ["araña", "Miles", "multiverso", "Marvel", "telaraña"],
 "Cómo entrenar a tu dragón": ["Chimuelo", "vikingos", "volar", "Hipo", "alas"],
 "Kung Fu Panda": ["oso", "Po", "karate", "guerrero", "fideos"],
 "Madagascar": ["león", "pingüinos", "zoológico", "cebra", "isla"],
 "Mi villano favorito": ["Gru", "minions", "amarillo", "luna", "banana"],
 "La era de hielo": ["mamut", "ardilla", "bellota", "Sid", "frío"],
 "Los increíbles": ["superhéroes", "familia", "elástica", "capa", "Pixar"],
 "Intensamente": ["emociones", "Alegría", "Tristeza", "cabeza", "Pixar"],
 "Moana": ["mar", "Maui", "isla", "canoa", "Disney"],
 "Encanto": ["Bruno", "Mirabel", "Colombia", "casa", "magia"],
 "Aladdín": ["genio", "lámpara", "alfombra", "deseos", "Jasmín"],
 "Vikingos": ["Ragnar", "barco", "hacha", "nórdicos", "Odín"],
 "The Boys": ["superhéroes", "Homelander", "Butcher", "sangre", "capa"],
 "Cobra Kai": ["karate", "Daniel", "Johnny", "víbora", "Miyagi"],
 "Prison Break": ["cárcel", "tatuaje", "escapar", "hermano", "plano"],
 "Peaky Blinders": ["Tommy", "gorra", "Birmingham", "Shelby", "caballos"],
 "Grey's Anatomy": ["hospital", "médicos", "Meredith", "cirugía", "doctora"],
 "Bridgerton": ["duque", "baile", "Lady Whistledown", "vestidos", "casarse"],
 "Dr. House": ["médico", "bastón", "lupus", "hospital", "diagnóstico"],
 "Friends": ["Ross", "Rachel", "Joey", "café", "amigos"],
 "The Office": ["oficina", "Michael", "Dwight", "papel", "jefe"],
 "The Big Bang Theory": ["Sheldon", "Penny", "científicos", "bazinga", "nerds"],
 "How I Met Your Mother": ["Ted", "Barney", "madre", "paraguas", "hijos"],
 "El Chavo del 8": ["barril", "Quico", "vecindad", "Don Ramón", "torta de jamón"],
 "Casados con hijos": ["Pepe", "Moni", "Francella", "zapatos", "Argento"],
 "Los simuladores": ["Santos", "Ravenna", "Medina", "Lamponne", "operativo"],
 "The Walking Dead": ["zombis", "Rick", "Daryl", "caminantes", "Negan"],
 "Black Mirror": ["tecnología", "futuro", "celular", "capítulos", "espejo"],
 "Dexter": ["asesino", "sangre", "Miami", "forense", "barco"],
 "Dark": ["alemana", "tiempo", "cueva", "Jonas", "Winden"],
 "The Mandalorian": ["Grogu", "casco", "Star Wars", "bebé", "Yoda"],
 "The Last of Us": ["Ellie", "Joel", "hongos", "zombis", "videojuego"],
 "Lost": ["isla", "avión", "números", "Jack", "humo"],
 "The Witcher": ["Geralt", "monstruos", "brujo", "Henry Cavill", "espada"],
 "Los Simpson": ["Homero", "Bart", "amarillo", "Springfield", "dona"],
 "Dragon Ball Z": ["Goku", "esferas", "Saiyajin", "Vegeta", "Kamehameha"],
 "Naruto": ["ninja", "ramen", "zorro", "Sasuke", "Konoha"],
 "Attack on Titan": ["titanes", "muro", "Eren", "gigantes", "comer"],
 "Death Note": ["cuaderno", "nombre", "Light", "muerte", "manzana"],
 "One Piece": ["piratas", "Luffy", "sombrero", "goma", "tesoro"],
 "Pokémon": ["Pikachu", "Ash", "pokebola", "atrapar", "entrenador"],
 "Bob Esponja": ["Patricio", "piña", "mar", "hamburguesa", "amarillo"],
 "Arcane": ["Jinx", "Vi", "League of Legends", "hermanas", "azul"],
 "Phineas y Ferb": ["Perry", "verano", "Candace", "inventos", "ornitorrinco"],
 "Gravity Falls": ["Dipper", "Mabel", "misterio", "tío Stan", "diario"],
 "Hannah Montana": ["Miley", "peluca", "cantante", "secreto", "famosa"],
 "Kim Possible": ["Ron", "espía", "colorada", "Rufus", "porrista"],
 "Patoaventuras": ["pato", "monedas", "sobrinos", "Rico McPato", "avaro"],
 "Lilo y Stitch, la serie": ["Hawái", "azul", "extraterrestre", "experimentos", "ohana"],
};
// Más títulos para que el autocompletar del celular despiste
export const SENUELOS = ['Rápido y furioso','Misión imposible','Indiana Jones','Piratas del Caribe','El conjuro','It','Los Simpson: La película','Friends','The Office','Lost','Dark','Peaky Blinders','Spider-Man','Los increíbles','Intensamente','Moana','Encanto','Nueve reinas','Whisky','Los simuladores','Casados con hijos','El laberinto del fauno','Amélie','Trainspotting','El gran Lebowski','Kung Fu Panda','Madagascar','Crepúsculo','Los juegos del hambre','El diablo viste a la moda','Búsqueda implacable','Top Gun','Náufrago','La máscara','Zoolander','El conde de Montecristo','Black Mirror','The Last of Us','Better Call Saul','House'];

// Escenas para DOBLAJE. desde: segundo en que arranca (el jugador puede correrlo desde el celular) · es:1 si se habla en español. Se suman solas las de LATINO
export const ESCENAS = [
 {t:'El señor de los anillos',n:'Gandalf no deja pasar a nadie',yt:'3bReJswiMGM',desde:55},
 {t:'Cuestión de honor',n:'La verdad y quién puede manejarla',yt:'9FnO3igOkOk',desde:35},
 {t:'Búsqueda implacable',n:'La llamada menos amable del cine',yt:'jZOywn1qArI',desde:6},
 {t:'Jerry Maguire',n:'Gritos por teléfono sobre plata',yt:'FFrag8ll85w',desde:90},
 {t:'Forrest Gump',n:'¡Corré, Forrest!',yt:'bSMxl1V8FSg',desde:30},
 {t:'Batman: El caballero de la noche',n:'El Guasón pregunta por qué tan serio',yt:'TC_gixd1ZP0',desde:50},
 {t:'El Imperio contraataca',n:'Una noticia familiar difícil',yt:'m1q2lgZNc4U',desde:150},
 {t:'El secreto de sus ojos',es:1,n:'Un pedacito del tráiler',yt:'hKa8U-8vsfU',desde:40},
 {t:'Relatos salvajes',es:1,n:'Un pedacito del tráiler',yt:'CzJM3jYKjAg',desde:20},
 {t:'La sociedad de la nieve',es:1,n:'Un pedacito del tráiler',yt:'l9tP4M8URhQ',desde:45},
];

export const FOLEY = [
 ['Titanic','El barco choca contra el iceberg'],['Tiburón','El tiburón se acerca nadando'],['Jurassic Park','El T-Rex camina y tiembla el vaso de agua'],['Star Wars','Pelea de sables láser'],
 ['Psicosis','La escena de la ducha'],['Rocky','Rocky entrenando con la bolsa'],['Rápido y furioso','Dos autos arrancan una picada'],['Los cazafantasmas','Atrapan un fantasma con los rayos'],
 ['El rey león','La estampida de los ñus'],['Mi pobre angelito','El ladrón pisa los adornos y resbala'],['WALL-E','El robot compacta basura'],['Volver al futuro','El auto llega a 140 y desaparece'],
 ['Whiplash','Solo de batería con el profesor gritando'],['E.T.','La bicicleta despega'],['Harry Potter','Partido de escobas voladoras'],['El conjuro','Se abre una puerta y no hay nadie'],
 ['Forrest Gump','Le salen volando los fierros de las piernas'],['Toy Story','Buzz «vuela» y rebota por todo el cuarto'],['Top Gun','Un avión pasa rozando la torre'],['Náufrago','Por fin prende el fuego'],
 ['El resplandor','Un hacha rompe la puerta'],['Scream','Suena el teléfono y alguien respira'],['La máscara','El tipo gira como un tornado'],['¿Qué pasó ayer?','Hay un tigre en el baño'],['Ratatouille','La rata corre por la cocina'],['Up','La casa despega con los globos'],['Shrek','El ogro come y eructa'],['Kung Fu Panda','El oso rueda por la escalera'],['Madagascar','Los pingüinos marchan'],['Akira','Una moto frena derrapando'],['Mi vecino Totoro','Un ronquido gigante en el bosque'],
 ['Game of Thrones','Un dragón escupe fuego'],['Breaking Bad','La casa rodante no arranca en el desierto'],['El juego del calamar','La muñeca gira la cabeza y todos se congelan'],['The Walking Dead','Un zombi araña la puerta'],['Stranger Things','Las lucecitas se prenden y se apagan'],['The Last of Us','Un infectado hace chasquidos en la oscuridad'],['El Eternauta','Cae la nieve y se rompe un vidrio'],['Peaky Blinders','Caballos por la calle empedrada'],['Vikingos','Los remos del barco y el cuerno de guerra'],['Prison Break','Hacen un pozo con una cuchara'],['Dr. House','El doctor camina rengueando con el bastón'],["Grey's Anatomy",'El corazón se para y lo reviven'],
 ['Friends','Suben un sillón por la escalera'],['The Office','Se traba la fotocopiadora'],['El Chavo del 8','El Chavo se mete en el barril y llora'],['Casados con hijos','Pepe se tira en el sillón y destapa el vino'],['Los Simpson','Homero se cae por el barranco'],['Dragon Ball Z','Un guerrero junta energía a los gritos'],['Naruto','Un ninja corre y desaparece en humo'],['Bob Esponja','Da vuelta hamburguesas y se ríe'],['Phineas y Ferb','Arman una montaña rusa en el fondo'],['Gravity Falls','Se abre un portal en el sótano'],['Hannah Montana','Miles de fans gritando'],['Patoaventuras','Un pato nada en monedas'],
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

// [título en castellano, dónde, original, categoría, 1 si es serie]
export const TRADUCTOR = [
 ['Mi pobre angelito','Latinoamérica','Home Alone','comedia'],['Duro de matar','Latinoamérica','Die Hard','accion'],['Este muerto está muy vivo','España',"Weekend at Bernie's",'comedia'],['¡Olvídate de mí!','España','Eternal Sunshine of the Spotless Mind','drama'],
 ['¿Qué pasó ayer?','Latinoamérica','The Hangover','comedia'],['Perdidos en Tokio','Latinoamérica','Lost in Translation','drama'],['Experto en diversión','Latinoamérica',"Ferris Bueller's Day Off",'comedia'],['Cadena perpetua','España','The Shawshank Redemption','drama'],
 ['Con faldas y a lo loco','España','Some Like It Hot','comedia'],['Tú a Boston y yo a California','España','The Parent Trap','disney'],['La fiera de mi niña','España','Bringing Up Baby','comedia'],['¿Y dónde está el piloto?','Latinoamérica','Airplane!','comedia'],
 ['El club de los cinco','España','The Breakfast Club','comedia'],['Amor sin escalas','Latinoamérica','Up in the Air','drama'],['Ligeramente embarazada','Latinoamérica','Knocked Up','comedia'],['Secreto en la montaña','Latinoamérica','Brokeback Mountain','drama'],
 ['Diario de una pasión','Latinoamérica','The Notebook','drama'],['Perros de la calle','Latinoamérica','Reservoir Dogs','accion'],['Supercool','Latinoamérica','Superbad','comedia'],['Vaselina','México','Grease','comedia'],['Soñando, soñando... triunfé patinando','España','Ice Princess','disney'],['El silencio de los inocentes','Latinoamérica','The Silence of the Lambs','terror'],
 ['El origen','Latinoamérica','Inception','fantasia'],['El hombre bicentenario','Latinoamérica','Bicentennial Man','fantasia'],['Día de la marmota','Latinoamérica','Groundhog Day','comedia'],['Atrapado en el tiempo','España','Groundhog Day','comedia'],['Quisiera ser grande','Latinoamérica','Big','comedia'],['Los juegos del destino','Latinoamérica','Silver Linings Playbook','drama'],['Buscando a Eva','España','Blast from the Past','comedia'],
 ['La princesa prometida','España','The Princess Bride','fantasia'],['La historia sin fin','Latinoamérica','The NeverEnding Story','fantasia'],['El joven manos de tijera','Latinoamérica','Edward Scissorhands','fantasia'],['El planeta de los simios','todos lados','Planet of the Apes','fantasia'],['Máxima velocidad','Latinoamérica','Speed','accion'],['Contracara','Latinoamérica','Face/Off','accion'],['Punto límite','Latinoamérica','Point Break','accion'],['Arma mortal','Latinoamérica','Lethal Weapon','accion'],
 ['El juego del miedo','Latinoamérica','Saw','terror'],['Diabólico','Latinoamérica','The Evil Dead','terror'],['Pesadilla en la calle del infierno','México','A Nightmare on Elm Street','terror'],['Un lugar en silencio','Latinoamérica','A Quiet Place','terror'],['Pecados capitales','Latinoamérica','Se7en','terror'],['La semilla del diablo','España',"Rosemary's Baby",'terror'],
 ['Mi villano favorito','Latinoamérica','Despicable Me','anime'],['Lluvia de hamburguesas','Latinoamérica','Cloudy with a Chance of Meatballs','anime'],['Pollitos en fuga','Latinoamérica','Chicken Run','anime'],['El cadáver de la novia','Latinoamérica','Corpse Bride','anime'],['Vecinos invasores','Latinoamérica','Over the Hedge','anime'],['El viaje de Chihiro','todos lados','Sen to Chihiro no Kamikakushi','anime'],
 ['Enredados','Latinoamérica','Tangled','disney'],['Intensamente','Latinoamérica','Inside Out','disney'],['Grandes héroes','Latinoamérica','Big Hero 6','disney'],['Valiente','Latinoamérica','Brave','disney'],['Ralph, el demoledor','Latinoamérica','Wreck-It Ralph','disney'],['Las locuras del emperador','Latinoamérica',"The Emperor's New Groove",'disney'],
 ['El auto fantástico','Latinoamérica','Knight Rider','accion',1],['Los magníficos','Latinoamérica','The A-Team','accion',1],['El equipo A','España','The A-Team','accion',1],['Los ángeles de Charlie','todos lados',"Charlie's Angels",'accion',1],['Guardianes de la bahía','Latinoamérica','Baywatch','accion',1],['Dimensión desconocida','Latinoamérica','The Twilight Zone','terror',1],
 ['Los años maravillosos','Latinoamérica','The Wonder Years','drama',1],['Esposas desesperadas','Latinoamérica','Desperate Housewives','drama',1],['La casa de la pradera','España','Little House on the Prairie','drama',1],['La reportera del crimen','Latinoamérica','Murder, She Wrote','drama',1],['Sala de urgencias','Latinoamérica','ER','drama',1],
 ['El príncipe del rap','Latinoamérica','The Fresh Prince of Bel-Air','comedia',1],['Tres por tres','Latinoamérica','Full House','comedia',1],['La niñera','Latinoamérica','The Nanny','comedia',1],['El show de los 70','Latinoamérica',"That '70s Show",'comedia',1],['Dos hombres y medio','todos lados','Two and a Half Men','comedia',1],
 ['Mi bella genio','Latinoamérica','I Dream of Jeannie','fantasia',1],['Hechizada','Latinoamérica','Bewitched','fantasia',1],['Los expedientes secretos X','Latinoamérica','The X-Files','fantasia',1],['El increíble Hulk','todos lados','The Incredible Hulk','fantasia',1],['Viaje a las estrellas','Latinoamérica','Star Trek','fantasia',1],
 ['Los caballeros del Zodiaco','todos lados','Saint Seiya','anime',1],['Súper Campeones','Latinoamérica','Captain Tsubasa','anime',1],['Los padrinos mágicos','Latinoamérica','The Fairly OddParents','anime',1],['Los Supersónicos','Latinoamérica','The Jetsons','anime',1],['Padre de familia','Latinoamérica','Family Guy','anime',1],['Los Picapiedra','todos lados','The Flintstones','anime',1],
 ['Patoaventuras','todos lados','DuckTales','disney',1],['Zack y Cody: Gemelos en acción','Latinoamérica','The Suite Life of Zack & Cody','disney',1],['Los hechiceros de Waverly Place','Latinoamérica','Wizards of Waverly Place','disney',1],['Es tan Raven','Latinoamérica',"That's So Raven",'disney',1],['¡Buena suerte, Charlie!','Latinoamérica','Good Luck Charlie','disney',1],
];

// Cinco de Memoria cuando la sala eligió pocas categorías: cinco personajes de ese título
export const PERSONAJES = `Avengers: Endgame|Iron Man,Thor,Hulk,Viuda Negra,Capitán América,Thanos,Hawkeye,Nebula,Rocket,Ant-Man
Piratas del Caribe: La maldición del Perla Negra|Jack Sparrow,Will Turner,Elizabeth Swann,Barbossa,Gibbs,Norrington,Pintel,Ragetti
Batman: El caballero de la noche|Batman,Guasón,Alfred,Harvey Dent,Rachel,Gordon,Lucius Fox,Lau
Matrix|Neo,Trinity,Morfeo,Agente Smith,Cypher,Tank,Dozer,Oráculo,Switch,Apoc
El padrino|Vito,Michael,Sonny,Fredo,Tom Hagen,Connie,Kay,Clemenza,Luca Brasi,Sollozzo
Titanic|Jack,Rose,Cal,Ruth,Molly Brown,Fabrizio,Capitán Smith,Lovejoy,Thomas Andrews
Forrest Gump|Forrest,Jenny,Teniente Dan,Bubba,la mamá,Forrest hijo
Esperando la carroza|Mamá Cora,Antonio,Nora,Sergio,Elvira,Jorge,Susana,Emilia,Matilde
Mi pobre angelito|Kevin,Harry,Marv,Kate,Buzz,Peter,Fuller,el viejo Marley
¿Qué pasó ayer?|Phil,Stu,Alan,Doug,Mr. Chow,Jade,Tracy,Mike Tyson
It|Pennywise,Bill,Beverly,Richie,Eddie,Ben,Mike,Stan,Georgie,Henry Bowers
Scream|Sidney,Gale,Dewey,Tatum,Randy,Billy,Stu,Casey,Ghostface
El resplandor|Jack,Wendy,Danny,Dick Hallorann,Lloyd,Grady,las gemelas
Harry Potter y la piedra filosofal|Harry,Ron,Hermione,Hagrid,Dumbledore,Snape,Draco,McGonagall,Quirrell,Neville
El señor de los anillos: La comunidad del anillo|Frodo,Sam,Gandalf,Aragorn,Legolas,Gimli,Boromir,Merry,Pippin,Gollum
Star Wars|Luke,Leia,Han Solo,Chewbacca,Darth Vader,Obi-Wan,R2-D2,C-3PO,Tarkin
Shrek|Shrek,Burro,Fiona,Lord Farquaad,Dragona,Jengibre,Pinocho,los tres chanchitos
Kung Fu Panda|Po,Shifu,Oogway,Tigresa,Mono,Víbora,Mantis,Grulla,Tai Lung,Señor Ping
Madagascar|Alex,Marty,Melman,Gloria,Rey Julien,Mort,Maurice,Skipper,Cabo,Kowalski
Toy Story|Woody,Buzz,Rex,Slinky,Sr. Cara de Papa,Hamm,Bo Peep,Andy,Sid
El rey león|Simba,Mufasa,Scar,Timón,Pumba,Nala,Rafiki,Zazú,Sarabi,Shenzi
Intensamente|Alegría,Tristeza,Furia,Temor,Desagrado,Riley,Bing Bong
Los increíbles|Bob,Helen,Violeta,Dash,Jack-Jack,Síndrome,Edna Moda,Frozono,Mirage
La casa de papel|Tokio,Río,Berlín,Nairobi,Denver,Moscú,Helsinki,El Profesor,Lisboa,Estocolmo
Cobra Kai|Johnny,Daniel,Miguel,Robby,Samantha,Tory,Halcón,Kreese,Demetri,Terry Silver
The Boys|Homelander,Butcher,Hughie,Starlight,Frenchie,Kimiko,A-Train,The Deep,Black Noir,Queen Maeve
Breaking Bad|Walter,Jesse,Skyler,Hank,Marie,Saul,Gus,Mike,Walter Jr.,Tuco
Peaky Blinders|Tommy,Arthur,John,Polly,Ada,Michael,Alfie,Grace,Campbell,Finn
Game of Thrones|Jon Snow,Daenerys,Tyrion,Cersei,Jaime,Arya,Sansa,Bran,Ned,Hodor
Grey's Anatomy|Meredith,Derek,Cristina,Izzie,Alex,George,Bailey,Webber,Callie,Arizona
Friends|Ross,Rachel,Monica,Chandler,Joey,Phoebe,Gunther,Janice,Mike,Emily
The Office|Michael,Dwight,Jim,Pam,Kevin,Angela,Oscar,Stanley,Creed,Toby
El Chavo del 8|El Chavo,Quico,La Chilindrina,Don Ramón,Doña Florinda,Señor Barriga,Doña Clotilde,Profesor Jirafales,Ñoño,Popis
Casados con hijos|Pepe,Moni,Paola,Coqui,María Elena,Dardo,Fatiga
Stranger Things|Once,Mike,Dustin,Lucas,Will,Joyce,Hopper,Nancy,Steve,Max
The Walking Dead|Rick,Daryl,Michonne,Carol,Glenn,Maggie,Negan,Carl,Shane,Hershel
Merlina|Merlina,Enid,Homero,Morticia,Pericles,Dedos,Weems,Tyler,Xavier,Bianca
El juego del calamar|Gi-hun,Sang-woo,Sae-byeok,Ali,Il-nam,Deok-su,Mi-nyeo,Front Man
Lost|Jack,Kate,Sawyer,Locke,Hurley,Sayid,Sun,Jin,Claire,Ben
The Last of Us|Joel,Ellie,Tess,Tommy,Bill,Frank,Marlene,Sarah,Henry,Sam
Los Simpson|Homero,Marge,Bart,Lisa,Maggie,Flanders,Moe,Barney,Señor Burns,Krusty
Dragon Ball Z|Goku,Vegeta,Gohan,Piccolo,Krilin,Bulma,Trunks,Freezer,Cell,Majin Boo
Naruto|Naruto,Sasuke,Sakura,Kakashi,Jiraiya,Hinata,Itachi,Gaara,Shikamaru,Rock Lee
Bob Esponja|Bob Esponja,Patricio,Calamardo,Arenita,Don Cangrejo,Plankton,Gary,Perlita,Señora Puff
Phineas y Ferb|Phineas,Ferb,Candace,Perry,Doofenshmirtz,Isabella,Baljeet,Buford,Jeremy,Vanessa
Gravity Falls|Dipper,Mabel,Tío Stan,Soos,Wendy,Bill Clave,Gideon,Ford,Pato
Hannah Montana|Miley,Lilly,Oliver,Jackson,Robby Ray,Rico
Patoaventuras|Rico McPato,Hugo,Paco,Luis,Joe McQuack,Rosita,Gansita,Chicos Malos,Mágica
Kim Possible|Kim,Ron,Rufus,Wade,Shego,Dr. Drakken,Bonnie`.split('\n').map(l => { const [t, p] = l.split('|'); return [t, p.split(',')]; });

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
