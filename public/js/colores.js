// Se Destiñó en el Lavarropas: personajes y objetos con un color inconfundible, al que el juego se lo borra.
// Las imágenes no están en el proyecto: se piden en el momento a Wikipedia y Wikimedia Commons.
export const PALETA = { rojo: [0, '#e5322d'], naranja: [24, '#ff8a1f'], amarillo: [50, '#ffd21f'], verde: [115, '#35ae49'], turquesa: [176, '#1fc0b4'], celeste: [200, '#62c6f7'], azul: [225, '#2b50d6'], violeta: [272, '#8b45d8'], rosa: [330, '#ff7fbf'], marrón: [25, '#8a5530'] };
// cuánto se abre cada color a los costados del suyo (en grados): lo que cae adentro se destiñe
const RANGO = { rojo: [-22, 17], naranja: [-19, 19], amarillo: [-17, 18], verde: [-48, 45], turquesa: [-26, 22], celeste: [-25, 28], azul: [-32, 32], violeta: [-35, 34], rosa: [-38, 26] };
// colores que se confunden entre sí: no salen juntos entre las cuatro opciones
const PARECIDO = { rojo: ['naranja', 'marrón'], naranja: ['rojo', 'amarillo', 'marrón'], amarillo: ['naranja'], verde: ['turquesa'], turquesa: ['verde', 'celeste', 'azul'], celeste: ['turquesa', 'azul'], azul: ['celeste', 'turquesa'], violeta: [], rosa: [], marrón: ['rojo', 'naranja'] };
export function opciones(color, mezcla) { const no = new Set([color, ...PARECIDO[color], 'marrón']), l = []; for (const c of mezcla(Object.keys(PALETA))) if (l.length < 3 && !no.has(c)) l.push(c); return mezcla([color, ...l]); }

const rampa = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// Devuelve { gris, color, parte }: dos lienzos iguales salvo por el color borrado, y qué porción de la figura se destiñó
export function destiñe(img, color, ajuste = '') {
  const [centro, ancho, piso] = ajuste.split('/').map(x => x === '' ? NaN : +x), h0 = Number.isFinite(centro) ? centro : PALETA[color][0], [a0, b0] = Number.isFinite(ancho) ? [-ancho, ancho] : RANGO[color], smin = Number.isFinite(piso) ? piso / 100 : .2;
  const k = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight)), w = Math.round(img.naturalWidth * k), h = Math.round(img.naturalHeight * k), nuevo = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const C = nuevo(), x = C.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h); const D = x.getImageData(0, 0, w, h), d = D.data, N = w * h, m = new Float32Array(N); let fig = 0, sum = 0;
  for (let i = 0; i < N; i++) {
    const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2], al = d[i * 4 + 3]; if (al < 20) continue; const M = Math.max(r, g, b), c = M - Math.min(r, g, b); if (M < 242 || c > 12) fig++; if (c < 6) continue;
    let H = M === r ? ((g - b) / c) % 6 : M === g ? (b - r) / c + 2 : (r - g) / c + 4; H = H * 60; let q = ((H - h0) % 360 + 540) % 360 - 180; const S = c / M;
    m[i] = rampa(a0 - 9, a0, q) * (1 - rampa(b0, b0 + 9, q)) * rampa(smin * .55, smin, S) * rampa(14, 34, M); sum += m[i] > .5 ? 1 : 0;
  }
  // se ensancha un par de píxeles para que no quede un filo de color delatando la respuesta
  const R = Math.max(1, Math.round(Math.max(w, h) / 260)), p = new Float32Array(N), q = new Float32Array(N);
  for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { let v = 0; for (let e = -R; e <= R; e++) { const j = i + e; if (j >= 0 && j < w) v = Math.max(v, m[y * w + j]); } p[y * w + i] = v; }
  for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { let v = 0; for (let e = -R; e <= R; e++) { const j = y + e; if (j >= 0 && j < h) v = Math.max(v, p[j * w + i]); } q[y * w + i] = v; }
  const G = nuevo(), E = x.createImageData(w, h), g = E.data;
  for (let i = 0; i < N; i++) { const r = d[i * 4], v = d[i * 4 + 1], b = d[i * 4 + 2], l = r * .3 + v * .59 + b * .11, t = q[i]; let o = l; if (m[i] > .3) { const M = Math.max(r, v, b); o = l * .55 + (l * .5 + M * .5) * .45; } g[i * 4] = r + (o - r) * t; g[i * 4 + 1] = v + (o - v) * t; g[i * 4 + 2] = b + (o - b) * t; g[i * 4 + 3] = d[i * 4 + 3]; }
  G.getContext('2d').putImageData(E, 0, 0); return { color: C, gris: G, parte: sum / Math.max(1, fig) };
}

// título | qué se destiñó | color | archivo en Wikipedia o Commons | ajuste opcional: tono/ancho/saturación mínima
export const DESTEÑIDOS = `Los Simpson|la piel de Homero Simpson|amarillo|Homer_Simpson_2006.png
Los Simpson|el pelo de Marge Simpson|azul|Marge Simpson.png
Los Simpson|el vestido de Lisa Simpson|rojo|Lisa_Simpson.png
Los Simpson|la remera de Bart Simpson|rojo|Bart_Simpson_200px.png|10/20/20
Los Simpson|el enterito de Maggie Simpson|celeste|Maggie_Simpson.png
Los Simpson|la piel de Ned Flanders|amarillo|Ned_Flanders.png
Bob Esponja|el cuerpo de Bob Esponja|amarillo|SpongeBob_character.svg
Bob Esponja|la piel de Patricio Estrella|rosa|Patrick_Star_character.png
Bob Esponja|la piel de Don Cangrejo|rojo|Mr_Krabs_character.png
Bob Esponja|la piel de Calamardo|turquesa|Squidward Tentacles.svg|165/40/6
Shrek|la piel de Shrek|verde|Shrek_(character).png|78/30/15
Shrek|el vestido de Fiona|verde|Princess_Fiona.png
Mi villano favorito|la piel de los Minions|amarillo|Minion_sculpture_in_Brisbane,_2024.jpg
Sonic|el pelaje de Sonic|azul|Sonic_modern_and_classic_designs.png
Sonic|el pelaje de Knuckles|rojo|Knuckles_the_Echidna.png
Sonic|el pelaje de Tails|naranja|Miles_"Tails"_Prower_Sonic_and_All-Stars_Racing_Transformed.png
Sonic|el saco del Dr. Robotnik|rojo|Doctor_EggmanSDT.png
Super Mario Bros.: La película|la gorra de Mario|rojo|Mario_by_Shigehisa_Nakaue.png
Super Mario Bros.: La película|la gorra de Luigi|verde|Luigi by Shigehisa Nakaue.png
Super Mario Bros.: La película|el vestido de la princesa Peach|rosa|Princess_Peach_Stock_Art.png
Super Mario Bros.: La película|la piel de Yoshi|verde|Yoshi_(Nintendo_character).png
Super Mario Bros.: La película|el overol de Wario|violeta|Wario.png
Super Mario Bros.: La película|las manchas del sombrero de Toad|rojo|Toad_by_Shigehisa_Nakaue.png
Pokémon|la piel de Pikachu|amarillo|Pokémon_Pikachu_art.png
Pokémon|la piel de Charizard|naranja|Pokémon_Charizard_art.png
Pokémon|la piel de Charmander|naranja|Charmander.png
Pokémon|la piel de Bulbasaur|turquesa|Pokémon_Bulbasaur_art.png
Pokémon|la piel de Squirtle|celeste|Pokémon_Squirtle_art.png
Pokémon|la piel de Jigglypuff|rosa|Pokémon_Jigglypuff_art.png|345/25/6
Pokémon|la piel de Gengar|violeta|Pokémon_Gengar_art.png
Pokémon|la piel de Psyduck|amarillo|Pokémon_Psyduck_art.png
Pokémon|la cola de Mewtwo|violeta|Pokémon_Mewtwo_art.png
Pokémon|la ropa de Ash|azul|Ash_Ketchum_Journeys.png
Aladdín|la piel del Genio|azul|The_Genie_Aladdin.png
Aladdín|la ropa de Jazmín|turquesa|Jasmine_(Aladdin).png
Aladdín|las plumas de Iago|rojo|IagoDisneyCharacter.png
Aladdín|el chaleco de Aladdín|violeta|Aladdin_Disney_pose.png
Lilo y Stitch, la serie|el pelaje de Stitch|azul|Stitch_(Lilo_&_Stitch).svg
Winnie Pooh|el pelaje de Winnie Pooh|amarillo|Winniethepooh.png
Winnie Pooh|la remera de Winnie Pooh|rojo|Winniethepooh.png
Garfield|el pelaje de Garfield|naranja|Garfield_the_Cat.svg
La Pantera Rosa|el pelaje de la Pantera Rosa (pensalo bien)|rosa|Pink_Panther.png
Los Pitufos|el gorro de Papá Pitufo|rojo|Papa_smurf-comics_version.png
Los Pitufos|el pelo de Pitufina|amarillo|Smurfette-comics_version.png
Looney Tunes|las plumas de Piolín|amarillo|Tweety.svg
Looney Tunes|el casco de Marvin el Marciano|verde|Marvin_the_Martian.svg
Scooby-Doo|la remera de Shaggy|verde|ShaggyRogers.png|75/28/15
Scooby-Doo|el suéter de Vilma|naranja|Velma_Dinkley.png
Scooby-Doo|el vestido de Daphne|violeta|Daphne_Blake.png
Scooby-Doo|el pelo de Daphne|naranja|Daphne_Blake.png
Scooby-Doo|el pañuelo de Fred|naranja|Fred_Jones.png
Dragon Ball Z|el traje de Goku|naranja|GokumangaToriyama.png
Dragon Ball Z|el traje de Vegeta|azul|Vegeta_Dragon_Ball.jpg
Dragon Ball Z|la ropa de Piccolo|violeta|Piccolo_Dragon_Ball.png|255/40/15
Dragon Ball Z|el traje de Krilin|naranja|Kuririn.png
Dragon Ball Z|la piel de Cell|verde|Cell_lithograph.png
Naruto|la ropa de Naruto|naranja|NarutoUzumaki.png
Naruto|el pelo de Sakura|rosa|SakuraKishimoto.jpg
Naruto|el pelo de Gaara|rojo|GaaraKishimoto.jpg
Sailor Moon|el pelo de Sailor Moon|amarillo|Sailor_Moon_01.jpg
One Piece|el chaleco de Luffy|rojo|Monkey_D_Luffy.png
One Piece|el pelo de Zoro|verde|Roronoa_Zoro.jpg
Neon Genesis Evangelion|el pelo de Rei|celeste|Rei_Ayanami.jpg
Neon Genesis Evangelion|el traje de Asuka|rojo|Asukka13.jpg
Fullmetal Alchemist|la capa de Edward Elric|rojo|Edward85as.JPG
Bleach|el pelo de Ichigo|naranja|IchigoKurosakiBleach.jpg
La Sirenita|el pelo de Ariel|rojo|Ariel_disney.png
La Sirenita|la cola de Ariel|verde|Ariel_disney.png
La Sirenita|los tentáculos de Úrsula|violeta|Ursula(TheLittleMermaid)character.png
La bella y la bestia|el saco de Bestia|azul|Disney-beast.PNG
La Cenicienta|el vestido de Cenicienta|celeste|Cinderella2024design.png
Blancanieves|la blusa de Blancanieves|azul|Snow_white_disney.png
Blancanieves|la falda de Blancanieves|amarillo|Snow_white_disney.png
La princesa y el sapo|el vestido de Tiana|verde|Tiana_Disney.png
Valiente|el pelo de Mérida|naranja|Merida_disney.png
Frozen|el vestido de Elsa|celeste|Elsa_from_Disney's_Frozen.png
Frozen|la nariz de Olaf|naranja|Olaf_from_Disney's_Frozen.png
Moana|la ropa de Moana|rojo|Moana_(character).png
Mickey y sus amigos|los pantalones de Mickey|rojo|Mickey-Mouse.png
Mickey y sus amigos|la gorra del Pato Donald|azul|Donald_Duck_angry_transparent_background.png
Mickey y sus amigos|el suéter de Goofy|naranja|Goofy_Duckipedia.png
Mickey y sus amigos|el moño de Daisy|rosa|Daisy_Duck_Duckipedia.png
Patoaventuras|la ropa de Rico McPato|rojo|Scrooge_McDuck.png
Toy Story|el sombrero de Jessie|rojo|Jessie_at_Shanghai_Toy_Story_Land_(cropped).jpg
Toy Story|la piel de Rex|verde|Hong Kong Disneyland (24176189482) (cropped).jpg
Toy Story|la piel de los marcianitos de Pizza Planeta|verde|22868-Shanghai (32928247281).jpg
Buscando a Nemo|las escamas de Dory|azul|Dory_(Finding_Nemo).png
Cars|la pintura del Rayo McQueen|rojo|Light_(2358446599).jpg
Monsters, Inc.|la piel de Mike Wazowski|verde|Mike_Wazowski.png
Intensamente|el pelo de Alegría|azul|Joy_-_Inside_Out.webp
Los increíbles|el traje de Mr. Increíble|rojo|Mr._Incredible.png
Los increíbles|el traje de Elastigirl|rojo|Helen_Parr.png
Hulk|la piel de Hulk|verde|Hulk_(circa_2019).png
El Hombre Araña|el traje del Hombre Araña|rojo|Web_of_Spider-Man_Vol_1_129-1.png
El Hombre Araña|el traje de Electro|verde|Electro_-_Alex_Ross.jpg
El Hombre Araña|el cuerpo de Carnage|rojo|Carnage_(Marvel_Comics_character).png
El Hombre Araña|la piel del Lagarto|verde|Lizard_(Curt_Connors).png
Iron Man|la armadura de Iron Man|rojo|Iron_Man_(circa_2018).png
Avengers|la piel de Thanos|violeta|Thanos_(Infobox_image).png
Avengers|la piel de Gamora|verde|Gamora-cover.jpg
Avengers|la capa de Doctor Strange|rojo|Doctor_Strange_Vol_4_2_Ross_Variant_Textless.jpg
Avengers|la capa de Thor|rojo|Thor_(Marvel_Comics).png
X-Men|el traje de Wolverine|amarillo|Wolverine_(circa_2024).jpg
X-Men|la piel de Bestia, el de los X-Men|azul|Beast_(Hank_McCoy_-_circa_2019).png
X-Men|el casco de Magneto|rojo|Magneto_(Marvel_Comics_character).jpg
Deadpool|el traje de Deadpool|rojo|Deadpool.png
Superman|la capa de Superman|rojo|Supermanflying.png
Batman|el traje del Acertijo|verde|Riddler.png
Mujer Maravilla|el traje de la Mujer Maravilla|rojo|Wonder_Woman_750.jpg
Flash|el traje de Flash|rojo|Flash_(Barry_Allen).png
Aquaman|la malla de Aquaman|naranja|Aquaman_Rebirth_1.png
Los Jóvenes Titanes|la capa de Raven|azul|Raven_(DC_Comics)_Modern_001.png
Los Jóvenes Titanes|la piel de Chico Bestia|verde|Beast_Boy_(DC_Rebirth_version).jpg
Phineas y Ferb|el pelo de Phineas|naranja|Phineas_Flynn.png
Phineas y Ferb|el pelaje de Perry el ornitorrinco|turquesa|Perry_the_Platypus.png
Gravity Falls|la gorra de Dipper|azul|Dipper_Pines.png
Gravity Falls|el suéter de Mabel|rosa|Mabel_Pines.png|350/22/25
Hora de aventura|la ropa de Finn|azul|Finn_the_Human_character.svg
Hora de aventura|el pelaje de Jake|amarillo|Jake_the_Dog_character.svg
Kim Possible|el pelo de Kim Possible|naranja|Kim_Possible_(character_design).png
Peppa Pig|el vestido de Peppa Pig|rojo|Peppa_pig,_the_character.webp
Avatar: La leyenda de Aang|la flecha de Aang|celeste|Avatar_Aang.png
Daria|la campera de Daria|verde|Daria_Morgendorffer.png
Peanuts|la remera de Charlie Brown|amarillo|Charlie_Brown.png|44/14/42
Peanuts|la manta de Linus|azul|Linus_van_Pelt.png
Thomas y sus amigos|la pintura de Thomas|azul|Thomas_the_Tank_Engine_1946.webp
Plaza Sésamo|el pelaje de Elmo|rojo|Elmo_at_69th_Annual_Peabody_Awards_Luncheon_Waldorf_-_Astoria_Hotel_New_York,_NY_USA_May_17,_2010.jpg
Plaza Sésamo|las plumas de la Gallina Caponata|amarillo|LBJ_Foundation_DIG14086-065_(34650875464).jpg
Plaza Sésamo|el pelaje de Archibaldo|azul|Grover.JPG
Plaza Sésamo|la piel del Conde Contar|violeta|Count_von_Count_kneeling.png
Los Muppets|la piel de la rana René|verde|Kermit_puppet.jpg
Los Muppets|el pelaje de Animal|rojo|Animal_(Muppet).jpg
Teletubbies|el traje de Tinky Winky|violeta|Teletubbies Stevie Rocco.jpg
Barney y sus amigos|la piel de Barney|violeta|Barney show in Qatar (4340543390).jpg|303/30/20
El Grinch|el pelaje del Grinch|verde|The_Grinch.png|66/30/15
Transformers|el pecho de Optimus Prime|rojo|Optimusprime-originaltoy.jpg
Transformers|la carrocería de Bumblebee|amarillo|Chevrolet Camaro in Bumblebee livery.JPG
South Park|la campera de Cartman|rojo|EricCartman.png
South Park|la campera de Kenny|naranja|KennyMcCormick.png
South Park|el gorro de Kyle|verde|KyleBroflovski.png
Futurama|el pelo de Fry|naranja|Philip_Fry.png
Futurama|el pelo de Leela|violeta|Turanga_Leela.png
Futurama|la piel de Zoidberg|rojo|Dr_John_Zoidberg.png
Rick y Morty|el pelo de Rick|celeste|Rick_Sanchez.png
Padre de familia|los pantalones de Peter Griffin|verde|Peter_Griffin.png
Padre de familia|el enterito de Stewie|rojo|Stewie_Griffin.png
Padre de familia|el pelo de Lois|naranja|Lois_Griffin.png
Los Picapiedra|la ropa de Pedro Picapiedra|naranja|Fred_Flintstone.png
Los Picapiedra|la piel de Dino|rosa|Dino_from_"The_Flintstones".gif
Los Picapiedra|el pelo de Vilma Picapiedra|naranja|Wilma_Flintstone.png
Los Supersónicos|el pelo de Súper Sónico|naranja|George_Jetson.png
El oso Yogui|la corbata del oso Yogui|verde|Yogi_Bear_Yogi_Bear.png|120/60/12
El Pájaro Loco|la cresta del Pájaro Loco|rojo|Woody_Woodpecker.svg
He-Man|la piel de Skeletor|azul|SkeletorInfobox.jpg
Doraemon|la piel de Doraemon|azul|Doraemon_character.png
El Chapulín Colorado|el corazón del Chapulín Colorado|amarillo|El_Chapulín_Colorado_logo.svg|56/18/20
Barbie|el logo de Barbie|rosa|Barbie_Logo.svg
Star Wars|los paneles de R2-D2|azul|Parents_of_Earth,_are_your_children_fully_immunized_(4647268251)_(cropped)_auto_color_(cropped_to_R2-D2).jpg
Star Wars|los paneles de BB-8|naranja|BB-8,_Star_Wars_The_Force_Awakens.jpg
Star Wars|la piel de Ahsoka|naranja|Ahsoka_Tano.png
Star Wars|la piel de Yoda|verde|Wax statue-61-mothers wax museum-kolkata-India.jpg
Star Wars|la armadura de C-3PO|amarillo|Star Wars. Where Science Meets Imagination, C-3PO 2007.jpg|42/24/15
Star Wars|el sable de luz de Darth Vader|rojo|Red lightsaber.png
Breaking Bad|el traje para cocinar de Walter White|amarillo|Hazmat suit and mask worn by Walter White in the T.V. show "Breaking Bad".jpg
El juego del calamar|el uniforme de los guardias|rojo|Cosplay of Squid Game Guards at Sutera Cosplay Fest 2021.jpg
La casa de papel|el mameluco de la banda|rojo|Fan of La casa de papel 2.jpg
It|el globo de Pennywise|rojo|Pennywise Cosplay 1.jpg
Doctor Who|la cabina de Doctor Who|azul|Doctor Who police box with text title cropped.png
El mago de Oz|los zapatos de Dorothy|rojo|Smithsonian National Museum of American History - Dorothy Ruby Slippers (6269207855).jpg
Matrix|la pastilla que elige Neo|rojo|Red and blue pill.jpg
Volver al futuro|la patineta voladora de Marty|rosa|Hoverboard - Back to the Future – CeBIT 2016 02.jpg|345/30/20
Harry Potter y la piedra filosofal|la locomotora del Expreso de Hogwarts|rojo|Hogwarts Express at York.jpg
El señor de los anillos: La comunidad del anillo|la puerta de la casa de Bilbo|verde|Bag End, Bilbo Baggins House, Hobbiton Movie Set, Matamata, New Zealand 2016 (50797408347).jpg|115/65/12
Rápido y furioso|el Supra de Brian|naranja|Toyota Supra 1994 - Mondial de l'Automobile de Paris 2016 - 001.jpg
Rápido y furioso|el Eclipse de Brian|verde|Mitsubishi Eclipse Fast and Furious Show at Legendy 2018 in Prague.jpg
Starsky y Hutch|el auto de Starsky y Hutch|rojo|Starsky and Hutch Gran Torino (5752614947).jpg
Los Dukes de Hazzard|el auto de los Dukes de Hazzard|naranja|1969 Dodge Charger General Lee (16381852718).jpg
Brigada A|la franja de la camioneta de Brigada A|rojo|1983 GMC G-Series panel van - A Team (12404209104).jpg
Mr. Bean|el auto de Mr. Bean|verde|1979 Austin Morris Mini - Mr Bean (5962664283).jpg|70/32/18
Pequeña Miss Sunshine|la combi de Pequeña Miss Sunshine|amarillo|1979 Volkswagen Type 2 Little Miss Sunshine Petersen Automotive Museum.jpg
Magnum|la Ferrari de Magnum|rojo|Ferrari 308 GTSi from Magnum P.I. (5134036235).jpg
Un experto en diversión|la Ferrari de Ferris Bueller|rojo|1985 Modena Spyder “Ferris Bueller Car” @ Henry Ford Museum of American Innovation - Dearborn, Michigan (52503057375).jpg
Star Trek|la camisa del capitán Kirk|amarillo|Captain Kirk's Uniform - Star Trek - Exploring New Worlds Exhibit at the Henry Ford Museum.jpg|34/18/30
Avatar|la piel de los na'vi|azul|Cosplay of Avatar at Cosplay Expo 2022.jpg
Power Rangers|el traje de este Power Ranger|rojo|Red Turbo Power Ranger Cosplay at Brussels Comic Con 2023.jpg`.split('\n').map(l => { const [t, q, c, f, aj] = l.split('|'); return { t, q, c, f, aj }; });

// Baja la imagen y sus datos. null si no llega o si salió cambiada y ya no tiene ese color
export async function traer(x) {
  try {
    const d = await (await fetch('https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&prop=imageinfo&iiprop=url%7Cextmetadata&iiextmetadatafilter=Artist%7CLicenseShortName&iiurlwidth=960&titles=' + encodeURIComponent('File:' + x.f), { signal: AbortSignal.timeout(7000) })).json(), y = d.query.pages[0].imageinfo?.[0]; if (!y) return null;
    const img = await new Promise((ok, mal) => { const i = new Image(), t = setTimeout(mal, 9000); i.crossOrigin = 'anonymous'; i.onload = () => { clearTimeout(t); ok(i); }; i.onerror = mal; i.src = y.thumburl || y.url; }), r = destiñe(img, x.c, x.aj); if (r.parte < .025) return null;
    const m = y.extmetadata || {}, limpio = s => new DOMParser().parseFromString(s || '', 'text/html').body.textContent.trim().replace(/\s+/g, ' ').slice(0, 40), lic = limpio(m.LicenseShortName?.value);
    return { ...r, cred: /^(CC|Public|GFDL|FAL|KOGL|No restr)/i.test(lic) ? `Imagen: ${limpio(m.Artist?.value) || 'autor sin datos'} (${lic}), Wikimedia Commons` : 'Imagen: Wikipedia. El personaje es de sus dueños.' };
  } catch (e) { console.warn('imagen', x.f, e?.message || e); return null; }
}
