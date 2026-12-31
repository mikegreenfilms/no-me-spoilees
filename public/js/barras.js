// «Código de Barras con Peluca»: cada personaje es una columna de colores, de la cabeza a los pies.
// Una línea por personaje: [!]Nombre~otro nombre|alto[xancho]|color cuánto qué es, color cuánto qué es…
// Los que están bajo un mismo «# Título» salen juntos (hay que decir la peli o serie). Los que empiezan con ! también salen solos.
export const TINTA = { negro: '#17141c', blanco: '#fffdf8', gris: '#8f93a3', plata: '#c3c9d6', rojo: '#e3262e', bordo: '#7d1f33', naranja: '#f47a20', cobre: '#b5532a', amarillo: '#ffd21f', rubio: '#f6dc7a', dorado: '#d9a520', crema: '#efd9a7', piel: '#f3c49d', tostada: '#b97b4e', oscura: '#7a4a30', marron: '#6b3f24', verde: '#2f9e44', verdeosc: '#4a5d2a', lima: '#a5d63a', turquesa: '#1fb5ac', celeste: '#6cc4f0', azul: '#1f5fd0', azulosc: '#1d2b63', violeta: '#6a2fb0', lila: '#b79be8', rosa: '#f79ac0', fucsia: '#e5298a' };
const DATOS = `
# Los Simpson
!Homero Simpson~Homero|10|amarillo 3 la pelada, crema 1 la barba de ayer, blanco 3 la camisa, azul 3 el pantalón, gris .7 los zapatos
!Marge Simpson~Marge|14|azul 5.4 el peinado, amarillo 2.2 la cara, rojo .5 el collar, amarillo .8 los hombros, lima 4.6 el vestido, rojo .6 los zapatos
!Bart Simpson~Bart|7|amarillo 2.8 la cabeza, naranja 2 la remera, azul 1.5 el short, amarillo .6 las piernas, celeste .5 los championes
Lisa Simpson~Lisa|6.4|amarillo 2.8 el pelo y la cara, blanco .5 el collar, rojo 2.4 el vestido, amarillo .8 las piernas, rojo .4 los zapatos
Maggie Simpson~Maggie|4|celeste .5 el moño, amarillo 1.7 la cara, rojo .5 el chupete, celeste 2 el enterito
# Scooby-Doo
Fred|10|rubio 1 el pelo, piel 1.6 la cara, naranja .5 el pañuelo, blanco 3 el buzo, azul 3.2 el jean, marron .5 los zapatos
Daphne~Dafne|9.6|naranja 1.4 el pelo, piel 1.5 la cara, verde .5 el pañuelo, violeta 3.4 el vestido, rosa 1.9 las medias, violeta .5 los zapatos
!Vilma~Velma|8.4|marron 1.2 el pelo, piel 1.6 la cara, naranja 2.8 el buzo, bordo 1.4 la pollera, naranja 1.5 las medias, rojo .5 los zapatos
!Shaggy|10.6|cobre 1.2 el pelo, piel 1.7 la cara, lima 3.2 la remera, bordo 3.4 el pantalón, negro .5 los zapatos
!Scooby-Doo~Scooby|6.6|marron 2.6 la cabeza, celeste .6 el collar, marron 3.8 el resto del perro
# Las Tortugas Ninja
Leonardo~Leo|8|verde 1 la pelada, azul .8 el antifaz, verde .9 la cara, dorado 2.4 la panza, marron .6 el cinturón, verde 2 las patas
Rafael~Raphael~Rafa|8|verde 1 la pelada, rojo .8 el antifaz, verde .9 la cara, dorado 2.4 la panza, marron .6 el cinturón, verde 2 las patas
Donatello|8.6|verde 1 la pelada, violeta .8 el antifaz, verde .9 la cara, dorado 2.6 la panza, marron .6 el cinturón, verde 2.2 las patas
Miguel Ángel~Michelangelo~Mikey|7.6|verde 1 la pelada, naranja .8 el antifaz, verde .9 la cara, dorado 2.2 la panza, marron .6 el cinturón, verde 1.9 las patas
# Winnie Pooh
!Winnie Pooh~Pooh~Winnie|7x1.4|dorado 2.8 la cabeza, rojo 1.9 la remera, dorado 2.4 la panza y las patas
Tigger~Tigre|9|naranja .8 la cabeza, negro .25 raya, naranja .6 la frente, crema .8 el hocico, naranja .7 el cuello, negro .25 raya, naranja .7 el pecho, negro .25 raya, naranja .7 la panza, negro .25 raya, naranja 1.2 las patas
Igor~Eeyore|6x1.4|negro .6 el flequillo, gris 1.6 la cabeza, crema .8 el hocico, gris 2.6 el cuerpo triste
Piglet~Puerquito|3.8|rosa 1.6 la cabeza, fucsia 1.4 el trajecito, rosa .8 las patitas
# Popeye
!Popeye|8.4|blanco .8 la gorra, piel 1.7 la cara, negro 2.4 la camisa, rojo .3 el borde, celeste 2.4 el pantalón, marron .8 los zapatos
!Olivia~Oliva~Olive|11x.8|negro 1.4 el rodete, piel 1.4 la cara, rojo 3.2 la camisa, negro 3.2 la pollera, piel 1 las canillas, marron .7 los zapatones
Brutus~Bluto|10.4x1.5|negro .8 el pelo, piel 1 la cara, negro 1.3 la barba, bordo 3 la remera, azulosc 3.2 el pantalón, negro .7 los zapatos
# La Pantera Rosa
!La Pantera Rosa~Pantera Rosa|13|rosa 1.3 las orejas y la frente, amarillo .6 los ojos, rosa .6 el hocico, rojo .3 la nariz, rosa 8 todo lo demás
# Los Picapiedra
!Pedro Picapiedra~Pedro~Fred Flintstone|9x1.3|negro .9 el pelo, piel 1 la cara, crema .8 la barba, celeste .6 la corbata, naranja 3.2 la piel de tigre, piel 2 las piernas descalzas
Vilma Picapiedra|8.6|naranja 1.1 el rodete, piel 1.3 la cara, blanco .5 el collar de piedras, blanco 3.2 el vestido, piel 2 las piernas
!Pablo Mármol~Pablo|7x1.2|rubio .9 el pelo, piel 1.6 la cara, marron 2.8 la piel de bicho, piel 1.5 las piernas
Betty Mármol~Betty|8.4|negro 1 el pelo, celeste .4 el moño, piel 1.3 la cara, celeste 3 el vestido, piel 1.9 las piernas
# Bob Esponja
!Bob Esponja|7x1.7|amarillo 4.2 la esponja, blanco .8 la camisa, marron 1.2 el pantalón, amarillo .9 las piernitas, blanco .6 las medias, negro .4 los zapatos
!Patricio Estrella~Patricio|8x1.5|rosa 5 la estrella, lima 1.7 el short, rosa 1 las patas
!Calamardo~Calamardo Tentáculos|9.6x.9|turquesa 3.8 la cabeza y la nariz, marron 2.2 la remera, turquesa 3.2 los tentáculos
Don Cangrejo|7x1.5|rojo 2.4 la cabeza, celeste 1.6 la camisa, azul 1.8 el pantalón, negro .5 los zapatos
# Dragon Ball Z
!Goku|10|negro 2 los pelos parados, piel 1.4 la cara, naranja 2.4 la casaca, azul .6 el cinturón, naranja 2.6 el pantalón, azul .9 las botas
!Vegeta|8.8|negro 1.9 los pelos parados, piel 1.3 la cara, blanco 2 la armadura, azulosc 2.4 la malla, blanco .9 las botas
Piccolo~Piccoro|11.6|blanco 1 el turbante, verde 1.5 la cara, violeta 3 la casaca, celeste .6 la faja, violeta 3 el pantalón, marron .7 los zapatos
!Majin Boo~Boo|10.6x1.5|rosa 2.8 la cabeza, violeta .7 la capa, rosa 1.8 la panza, negro .5 el cinturón, blanco 2.2 la bombacha de campo, dorado .8 las botas
# Naruto
!Naruto~Naruto Uzumaki|8.6|amarillo 1.4 el pelo, azul .5 la vincha, piel 1.3 la cara, azul .6 los hombros, naranja 4.2 el jogging, azul .6 las sandalias
Sasuke|9.4|negro 1.5 el pelo, azul .5 la vincha, piel 1.3 la cara, azulosc 2.3 la remera, blanco 1.7 el short, piel 1.2 las piernas, azul .6 las sandalias
Sakura|8.8|rosa 1.5 el pelo, piel 1.3 la cara, rojo 3 el vestido, verdeosc .8 la calza, piel 1.3 las piernas, azul .6 las sandalias
# Pokémon
!Pikachu|6x1.3|negro .5 las puntas de las orejas, amarillo 1.9 la cabeza, rojo .6 los cachetes, amarillo 3 la panza
# Power Rangers
Ranger rojo|10|rojo 1 el casco, negro .5 el visor, rojo .7 el casco, blanco .5 el cuello, rojo 2.4 el traje, blanco .5 el cinturón, rojo 2.6 el traje, blanco 1 las botas
Ranger amarilla|9.4|amarillo 1 el casco, negro .5 el visor, amarillo .7 el casco, blanco .5 el cuello, amarillo 2.2 el traje, blanco .5 el cinturón, amarillo 2.4 el traje, blanco 1 las botas
Ranger rosa|9.4|rosa 1 el casco, negro .5 el visor, rosa .7 el casco, blanco .5 el cuello, rosa 2.2 el traje, blanco .5 el cinturón, rosa 2.4 el traje, blanco 1 las botas
Ranger azul|10|azul 1 el casco, negro .5 el visor, azul .7 el casco, blanco .5 el cuello, azul 2.4 el traje, blanco .5 el cinturón, azul 2.6 el traje, blanco 1 las botas
Ranger verde|10.4|verde 1 el casco, negro .5 el visor, verde .7 el casco, dorado .7 el escudo, verde 2.4 el traje, blanco .5 el cinturón, verde 2.6 el traje, blanco 1 las botas
# Phineas y Ferb
Phineas|7|naranja .9 el pelo, piel 1.9 la cara, blanco .4 la remera, naranja .4 rayas, blanco .4 la remera, naranja .4 rayas, azul 1.4 el short, piel .7 las piernas, celeste .5 los championes
Ferb|9|verde 1.4 el pelo, piel 1.9 la cara, crema 1.2 la camisa, violeta 3.8 el pantalón altísimo, negro .5 los zapatos
Candace|10.4|naranja 2 el pelo, piel 1.6 la cara, rojo 1.8 la remera, blanco 1.5 la pollera, piel 1.4 las piernas, rojo 1.4 las medias, blanco .5 los zapatos
!Perry el ornitorrinco~Perry~Agente P|6.4x1.2|marron .9 el sombrero de agente, turquesa 1.5 la cabeza, naranja .7 el pico, turquesa 2.6 el cuerpo, naranja .5 las patas
# Kim Possible
!Kim Possible~Kim|10|naranja 1.7 el pelo, piel 1.5 la cara, negro 1.6 el top, piel .5 la panza, verdeosc 3.8 el pantalón, negro .7 las botas
Ron Imparable~Ron Stoppable~Ron|10|rubio 1.1 el pelo, piel 1.7 la cara, negro 2.6 el buzo, gris .4 el cinturón, verdeosc 3.4 el pantalón, negro .7 los championes
Rufus|2.6|rosa 2.6 la rata pelada
# Gravity Falls
!Dipper~Dipper Pines|7|blanco .6 la gorra, azul .5 la visera, marron .5 el pelo, piel 1.6 la cara, rojo .4 la remera, azulosc 1.5 el chaleco, gris 1.2 el short, blanco .4 las medias, negro .4 los championes
!Mabel~Mabel Pines|7.2|fucsia .4 la vincha, marron 1 el pelo, piel 1.6 la cara, rosa 2.1 el buzo de lana, violeta 1.2 la pollera, blanco .7 las medias, negro .4 los zapatos
Tío Stan~Stan~Stan Pines|11x1.2|bordo 1 el gorrito, gris .5 el pelo, piel 1.8 la cara, blanco .6 la camisa, rojo .5 el moño, negro 5.8 el traje, marron .6 los zapatos
Soos|10x1.5|cobre .9 la gorra, marron .4 el pelo, piel 1.6 la cara, verde 3.2 la remera, crema 2.6 la bermuda, piel .8 las piernas, marron .5 los zapatos
# Patoaventuras
!Rico McPato~Tío Rico~Scrooge|7|negro 1.3 la galera, blanco 1.2 la cabeza, naranja .7 el pico, azul 2.6 la levita, blanco .6 las plumas, naranja .5 las patas
Hugo|5|rojo .8 la gorra, blanco .9 la cabeza, naranja .6 el pico, rojo 1.5 la remera, blanco .7 las plumas, naranja .5 las patas
Paco|5|azul .8 la gorra, blanco .9 la cabeza, naranja .6 el pico, azul 1.5 la remera, blanco .7 las plumas, naranja .5 las patas
Luis|5|verde .8 la gorra, blanco .9 la cabeza, naranja .6 el pico, verde 1.5 la remera, blanco .7 las plumas, naranja .5 las patas
# El Chavo del 8
!El Chavo~Chavo|8|verde 1 la gorra con orejeras, piel 1.7 la cara, crema 1.7 la remera, cobre 1.8 el short, piel 1 las piernas, negro .7 los zapatos
!Quico~Kiko|9|celeste .3 la gorra, rojo .3 la gorra, amarillo .4 la gorra, piel 2 la cara y los cachetes, negro 1.8 la camisa de marinero, blanco .4 el borde, negro 1.4 el short, piel .8 las piernas, amarillo .9 las medias, negro .5 los zapatos
La Chilindrina~Chilindrina|7.8|cobre 1 las colitas, piel 1.6 la cara, rojo 1.5 el saquito, verde 2 el vestido, blanco .9 las medias, negro .6 los zapatos
Don Ramón~Ramón|10.4|celeste .8 el gorro, piel 1.8 la cara, negro 3 la remera, celeste 3.8 el jean, negro .7 los championes
# La casa de papel
!La banda~El atraco~Dalí|10|rojo .8 la capucha, crema 1.1 la careta, negro .3 el bigote, crema .4 el mentón, rojo 6.4 el mameluco, negro .8 las botas
# El juego del calamar
Guardia|10.4|fucsia .8 la capucha, negro 1.5 la careta, fucsia 2.4 el mameluco, negro .5 el cinturón, fucsia 3 el mameluco, negro .8 las botas
Jugador 456~Gi-hun|10|negro 1.1 el pelo, piel 1.6 la cara, turquesa 2.6 la campera, blanco .5 el número, turquesa 3.4 el jogging, blanco .6 las zapatillas
Guardia triángulo|10|fucsia .8 la capucha, negro 1.5 la careta, fucsia 2.3 el mameluco, negro .5 el cinturón, fucsia 2.9 el mameluco, negro .8 las botas
# Breaking Bad
Walter White~Walter~Heisenberg|10|amarillo .8 la capucha, gris 1.4 la máscara de gas, amarillo 3 el mameluco, celeste .7 los guantes, amarillo 3.2 el mameluco, celeste .6 las botitas
Jesse Pinkman~Jesse|9.4|amarillo .8 la capucha, gris 1.4 la máscara de gas, amarillo 2.7 el mameluco, celeste .7 los guantes, amarillo 3 el mameluco, celeste .6 las botitas
# Game of Thrones
!Daenerys Targaryen~Daenerys~Khaleesi|9.4|rubio 1.7 el pelo, piel 1.4 la cara, celeste 5.8 el vestido, marron .5 las sandalias
Jon Snow~Jon Nieve|10|negro 1.2 los rulos, piel 1 la cara, negro .5 la barba, gris 1.1 la piel del cuello, negro 5.6 la capa, marron .7 las botas
Rey de la Noche~Night King|10.6|celeste .5 los cuernitos, celeste 1.7 la cara, azul .3 los ojos, celeste .5 el mentón, negro 6.8 la armadura, gris .7 las botas
# Stranger Things
!Once~Eleven~Jane|8.6|marron .4 la cabeza rapada, piel 1.6 la cara, azul 1.4 la campera, rosa 2.2 el vestido, piel 1.2 las piernas, blanco 1 las medias, gris .5 los championes
Dustin|8.6|rojo .4 la gorra, blanco .5 la gorra, azul .4 la visera, marron .6 los rulos, piel 1.4 la cara, verde 2.4 la campera, crema 2.6 el pantalón, blanco .5 los championes
# The Mandalorian
Mando~Din Djarin~El mandaloriano|10.4|plata .8 el casco, negro .3 la visera, plata .8 el casco, plata 2 la armadura, marron .7 el cinturón, marron 2.6 el pantalón, plata 1 las canilleras, marron .8 las botas
!Grogu~Baby Yoda~Bebé Yoda|3.8x1.5|lima 1.7 las orejas y la cara, crema .4 la piel del cuello, tostada 2 la túnica
# Merlina
!Merlina Addams~Merlina~Wednesday|9|negro 1.2 las trenzas, blanco 1.4 la cara de nada, blanco .4 el cuello de la camisa, negro 5 el uniforme, blanco .4 las medias, negro .7 los zapatos
# Toy Story
!Woody|11|marron 1.2 el sombrero, piel 1.7 la cara, rojo .4 el pañuelo, amarillo 2 la camisa, marron .4 el cinturón, azul 3 el jean, marron 1.1 las botas
!Buzz Lightyear~Buzz|9.4x1.3|violeta .8 la capucha, piel 1.4 la cara, blanco 1 el cuello, lima .5 el pecho, blanco 1.3 el traje, negro .4 la cintura, blanco 2 las piernas, violeta .6 las botas
Jessie|10|rojo 1 el sombrero, naranja .5 la trenza, piel 1.5 la cara, amarillo .6 el canesú, blanco 1.4 la camisa, azul 1.2 el jean, blanco 2 las chaparreras de vaca, marron .8 las botas
Rex|11x1.5|verde 3 la cabeza, lima 3.4 la panza, verde 3 las patas
# Frozen
!Elsa|10|rubio 1.7 la trenza, piel 1.4 la cara, celeste 6.4 el vestido de hielo, blanco .5 los zapatos
Anna|9.4|cobre 1.5 las trenzas, piel 1.4 la cara, fucsia 2 la capa, negro 1 el chaleco, azul 3 la pollera, negro .6 las botas
!Olaf|6x1.2|marron .5 las ramitas, blanco 1.4 la cabeza, naranja .5 la zanahoria, blanco 1.4 el cuello, negro .3 el botón, blanco 1.8 la panza
# Monsters, Inc.
!Mike Wazowski~Mike|6x1.6|lima 1.4 la cabeza, blanco 1.2 el ojo, turquesa .5 el iris, lima 1.2 la boca, lima 1.6 las patitas
!Sulley~Sully|12x1.6|turquesa 2.4 la cabeza, violeta .6 manchas, turquesa 1.8 el pecho, violeta .6 manchas, turquesa 2 la panza, violeta .6 manchas, turquesa 2.2 las patas
Boo|4|negro .8 las colitas, piel 1.1 la cara, fucsia 1.8 la remerota, violeta .5 la calza
# Aladdín
!El Genio~Genio|13x1.4|negro .8 la colita, azul 2.6 la cabeza, azul 3 el pecho, dorado .5 las pulseras, rojo 1 la faja, celeste 3.4 el humo
!Jasmín~Jasmine~Yasmín|9.6|negro 1.4 el pelo, turquesa .4 la vincha, tostada 1.4 la cara, turquesa .9 el top, tostada .8 la panza, turquesa 3.8 el pantalón, dorado .5 los zapatos
Aladdín~Aladdin|10|rojo .8 el gorrito, negro .7 el pelo, tostada 1.6 la cara, violeta 2 el chaleco, bordo .5 la faja, crema 3.4 el pantalón remendado, tostada .5 los pies
# Intensamente
Alegría|10|azul 1.3 el pelo, amarillo 1.8 la cara, lima 4 el vestido, amarillo 2 las piernas
Tristeza|7x1.3|azul 1.4 el pelo, celeste 1.7 la cara, blanco 2 el buzo, azulosc 1.6 el pantalón, negro .4 los zapatos
Furia|6.4x1.6|naranja .6 el fuego, rojo 2.4 la cara, blanco 1.3 la camisa, marron 1.6 el pantalón, negro .4 los zapatos
Temor|11x.8|negro .4 el pelito, lila 3.4 la cara, azul 2.4 el chaleco, lila .6 las manos, violeta 3 el pantalón, negro .5 los zapatos
Desagrado|8.6|verde 1.6 el pelo, lima 1.8 la cara, fucsia .4 el pañuelo, verde 2.6 el vestido, violeta 1.4 las calzas, fucsia .5 los zapatos
# Los increíbles
Mr. Increíble~Bob|11x1.6|rubio .8 el pelo, negro .4 el antifaz, piel 1.4 la cara, rojo 3.4 el traje, amarillo .4 el cinturón, negro 1 la malla, rojo 2.4 las piernas, negro 1 las botas
Elastigirl~Helen|10x.9|cobre 1 el pelo, negro .4 el antifaz, piel 1.2 la cara, rojo 2.6 el traje, amarillo .4 el cinturón, negro .8 la malla, rojo 2.8 las piernas, negro 1 las botas
Violeta|8.4x.8|negro 1.2 el pelo, negro .4 el antifaz, piel 1.1 la cara, rojo 2 el traje, amarillo .4 el cinturón, negro .6 la malla, rojo 2 las piernas, negro .8 las botas
Dash|6|rubio .8 el pelo, negro .4 el antifaz, piel 1.1 la cara, rojo 1.4 el traje, amarillo .3 el cinturón, negro .4 la malla, rojo 1.2 las piernas, negro .6 las botas
# Buscando a Nemo
!Nemo|6x1.2|naranja 1.3 la cabeza, blanco .8 la franja, naranja 1.6 el medio, blanco .7 la franja, naranja 1 la cola, negro .3 la puntita
!Dory|7x1.2|azul 2 la cabeza, negro .8 la mancha, azul 2 el cuerpo, amarillo 1.5 la cola
# Shrek
!Shrek|11x1.6|verde 2.8 la cabeza, crema 1.4 la camisa, marron 2 el chaleco, crema .9 la camisa, bordo 2.4 las calzas, marron .8 los zapatones
!Fiona~Princesa Fiona|9.6x1.3|cobre 1.2 la trenza, lima 1.6 la cara, verde 6 el vestido, dorado .5 los zapatos
Burro|6.4x1.4|gris 2.4 la cabeza, blanco .9 el hocico, gris 3 el cuerpo, negro .4 las pezuñas
!El Gato con Botas~Gato con Botas~Gato|5|negro .7 el sombrero, amarillo .3 la pluma, naranja 1.4 la cara, negro .9 la capa, naranja 1 la panza, negro .3 el cinturón, marron .8 las botas
# Kung Fu Panda
!Po|10x1.7|negro .6 las orejas, blanco 1 la cabeza, negro .5 los ojos, blanco .9 los cachetes, negro 1.2 los hombros, blanco 2.6 la panza, dorado 1.6 el short, negro 1.6 las patas
# Mi villano favorito
!Un minion~Minion~Minions|5x1.2|negro .3 los tres pelitos, amarillo 1 la cabeza, gris .8 las antiparras, amarillo 1 la boca, azul 1.6 el jardinero, negro .4 los zapatos
!Gru|12x1.2|piel 3.2 la pelada y la nariz, gris .5 la bufanda, negro .3 raya, gris .5 la bufanda, negro 7 el sobretodo
Margo|7|marron 1.2 el pelo, negro .3 los lentes, piel 1.2 la cara, marron 1.4 la campera, verde 1.4 la pollera, blanco 1 las medias, rojo .5 los championes
# Spider-Man: Un nuevo universo
!Miles Morales~Miles|9|negro .8 la careta, blanco .5 los ojos, negro 1 la careta, rojo .9 la araña, negro 4.8 el traje, rojo .9 los championes
Spider-Gwen~Gwen~Gwen Stacy|9|blanco .7 la capucha, rosa .3 el borde, blanco .7 la careta, blanco 1.8 el pecho, negro 4.4 el traje, turquesa .8 las zapatillas de ballet
Peter Parker~Peter|10|rojo .7 la careta, blanco .5 los ojos, rojo 2.4 el pecho, azul 2 la malla, gris 2.4 el jogging viejo, rojo 1 las botas
# Avengers: Endgame
!Iron Man~Tony Stark|10|rojo .8 el casco, dorado 1.3 la careta, rojo .9 el pecho, celeste .5 la luz, rojo 1.6 la armadura, dorado 1.4 los muslos, rojo 1.8 las botas
!Hulk~Bruce Banner|12x1.9|negro .7 el pelo, verde 4.6 los músculos, violeta 2.8 el pantalón elástico, verde 1.8 las patas
!Capitán América~Capitan America~Steve Rogers|10|azul 1.1 la máscara, piel .7 la cara, azul 1 el pecho, blanco .5 la estrella, blanco .4 rayas, rojo .4 rayas, blanco .4 rayas, rojo .4 rayas, azul 2.8 el pantalón, rojo 1.2 las botas
Viuda Negra~Black Widow~Natasha|9|cobre 1.5 el pelo, piel 1.2 la cara, negro 5.8 el traje
Thor|11|rubio 1.4 el pelo, piel 1 la cara, plata .5 los discos, negro 2.6 la armadura, rojo .7 la capa, azulosc 3 el pantalón, plata 1 las botas
# Batman: El caballero de la noche
!Batman~Bruno Díaz|11|negro 1.7 la máscara con orejas, piel .6 el mentón, negro 2.6 el pecho, dorado .5 el cinturón, negro 5.2 la capa y las botas
El Guasón~Guasón~Joker|10.4|verde 1 el pelo, blanco 1.2 la cara, rojo .4 la sonrisa, blanco .3 el mentón, verde .9 el chaleco, violeta 3 el sobretodo, violeta 2.8 el pantalón, marron .6 los zapatos
# El Hombre Araña
!El Hombre Araña~Hombre Araña~Spider-Man~Peter Parker|10|rojo .8 la careta, blanco .5 los ojos, rojo 2.8 el pecho, azul 3.6 la malla, rojo 1.8 las botas
# Deadpool
!Deadpool~Wade Wilson|10|rojo .8 la careta, negro .6 las manchas, rojo 1.4 el pecho, negro 1 los costados, rojo .8 la panza, marron .5 el cinturón, rojo 3 las piernas, negro 1.2 las botas
# Kill Bill
!La Novia~Beatrix Kiddo~Uma Thurman|10|rubio 1.6 el pelo, piel 1.3 la cara, amarillo 2.6 la campera, negro .4 raya, amarillo 3.4 el pantalón, negro .3 raya, amarillo .6 las zapatillas
# Star Wars
!Chewbacca~Chewie|13x1.2|marron 3.6 el pelo, gris .7 la bandolera, marron 6.4 más pelo
Darth Vader~Vader|11.6|negro 3.4 el casco y el pecho, rojo .3 un botón, azul .3 otro botón, plata .3 más botones, negro 6 la capa
!Princesa Leia~Leia|8.6|marron 1 los rodetes, piel 1.3 la cara, blanco 5.8 el vestido
C-3PO~C3PO|10|dorado 9 todo de oro, plata 1.4 una pierna prestada
!R2-D2~R2D2~Arturito|5.6x1.4|plata 1 la cabeza, azul .5 el borde, blanco 1.2 el tacho, azul .5 los paneles, blanco 1.6 el tacho, azul .4 las patas
# Harry Potter y la piedra filosofal
Harry Potter~Harry|9|negro 1.2 el pelo, piel 1.4 la cara, rojo .4 la bufanda, dorado .4 la bufanda, rojo .4 la bufanda, negro 5 la túnica
Ron Weasley~Ron|10|naranja 1.2 el pelo, piel 1.5 la cara, rojo .4 la bufanda, dorado .4 la bufanda, rojo .4 la bufanda, negro 5.6 la túnica
Hermione Granger~Hermione|8.8|marron 1.6 los rulos, piel 1.3 la cara, rojo .4 la bufanda, dorado .4 la bufanda, rojo .4 la bufanda, negro 4.6 la túnica
# Avatar
!Neytiri~Jake Sully|14x.8|negro 1.4 las trenzas, celeste 1.8 la cara, azul 4 el cuerpo, tostada .7 el taparrabos, azul 5 las piernas larguísimas
# Volver al futuro
!Marty McFly~Marty|9.6|cobre 1 el pelo, piel 1.3 la cara, celeste .6 la campera de jean, rojo 2.2 el chaleco salvavidas, celeste 3.6 el jean, blanco .7 los championes
Doc Brown~Doc|10.6|blanco 1.4 los pelos, piel 1.4 la cara, blanco 6.4 el mameluco, gris .6 los zapatos
# It
!Pennywise~El payaso Eso~Payaso|11|naranja 1 los pelos, blanco 1.6 la cara, rojo .4 la sonrisa, plata 1.4 la gorguera, rojo .4 un pompón, plata 1.6 el traje, rojo .4 otro pompón, plata 3 el traje, gris .6 los zapatos
# Scream
!Ghostface~Cara de fantasma|10.6|negro .7 la capucha, blanco 1.2 la careta, negro .7 la boca abierta, blanco .4 el mentón, negro 7 la túnica
# El resplandor
Una gemela~Las gemelas|7.6|marron 1 el pelo, piel 1.4 la cara, celeste 1.4 el vestido, rosa .5 la cinta, celeste 1.8 la pollera, blanco 1.2 las medias, negro .4 los zapatos
La otra gemela|7.6|marron 1 el pelo, piel 1.4 la cara, celeste 1.4 el vestido, rosa .5 la cinta, celeste 1.8 la pollera, blanco 1.2 las medias, negro .4 los zapatos
# La máscara
!La Máscara~Stanley Ipkiss|10.4|amarillo 1 el sombrero, negro .3 la cinta, verde 1.5 la cara, blanco .5 los dientes, verde .3 el mentón, amarillo 6 el traje, blanco .6 los zapatos
# Barbie
!Barbie vaquera~Barbie|10|blanco .7 el sombrero, rubio 1.3 el pelo, piel 1.2 la cara, fucsia .4 el pañuelo, rosa 2 el chaleco, rosa 3.6 el pantalón, blanco .7 las botas
Ken playero~Ken|10.4|rubio 1 el pelo, tostada 3 la cara y los abdominales, celeste 1.8 la bermuda, tostada 2.6 las piernas, blanco .6 los patines
# Los cazafantasmas
Peter Venkman~Venkman|10|marron 1 el pelo, piel 1.4 la cara, crema 2.6 el mameluco, gris .5 el cinturón, crema 3.4 el mameluco, negro .8 las botas
Egon Spengler~Egon|10.4|cobre 1.4 el jopo, piel 1.4 la cara, crema 2.6 el mameluco, gris .5 el cinturón, crema 3.4 el mameluco, negro .8 las botas
Winston|10.2|negro 1 el pelo, oscura 1.4 la cara, crema 2.6 el mameluco, gris .5 el cinturón, crema 3.4 el mameluco, negro .8 las botas
Pegajoso~Slimer|5x1.6|lima 5 el moco volador
# Forrest Gump
!Forrest Gump~Forrest|10|marron .5 el pelo, piel 1.6 la cara, celeste .8 la camisa a cuadros, crema 6 el traje, blanco .7 los championes con barro
# Guasón
!Arthur Fleck~Arthur~Guasón~Joker|10|verde 1.2 el pelo, blanco 1 la cara, rojo .4 la sonrisa, blanco .3 el mentón, verde .4 la camisa, naranja 1.2 el chaleco, bordo 4.6 el traje, marron .6 los zapatos
# Rocky
!Rocky Balboa~Rocky|10|negro 1 el pelo, piel 3.2 la cara y el pecho, rojo .9 los guantes, blanco 1.6 el short, rojo .3 la raya, piel 1.6 las piernas, negro .9 las botas
# La La Land
Mia|9.4|cobre 1.6 el pelo, piel 1.4 la cara, amarillo 3 el vestido, piel 2 las piernas, azul .5 los zapatos
Sebastian|10|cobre .9 el pelo, piel 1.4 la cara, blanco 2.2 la camisa, negro .5 la corbata, azulosc 3.6 el pantalón, blanco .6 los zapatos`;

export const BARRAS = DATOS.split('\n# ').filter(x => x.trim()).map(b => { const [t, ...l] = b.replace(/^#? ?/, '').trim().split('\n'); return { t, q: l.map(x => { const [n, m, b] = x.replace('!', '').split('|'), [al, an = 1] = m.split('x').map(Number), [nombre, ...alias] = n.split('~'); return { n: nombre, alias, solo: x[0] === '!', al, an, b: b.split(', ').map(y => { const [, c, k, q] = y.match(/^(\S+) (\S+) (.+)$/); return { c, k: +k, q }; }) }; }) }; });
// Las preguntas posibles: el grupo entero (si son dos o más) y cada personaje que se reconoce solo
export const preguntas = l => l.flatMap(e => [...(e.q.length > 1 ? [{ t: e.t, id: e.t, q: e.q, grupo: true }] : []), ...e.q.filter(p => p.solo).map(p => ({ t: e.t, id: p.n, q: [p] }))]);
export const NOMBRES = BARRAS.flatMap(e => [e.t, ...e.q.map(p => p.n)]);
