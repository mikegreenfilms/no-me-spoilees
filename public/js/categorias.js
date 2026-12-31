// Qué entra en la sala: pelis, series y categorías. Todo el contenido pasa por acá antes de salir en una casilla.
import { PELIS, ESCENAS, FOLEY, ACTORES, TRADUCTOR, PERSONAJES, PROHIBIDAS, enCastellano } from './contenido.js'; import { ELENCOS, DICHOS } from './elencos.js'; import { BARRAS } from './barras.js'; import { DESTEÑIDOS } from './colores.js';
export const CATS = [['accion', 'Acción y Aventura'], ['drama', 'Drama y Romance'], ['comedia', 'Comedia'], ['terror', 'Terror y Suspenso'], ['fantasia', 'Ciencia Ficción y Fantasía'], ['anime', 'Anime y Animación'], ['disney', 'Disney y Pixar']];
export const TODAS = CATS.map(c => c[0]);
// Títulos que aparecen en otras casillas pero no están en PELIS (con * son series)
const OTRAS = `accion,comedia|La gran estafa;accion|Django sin cadenas,300,Top Gun,Top Gun: Maverick,Búsqueda implacable,Iron Man,El Hombre Araña,La caída del halcón negro;accion,drama|Bastardos sin gloria,Los infiltrados,Apocalypse Now,Rescatando al soldado Ryan,Nacido para matar,Corazón valiente,Narcos*;accion,fantasia|X-Men,Los juegos del hambre;fantasia,comedia|Hombres de negro;fantasia,accion|El Imperio contraataca;fantasia|2001: Odisea del espacio;drama|Apolo 13,Cuestión de honor,Náufrago,Buenos muchachos;drama,comedia|Jerry Maguire,Había una vez en Hollywood,El lobo de Wall Street,Realmente amor;comedia,drama|El diablo viste a la moda;comedia|Mamma Mia!,Entre navajas y secretos,No miren arriba;terror,drama|El cisne negro;drama,fantasia|Crepúsculo;anime,terror|Scooby-Doo*;anime,accion|Las Tortugas Ninja*;disney|Winnie Pooh*;anime,comedia|Popeye*,La Pantera Rosa*,Los Picapiedra*;accion,fantasia|Power Rangers*;anime,accion|Sonic,Los Jóvenes Titanes*,Avatar: La leyenda de Aang*,Bleach*,Fullmetal Alchemist*,He-Man*,Neon Genesis Evangelion*;anime,fantasia|Sailor Moon*,Hora de aventura*,Doraemon*,Futurama*,Rick y Morty*;anime,comedia|Super Mario Bros.: La película,Garfield*,Los Pitufos*,Looney Tunes*,Peppa Pig*,Daria*,Peanuts*,Thomas y sus amigos*,South Park*,Padre de familia*,Los Supersónicos*,El oso Yogui*,El Pájaro Loco*;disney|La Sirenita,La bella y la bestia,La Cenicienta,Blancanieves,La princesa y el sapo,Valiente,Mickey y sus amigos*,Cars;accion,fantasia|Hulk,Superman,Mujer Maravilla,Flash*,Aquaman,Transformers;comedia|Plaza Sésamo*,Los Muppets*,Teletubbies*,Barney y sus amigos*,El Grinch,El Chapulín Colorado*,Mr. Bean*,Un experto en diversión;comedia,drama|Pequeña Miss Sunshine;fantasia|Doctor Who*,El mago de Oz,Star Trek*;accion|Starsky y Hutch*,Los Dukes de Hazzard*,Brigada A*,Magnum*`;
const clase = new Map(), clave = t => t.toLowerCase().replace(/ \(.*\)$/, '').trim();
for (const p of PELIS) for (const t of [p.t, ...(p.a || [])]) if (!clase.has(clave(t))) clase.set(clave(t), { c: p.c.split(','), serie: !!p.serie });
for (const p of PELIS) clase.set(clave(p.t), { c: p.c.split(','), serie: !!p.serie }); // el título principal manda sobre los alias
for (const g of OTRAS.split(';')) { const [c, l] = g.split('|'); for (const t of l.split(',')) clase.set(clave(t.replace('*', '')), { c: c.split(','), serie: t.endsWith('*') }); }
export const claseDe = t => clase.get(clave(t));
const de = x => Array.isArray(x) ? x[3] && typeof x[3] === 'string' ? { c: [x[3]], serie: !!x[4] } : claseDe(x[0]) : claseDe(x.t);

export const ajustes = { que: 'todo', cats: [...TODAS], max: 8 }; // que: todo | pelis | series
export const completo = () => ajustes.que === 'todo' && ajustes.cats.length === TODAS.length;
// Un título entra si alguna de sus categorías está prendida. Si es sobre todo de terror y Terror está apagado, no entra.
export const entra = (x, a = ajustes) => { const k = de(x); return !!k && (a.que === 'todo' || (a.que === 'series') === k.serie) && k.c.some(c => a.cats.includes(c)) && (k.c[0] !== 'terror' || a.cats.includes('terror')); };
export const filtra = (l, a) => l.filter(x => entra(x, a));
export const cuantos = a => new Set([...PELIS, ...ELENCOS, ...DICHOS, ...BARRAS, ...DESTEÑIDOS].filter(x => entra(x, a)).map(x => clave(x.t))).size;
export function ajusta(n) { // recibe cambios de afuera (la pantalla o una partida guardada) y los deja en regla
  if (['todo', 'pelis', 'series'].includes(n.que)) ajustes.que = n.que; if (Array.isArray(n.cats)) { const c = TODAS.filter(x => n.cats.includes(x)); if (c.length) ajustes.cats = c; } if (n.max) ajustes.max = +n.max > 8 ? 16 : 8; return ajustes;
}
export function resumen() { const T = TODAS.length, n = ajustes.cats.length, nom = k => CATS.find(c => c[0] === k)[1]; return `${{ todo: 'Pelis y series', pelis: 'Solo pelis', series: 'Solo series' }[ajustes.que]}${n === T ? ' de todas las categorías' : n > 3 ? ` sin ${CATS.filter(c => !ajustes.cats.includes(c[0])).map(c => c[1]).join(' ni ')}` : ` de ${ajustes.cats.map(nom).join(', ')}`}`; }

// Cuánto contenido necesita cada casilla para funcionar, y qué se juega si no alcanza
const conVideo = () => filtra(PELIS).filter(p => p.yt), NECESITA = {
  foto: () => conVideo().length >= 4, musica: () => conVideo().length >= 3, doblaje: () => escenas().length >= 3, oreja: () => filtra(PELIS).filter(p => p.m).length >= 3, foley: () => filtra(FOLEY).length >= 4,
  traductor: () => new Set(filtra(TRADUCTOR).map(t => t[2])).size >= 4, infiltrado: () => filtra(ELENCOS).length >= 3, quien: () => filtra(DICHOS).length >= 3, cinco: () => cinco().length >= 3, barras: () => filtra(BARRAS).length >= 3, lavado: () => filtra(DESTEÑIDOS).length >= 3,
};
export const puede = t => !NECESITA[t] || NECESITA[t]();
export const enSuLugar = t => puede(t) ? t : { foto: 'emoji', oreja: 'tia', quien: 'tia', traductor: 'emoji', infiltrado: 'mimica', cinco: 'tia', doblaje: 'mimica', musica: 'mimica', foley: 'mimica', lavado: 'traductor' }[t] || 'emoji';
export const escenas = () => { const l = filtra(ESCENAS); return [...l, ...(l.length >= 5 || completo() ? conVideo().filter(p => p.la) : conVideo()).filter(p => !l.some(e => e.yt === p.yt)).map(p => ({ t: p.t, n: 'Un pedacito del tráiler', yt: p.la || p.yt, es: enCastellano(p), desde: 25 }))]; };
// Con todas las categorías se piden títulos de un actor; si la sala filtró, personajes de un título que sí entra
export const cinco = () => completo() ? ACTORES.map(([a, l]) => ({ k: a, l, q: `Títulos con ${a}`, p: `Cinco títulos con ${a}` })) : filtra(PERSONAJES).map(([t, l]) => ({ k: t, l, q: `Personajes de «${t}»`, p: `Cinco personajes de «${t}»` }));
export const contables = () => filtra(PELIS).filter(p => PROHIBIDAS[p.t]);
