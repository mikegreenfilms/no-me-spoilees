// Encuentra al Infiltrado: [título, año, los que sí actúan, los que podrían pero no]
export const ELENCOS = `Titanic|1997|Leonardo DiCaprio,Kate Winslet,Billy Zane,Kathy Bates|Matt Damon,Claire Danes,Ethan Hawke
Pulp Fiction|1994|John Travolta,Samuel L. Jackson,Uma Thurman,Bruce Willis,Harvey Keitel|Michael Madsen,Robert De Niro,Kevin Costner
Matrix|1999|Keanu Reeves,Laurence Fishburne,Carrie-Anne Moss,Hugo Weaving|Wesley Snipes,Kate Beckinsale,Nicolas Cage
Batman: El caballero de la noche|2008|Christian Bale,Heath Ledger,Gary Oldman,Aaron Eckhart,Maggie Gyllenhaal,Morgan Freeman|Tom Hardy,Anne Hathaway,Jared Leto
Interestelar|2014|Matthew McConaughey,Anne Hathaway,Jessica Chastain,Matt Damon|Sandra Bullock,George Clooney,Amy Adams
El origen|2010|Leonardo DiCaprio,Joseph Gordon-Levitt,Tom Hardy,Elliot Page,Marion Cotillard|Christian Bale,Matt Damon,Natalie Portman
Harry Potter (la saga)|2001|Daniel Radcliffe,Emma Watson,Rupert Grint,Alan Rickman,Helena Bonham Carter,Maggie Smith|Ian McKellen,Elijah Wood,Cate Blanchett
El señor de los anillos|2001|Elijah Wood,Ian McKellen,Viggo Mortensen,Cate Blanchett,Orlando Bloom|Russell Crowe,Maggie Smith,Keira Knightley
Piratas del Caribe|2003|Johnny Depp,Orlando Bloom,Keira Knightley,Geoffrey Rush|Viggo Mortensen,Helena Bonham Carter,Antonio Banderas
Avengers: Endgame|2019|Robert Downey Jr.,Chris Evans,Scarlett Johansson,Chris Hemsworth,Mark Ruffalo|Hugh Jackman,Ryan Reynolds,Edward Norton,Ben Affleck
La gran estafa (Ocean's Eleven)|2001|George Clooney,Brad Pitt,Matt Damon,Julia Roberts,Andy García|Ben Affleck,Edward Norton,Catherine Zeta-Jones
Django sin cadenas|2012|Jamie Foxx,Christoph Waltz,Leonardo DiCaprio,Kerry Washington,Samuel L. Jackson|Brad Pitt,Denzel Washington,Will Smith
Bastardos sin gloria|2009|Brad Pitt,Christoph Waltz,Diane Kruger,Michael Fassbender,Mélanie Laurent|Leonardo DiCaprio,Tom Hardy,Marion Cotillard
Había una vez en Hollywood|2019|Leonardo DiCaprio,Brad Pitt,Margot Robbie,Al Pacino|Robert De Niro,Ryan Gosling,Emma Stone
El lobo de Wall Street|2013|Leonardo DiCaprio,Margot Robbie,Jonah Hill,Matthew McConaughey|Christian Bale,Bradley Cooper,Seth Rogen
Los infiltrados|2006|Leonardo DiCaprio,Matt Damon,Jack Nicholson,Mark Wahlberg,Alec Baldwin,Martin Sheen|Ben Affleck,Robert De Niro,Edward Norton
El club de la pelea|1999|Brad Pitt,Edward Norton,Helena Bonham Carter,Jared Leto|Matt Damon,Johnny Depp,Winona Ryder
El diablo viste a la moda|2006|Meryl Streep,Anne Hathaway,Emily Blunt,Stanley Tucci|Cate Blanchett,Julia Roberts,Amy Adams
Mamma Mia!|2008|Meryl Streep,Pierce Brosnan,Colin Firth,Amanda Seyfried,Stellan Skarsgård|Hugh Grant,Anne Hathaway,Julie Andrews
Realmente amor|2003|Hugh Grant,Colin Firth,Keira Knightley,Emma Thompson,Liam Neeson,Alan Rickman|Julia Roberts,Jude Law,Kate Winslet
Barbie|2023|Margot Robbie,Ryan Gosling,America Ferrera,Will Ferrell|Emma Stone,Timothée Chalamet,Sydney Sweeney
Oppenheimer|2023|Cillian Murphy,Emily Blunt,Matt Damon,Robert Downey Jr.,Florence Pugh|Tom Hardy,Christian Bale,Benedict Cumberbatch
Duna|2021|Timothée Chalamet,Zendaya,Rebecca Ferguson,Oscar Isaac,Jason Momoa,Javier Bardem|Tom Holland,Pedro Pascal,Austin Butler
Entre navajas y secretos|2019|Daniel Craig,Ana de Armas,Chris Evans,Jamie Lee Curtis,Toni Collette|Edward Norton,Margot Robbie,Hugh Grant
No miren arriba|2021|Leonardo DiCaprio,Jennifer Lawrence,Meryl Streep,Cate Blanchett,Jonah Hill,Timothée Chalamet|Brad Pitt,Emma Stone,Tom Hanks
Chicas pesadas|2004|Lindsay Lohan,Rachel McAdams,Amanda Seyfried,Tina Fey|Hilary Duff,Emma Stone,Scarlett Johansson
Friends|1994|Jennifer Aniston,Courteney Cox,Lisa Kudrow,Matt LeBlanc,David Schwimmer,Matthew Perry|Sarah Jessica Parker,Jerry Seinfeld,Neil Patrick Harris
Stranger Things|2016|Winona Ryder,David Harbour,Joe Keery,Maya Hawke,Natalia Dyer|Drew Barrymore,Pedro Pascal,Zac Efron
Game of Thrones|2011|Emilia Clarke,Kit Harington,Peter Dinklage,Lena Headey,Nikolaj Coster-Waldau|Henry Cavill,Travis Fimmel,Cate Blanchett
Breaking Bad|2008|Bryan Cranston,Aaron Paul,Anna Gunn,Bob Odenkirk,Giancarlo Esposito|Jon Hamm,Michael C. Hall,Rhea Seehorn
La casa de papel|2017|Úrsula Corberó,Álvaro Morte,Itziar Ituño,Alba Flores,Miguel Herrán|Mario Casas,Ester Expósito,Javier Bardem
Relatos salvajes|2014|Ricardo Darín,Leonardo Sbaraglia,Érica Rivas,Oscar Martínez,Darío Grandinetti|Guillermo Francella,Peter Lanzani,Mercedes Morán
El secreto de sus ojos|2009|Ricardo Darín,Soledad Villamil,Guillermo Francella,Pablo Rago|Leonardo Sbaraglia,Norma Aleandro,Cecilia Roth
Jurassic Park|1993|Sam Neill,Laura Dern,Jeff Goldblum,Samuel L. Jackson,Richard Attenborough|Harrison Ford,Chris Pratt,Bill Paxton
Forrest Gump|1994|Tom Hanks,Robin Wright,Gary Sinise,Sally Field|Kevin Bacon,Meg Ryan,Bill Paxton
Star Wars (la primera, de 1977)|1977|Mark Hamill,Harrison Ford,Carrie Fisher,Alec Guinness|Natalie Portman,Ewan McGregor,Billy Dee Williams
El padrino|1972|Marlon Brando,Al Pacino,James Caan,Diane Keaton,Robert Duvall|Robert De Niro,Joe Pesci,Jack Nicholson
Buenos muchachos|1990|Robert De Niro,Ray Liotta,Joe Pesci,Lorraine Bracco|Al Pacino,Sharon Stone,Andy García
Narcos|2015|Wagner Moura,Pedro Pascal,Boyd Holbrook|Diego Luna,Benicio del Toro,Javier Bardem
La La Land|2016|Emma Stone,Ryan Gosling,John Legend,J. K. Simmons|Miles Teller,Emma Watson,Justin Timberlake
Top Gun: Maverick|2022|Tom Cruise,Miles Teller,Jennifer Connelly,Jon Hamm,Val Kilmer|Chris Evans,Kelly McGillis,Bradley Cooper
X-Men|2000|Hugh Jackman,Patrick Stewart,Ian McKellen,Halle Berry,Anna Paquin,Famke Janssen|Jennifer Lawrence,James McAvoy,Ben Affleck
Gladiador|2000|Russell Crowe,Joaquin Phoenix,Connie Nielsen,Djimon Hounsou|Mel Gibson,Pedro Pascal,Brad Pitt
Hombres de negro|1997|Will Smith,Tommy Lee Jones,Rip Torn|Martin Lawrence,Jeff Goldblum,Josh Brolin
El cisne negro|2010|Natalie Portman,Mila Kunis,Vincent Cassel,Winona Ryder|Keira Knightley,Scarlett Johansson,Penélope Cruz
Crepúsculo|2008|Kristen Stewart,Robert Pattinson,Taylor Lautner,Anna Kendrick|Ian Somerhalder,Zac Efron,Nina Dobrev
Los juegos del hambre|2012|Jennifer Lawrence,Josh Hutcherson,Liam Hemsworth,Woody Harrelson,Elizabeth Banks|Shailene Woodley,Chris Hemsworth,Emma Watson
¿Qué pasó ayer?|2009|Bradley Cooper,Ed Helms,Zach Galifianakis,Ken Jeong|Will Ferrell,Jonah Hill,Owen Wilson
The Office|2005|Steve Carell,Rainn Wilson,John Krasinski,Jenna Fischer,Mindy Kaling|Seth Rogen,Jason Segel,Tina Fey
The Big Bang Theory|2007|Jim Parsons,Kaley Cuoco,Johnny Galecki,Simon Helberg,Kunal Nayyar|Neil Patrick Harris,Alyson Hannigan,Michael Cera
How I Met Your Mother|2005|Josh Radnor,Neil Patrick Harris,Jason Segel,Alyson Hannigan,Cobie Smulders|Jim Parsons,Matthew Perry,Kaley Cuoco
Lost|2004|Matthew Fox,Evangeline Lilly,Josh Holloway,Terry O'Quinn,Jorge Garcia|Wentworth Miller,Kiefer Sutherland,Hugh Jackman
Grey's Anatomy|2005|Ellen Pompeo,Patrick Dempsey,Sandra Oh,Katherine Heigl,Justin Chambers|Hugh Laurie,George Clooney,Olivia Wilde
Dr. House|2004|Hugh Laurie,Lisa Edelstein,Omar Epps,Robert Sean Leonard,Olivia Wilde|Patrick Dempsey,Noah Wyle,Ellen Pompeo
The Walking Dead|2010|Andrew Lincoln,Norman Reedus,Lauren Cohan,Danai Gurira,Jeffrey Dean Morgan|Pedro Pascal,Woody Harrelson,Milla Jovovich
Peaky Blinders|2013|Cillian Murphy,Paul Anderson,Tom Hardy,Sophie Rundle|Jude Law,Travis Fimmel,Benedict Cumberbatch
Vikingos|2013|Travis Fimmel,Katheryn Winnick,Gustaf Skarsgård,Alexander Ludwig|Kit Harington,Alexander Skarsgård,Chris Hemsworth
The Boys|2019|Karl Urban,Jack Quaid,Antony Starr,Erin Moriarty|Chris Evans,Ryan Reynolds,Henry Cavill
Cobra Kai|2018|Ralph Macchio,William Zabka,Xolo Maridueña,Martin Kove|Jean-Claude Van Damme,Rob Lowe,Joe Keery
Prison Break|2005|Wentworth Miller,Dominic Purcell,Sarah Wayne Callies,Amaury Nolasco|Kiefer Sutherland,Josh Holloway,Evangeline Lilly
Merlina|2022|Jenna Ortega,Emma Myers,Catherine Zeta-Jones,Christina Ricci|Winona Ryder,Anya Taylor-Joy,Helena Bonham Carter
Dexter|2006|Michael C. Hall,Jennifer Carpenter,Julie Benz,David Zayas|Bryan Cranston,Jon Hamm,Hugh Laurie
The Witcher|2019|Henry Cavill,Anya Chalotra,Freya Allan,Joey Batey|Kit Harington,Emilia Clarke,Orlando Bloom
The Last of Us|2023|Pedro Pascal,Bella Ramsey,Gabriel Luna,Anna Torv|Norman Reedus,Oscar Isaac,Maisie Williams
The Mandalorian|2019|Pedro Pascal,Carl Weathers,Gina Carano,Giancarlo Esposito|Ewan McGregor,Oscar Isaac,Jason Momoa
Casados con hijos|2005|Guillermo Francella,Florencia Peña,Luisana Lopilato,Darío Lopilato|Adrián Suar,Ricardo Darín,Natalia Oreiro
Los simuladores|2002|Federico D'Elía,Alejandro Fiore,Diego Peretti,Martín Seefeld|Ricardo Darín,Leonardo Sbaraglia,Guillermo Francella
¡Huye!|2017|Daniel Kaluuya,Allison Williams,Catherine Keener,Bradley Whitford|Michael B. Jordan,Toni Collette,Lupita Nyong'o
El silencio de los inocentes|1991|Jodie Foster,Anthony Hopkins,Scott Glenn,Ted Levine|Sigourney Weaver,Jack Nicholson,Julianne Moore
Scream|1996|Neve Campbell,Courteney Cox,David Arquette,Drew Barrymore,Matthew Lillard|Sarah Michelle Gellar,Jennifer Love Hewitt,Winona Ryder
Sexto sentido|1999|Bruce Willis,Haley Joel Osment,Toni Collette,Olivia Williams|Nicole Kidman,Jude Law,Mel Gibson
El conjuro|2013|Vera Farmiga,Patrick Wilson,Lili Taylor,Ron Livingston|Toni Collette,Ethan Hawke,Rose Byrne
Alien: El octavo pasajero|1979|Sigourney Weaver,Ian Holm,John Hurt,Tom Skerritt|Harrison Ford,Bill Paxton,Jamie Lee Curtis
Toy Story (voces en inglés)|1995|Tom Hanks,Tim Allen,Don Rickles,Wallace Shawn|Billy Crystal,Robin Williams,Eddie Murphy
El rey león (voces en inglés)|1994|James Earl Jones,Jeremy Irons,Matthew Broderick,Whoopi Goldberg,Nathan Lane|Eddie Murphy,Robin Williams,Morgan Freeman
Frozen (voces en inglés)|2013|Kristen Bell,Idina Menzel,Josh Gad,Jonathan Groff|Mandy Moore,Anne Hathaway,Zachary Levi
Los increíbles (voces en inglés)|2004|Craig T. Nelson,Holly Hunter,Samuel L. Jackson,Jason Lee|Tom Hanks,Will Smith,Steve Carell
Monsters, Inc. (voces en inglés)|2001|John Goodman,Billy Crystal,Steve Buscemi,Jennifer Tilly|Tom Hanks,Tim Allen,Danny DeVito
Intensamente (voces en inglés)|2015|Amy Poehler,Bill Hader,Mindy Kaling,Lewis Black|Tina Fey,Kristen Wiig,Will Ferrell
Shrek (voces en inglés)|2001|Mike Myers,Eddie Murphy,Cameron Diaz,John Lithgow|Robin Williams,Antonio Banderas,Adam Sandler
Madagascar (voces en inglés)|2005|Ben Stiller,Chris Rock,David Schwimmer,Jada Pinkett Smith|Eddie Murphy,Jack Black,Will Smith
Kung Fu Panda (voces en inglés)|2008|Jack Black,Angelina Jolie,Dustin Hoffman,Seth Rogen,Lucy Liu|Ben Stiller,Scarlett Johansson,Owen Wilson
Mi villano favorito (voces en inglés)|2010|Steve Carell,Jason Segel,Russell Brand,Kristen Wiig,Miranda Cosgrove|Will Ferrell,Jack Black,Tina Fey
La era de hielo (voces en inglés)|2002|Ray Romano,John Leguizamo,Denis Leary,Jack Black|Ben Stiller,Billy Crystal,Eddie Murphy
Los Simpson (voces en inglés)|1989|Dan Castellaneta,Julie Kavner,Nancy Cartwright,Yeardley Smith,Hank Azaria,Harry Shearer|Seth MacFarlane,Trey Parker,Matt Groening`.split('\n').map(l => { const [t, y, si, no] = l.split('|'); return { t, y: +y, si: si.split(','), no: no.split(',') }; });

// Fotos libres de Wikipedia, pedidas en el momento. Devuelve [{ n, img, autor }] o null si falta alguna.
const PAGINA = { 'Chris Evans': 'Chris Evans (actor)', 'Oscar Martínez': 'Oscar Martínez (actor)' };
const wiki = async (q, lang = 'en') => (await fetch(`https://${lang}.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&${q}`, { signal: AbortSignal.timeout(7000) })).json();
export async function fotos(nombres) {
  const d = (await wiki('redirects=1&prop=pageimages&piprop=thumbnail%7Cname&pilicense=free&pithumbsize=500&titles=' + encodeURIComponent(nombres.map(n => PAGINA[n] || n).join('|')))).query, sig = {};
  for (const x of [...(d.normalized || []), ...(d.redirects || [])]) sig[x.from] = x.to;
  const L = nombres.map(n => { let t = PAGINA[n] || n; for (let i = 0; sig[t] && i < 4; i++) t = sig[t]; const p = d.pages.find(p => p.title === t); return { n, img: p?.thumbnail?.source, f: p?.pageimage }; });
  return L;
}
export async function autores(L) { // quién sacó cada foto y con qué licencia: hay que nombrarlo
  try { const d = (await wiki('prop=imageinfo&iiprop=extmetadata&iiextmetadatafilter=Artist%7CLicenseShortName&titles=' + encodeURIComponent(L.map(x => 'File:' + x.f).join('|')))).query, limpio = s => new DOMParser().parseFromString(s || '', 'text/html').body.textContent.trim().replace(/\s+/g, ' ').slice(0, 40);
    return [...new Set(d.pages.map(p => { const m = p.imageinfo?.[0]?.extmetadata; return m && `${limpio(m.Artist?.value) || 'autor sin datos'} (${limpio(m.LicenseShortName?.value)})`; }).filter(Boolean))].join(', '); } catch { return ''; }
}

// ¿Quién lo Dijo? — grupo de escenas parecidas | título | año | frase | original | fotograma (video/n) | clips con el momento de la frase: 0.5 = mitad del video, 55s = segundo 55
export const DICHOS = `guerra|Apocalypse Now|1979|Me encanta el olor del napalm por la mañana.|I love the smell of napalm in the morning.|nx5N-4JvVyk/2|nx5N-4JvVyk@0.5 1RHo_ZG-YGo@0.85 Jts9suWIDlU@0.85
guerra|Rescatando al soldado Ryan|1998|Ganátelo. Merecelo.|Earn this. Earn it.|4ojOXRrsUbY/1|4ojOXRrsUbY@0.6 AQSejG3TL7I@0.4
guerra|Nacido para matar|1987|Este es mi fusil. Hay muchos iguales, pero este es mío.|This is my rifle. There are many like it, but this one is mine.|nkGIxGdZoYY/1|nkGIxGdZoYY@0.7 hy1-MIuekQE@0.5
espadas|Gladiador|2000|¿No están entretenidos?|Are you not entertained?|mutgotxrcqg/1|mutgotxrcqg@0.6 BPNOdkLcL_g@0.8 eP2mKGdnUUw@0.8
espadas|300|2006|¡Esto es Esparta!|This is Sparta!|5yvX3G-b78g/2|G7AinOjDiNQ@0.7 5yvX3G-b78g@0.75 UyIhxxvvy1Y@0.6
espadas|Corazón valiente|1995|Podrán quitarnos la vida, pero jamás nos quitarán la libertad.|They may take our lives, but they'll never take our freedom!|MP53yPdcQoI/2|MP53yPdcQoI@0.8 Pw93KtPCqdA@0.8 G4Ym9zokSZo@0.75
espadas|El señor de los anillos: La comunidad del anillo|2001|¡No puedes pasar!|You shall not pass!|3bReJswiMGM/1|3bReJswiMGM@55s
espadas|El Imperio contraataca|1980|No. Yo soy tu padre.|No, I am your father.|m1q2lgZNc4U/1|m1q2lgZNc4U@150s
espacio|Apolo 13|1995|Houston, tenemos un problema.|Houston, we have a problem.|C3J1AO9z0tA/3|C3J1AO9z0tA@0.5 YwG4F-16Tno@0.5 2KK9EPEVVhk@0.5
espacio|2001: Odisea del espacio|1968|Lo siento, Dave. Me temo que no puedo hacerlo.|I'm sorry, Dave. I'm afraid I can't do that.|ARJ8cAGm6JE/1|ARJ8cAGm6JE@0.35
espacio|Interestelar|2014|—No es posible. —No, es necesario.|It's not possible. No, it's necessary.|qsxmYkX2rns/1|qsxmYkX2rns@0.18 IMJRhnmKzQ0@0.25
terror|El resplandor|1980|¡Aquí está Johnny!|Here's Johnny!|WDpipB4yehk/3|WDpipB4yehk@0.75 d1Zij68dJ_0@0.7 d-ABIIZV3vA@0.75
terror|Sexto sentido|1999|Veo gente muerta.|I see dead people.|dsNjQhyvRnU/2|PWHsIOfMcg4@0.5 dsNjQhyvRnU@0.5 ZSNyiSetZ8Y@0.5
terror|El exorcista|1973|¡El poder de Cristo te obliga!|The power of Christ compels you!|lpyg94OzHK0/2|lpyg94OzHK0@0.5 tDNCkcC47eQ@0.5
gritos|Cuestión de honor|1992|¡No puedes con la verdad!|You can't handle the truth!|9FnO3igOkOk/1|9FnO3igOkOk@35s
gritos|Jerry Maguire|1996|¡Muéstrame el dinero!|Show me the money!|FFrag8ll85w/1|FFrag8ll85w@90s
gritos|Búsqueda implacable|2008|Voy a buscarte, voy a encontrarte y voy a matarte.|I will look for you, I will find you, and I will kill you.|jZOywn1qArI/2|jZOywn1qArI@0.7
super|Batman: El caballero de la noche|2008|¿Por qué tan serio?|Why so serious?|TC_gixd1ZP0/2|TC_gixd1ZP0@60s
super|Iron Man|2008|La verdad es que… yo soy Iron Man.|The truth is… I am Iron Man.|FRIUhO4MdGU/3|FRIUhO4MdGU@0.92 aNNdVZ-mVy4@0.9 tjTrFo-bITU@0.9
super|El Hombre Araña|2002|Un gran poder conlleva una gran responsabilidad.|With great power comes great responsibility.|9ZITJouEeY8/2|9ZITJouEeY8@0.6 guuYU74wU70@0.7 E04cOwWVPbE@0.7
super|Avengers: Endgame|2019|¡Avengers… unidos!|Avengers… assemble.|VjPMsdMmAAQ/1|VjPMsdMmAAQ@0.27 cT9mxZUQ2JM@0.3
trajes|El padrino|1972|Le haré una oferta que no podrá rechazar.|I'm gonna make him an offer he can't refuse.|zsQwtcuomo4/2|zsQwtcuomo4@0.6 khJN0D-obEY@0.5 jPMWw4S0IEM@0.7
accion|Terminator 2: El juicio final|1991|Hasta la vista, baby.|Hasta la vista, baby.|LRxaXmXvjnU/1|LRxaXmXvjnU@0.6 ExkqEmLUtnU@0.45 D9HSPW6lMHM@0.5
felices|Titanic|1997|¡Soy el rey del mundo!|I'm the king of the world!|RGYLarfJcmg/2|RGYLarfJcmg@0.6 hQauP3VizI0@0.6 wcWVEShaGGo@0.6
felices|Forrest Gump|1994|¡Corré, Forrest! ¡Corré!|Run, Forrest! Run!|bSMxl1V8FSg/2|bSMxl1V8FSg@40s
animadas|Toy Story|1995|¡Al infinito y más allá!|To infinity and beyond!|2VSYmGSJtCA/1|2VSYmGSJtCA@0.4 LdMb9D9WF5k@0.5
gritos|Breaking Bad|2008|Yo soy el que golpea la puerta.|I am the one who knocks!|Ca3kPemW2CE/2|Ca3kPemW2CE@0.8 fYrCQRFcGIk@0.8 wMEq1mGpP5A@0.8
serie|Friends|1994|¡Estábamos en un descanso!|We were on a break!|PtGjUQpAppo/2|8TqodwcyHQk@0.5 PtGjUQpAppo@0.6
espadas|Game of Thrones|2011|Se acerca el invierno.|Winter is coming.|0IMvJmwvbhA/2|3RDwECrNm7E@0.5 0IMvJmwvbhA@0.85
serie|Stranger Things|2016|Los amigos no mienten.|Friends don't lie.|H-0uZ10e0MI/2|H-0uZ10e0MI@0.5 639vAfjGzak@0.5
espacio|The Mandalorian|2019|Este es el camino.|This is the way.|ySuI54relpo/2|D7YaaNfW8jk@0.5 ySuI54relpo@0.5`.split('\n').map(l => { const [g, t, y, f, o, img, c] = l.split('|'); return { g, t, y: +y, f, o, img, clips: c.split(' ').map(x => { const [yt, m] = x.split('@'); return { yt, ...(m.endsWith('s') ? { seg: parseInt(m) } : { en: +m }) }; }) }; });
// Escenas que solo están para confundir
export const PARECIDAS = `guerra|La caída del halcón negro|0FC9jmh8eO8/1;espadas|Game of Thrones|KPLWWIOCOOQ/2;espacio|Star Wars|1g3_CFmnU7k/3;espacio|Avatar|5PSNL1qE6VY/2;terror|Psicosis|Wz719b9QUqY/2;terror|¡Huye!|DzfpyUB60YY/3;terror|El silencio de los inocentes|W6Mm8Sbe__o/3;gritos|Whiplash|7d_jQycdQGo/2;gritos|Breaking Bad|HhesaQXLuRY/2;super|Guasón|zAGVQLHvwOY/2;super|Deadpool|ONHBaC-pfsk/3;trajes|El origen|YoHD9XEInc0/1;trajes|El gran hotel Budapest|1Fg5iWmQjwk/2;trajes|Oppenheimer|uYPbbksJxIg/1;trajes|Pulp Fiction|s7EdQ4FqbhY/3;accion|John Wick|2AUmvWm5ZDQ/2;accion|Matrix|vKQi3bBA1y8/2;accion|Mad Max: Furia en el camino|hEJnMQG9ev8/3;accion|Kill Bill|7kSuas6mRpk/2;felices|La La Land|0pdqf4P9MB8/3;felices|Duna|8g18jFHCLXk/1;felices|¿Qué pasó ayer?|tcdUhdOlz9M/1;felices|The Truman Show|dlnmQbPGuls/2;animadas|Shrek|CwXOrWvPBPk/2;animadas|Buscando a Nemo|wZdpNglLbt8/3;animadas|El rey león|4sj1MT05lAA/2;animadas|Monsters, Inc.|CGbgaHoapFM/3;animadas|Ratatouille|NgsQ8mVkN8w/2;animadas|Up: Una aventura de altura|ORFWdXl_zJ4/2;animadas|Frozen|TbQm5doF_Uc/2`.split(';').map(l => { const [g, t, img] = l.split('|'); return { g, t, img }; });
export const cuadro = img => `/api/cuadro/${img}?g=1`;
// Baja las imágenes antes de arrancar el reloj. false si alguna no llega
export const precarga = L => Promise.race([Promise.all(L.map(u => new Promise((ok, mal) => { const i = new Image(); i.onload = ok; i.onerror = mal; i.src = u; }))).then(() => true, () => false), new Promise(r => setTimeout(() => r(false), 9000))]);
