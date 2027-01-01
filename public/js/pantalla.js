// La pantalla grande: arma la sala, lleva las reglas y dirige la función.
import './viejo.js';
import { Mundo } from './mundo.js'; import { FICHAS, verDe, tinteDe } from './base3d.js'; import { limpiaLook, gemela } from './munecos.js'; import { CATS, TODAS, ajustes, ajusta, completo, cuantos, resumen, puede, enSuLugar } from './categorias.js';
import { Ritmo, NIVELES, usaPlaca, nombrePlaca } from './rendimiento.js'; import { decir, callar, prender, hablaOn } from './voz.js'; import { TIPOS, TABLERO, META } from './casillas.js'; import { icono, iconoCanvas } from './iconos.js';
import { RedPantalla } from './red.js'; import { SalaTV, puenteCelular } from './sala.js'; import * as M from './media.js'; import { son, activarSonido, silenciar, musicaOn, bajarMusica, congelarSonido } from './sonido.js';
import { pon as setTimeout, saca as clearTimeout, ahora, congela } from './tiempo.js';
import { FRASES } from './contenido.js'; import { guia, vinetas } from './guias.js'; import { RETOS, retoParaBot, sinVideoCambio } from './retos.js';
const $ = s => document.querySelector(s), param = new URLSearchParams(location.search);
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const azar = l => l[Math.random() * l.length | 0], mezcla = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };
const RAPIDO = param.has('rapido') ? .12 : 1; export const pausa = ms => new Promise(r => setTimeout(r, ms * RAPIDO));
const ENLINEA = !!window.DEMO; if (ENLINEA) M.sinVideo(); // la versión en línea no puede mostrar YouTube
const G = window.G = { jug: [], turno: 0, fase: 'carga', largo: 'largo', primero: null, cola: [], rondas: 0 };
const ritmo = new Ritmo({ ...(param.has('liviano') && { forzado: 1 }), ...(/^[0-4]$/.test(param.get('calidad') || '') && { forzado: +param.get('calidad') }) }), mundo = window.mundo = new Mundo($('#mundo'), ritmo);
const yo = id => G.jug.find(j => j.id === id), rivales = J => G.jug.filter(j => j !== J && j.vivo);

// ================= comunicación con celulares =================
let sec = 0; const pend = new Map();
const red = new RedPantalla({
  alSala: c => { $('#codigo').textContent = c; pintarQR(c); }, alEstado: ok => { if (!ok && G.fase !== 'carga') locutor('Se cortó la conexión con el servidor. Reintentando…'); },
  alConecta: id => { const j = yo(id); j ? sueltos.delete(id) : sueltos.add(id); if (j) { j.vivo = true; estado(); reenviar(j); mandaAyuda(j); pintar(); if (G.pausada) avisaPausa(j); } else pidePerfil(id); },
  alDesconecta: id => { sueltos.delete(id); const j = yo(id); if (!j) return; j.vivo = false; if (G.fase === 'lobby') { G.jug.splice(G.jug.indexOf(j), 1); mundo.saca(id); if (G.primero === id) { G.primero = G.jug.find(x => !x.bot)?.id; const p = yo(G.primero); if (p) enviar(p, base(p)); } libres(); } estado(); pintar(); },
  alMsg: (id, m) => { try { llega(id, m || {}); } catch (e) { console.error(e); } },
});
const enviar = (j, vista) => { j.vista = vista; if (!j.bot) red.manda(j.id, { ...vista, t: 'vista' }); };
const reenviar = j => { if (!j.vista) return enviar(j, base(j)); const v = { ...j.vista, t: 'vista' }; if (v.hasta) v.seg = Math.max(1, (v.hasta - ahora()) / 1000); red.manda(j.id, v); };
const base = j => ({ v: G.fase === 'lobby' ? 'lobby' : G.fase === 'fin' ? 'fin' : 'espera', jefe: j.id === G.primero, n: 0, gano: G.ganador === j.id });
// Quién puede elegir qué: cada ficha de fábrica alcanza para una persona, o para dos (la segunda con otro color) si la sala es de 16. Los personajes propios no ocupan lugar.
const sueltos = new Set(), cuenta = f => G.jug.filter(x => !x.propio && x.ficha === f).length, cupo = () => ajustes.max > 8 ? 2 : 1, disponibles = () => { const F = FICHAS.map((_, i) => i); return { usadas: F.filter(f => cuenta(f) >= cupo()), otra: F.filter(f => cuenta(f) === 1 && cupo() > 1), lleno: G.jug.length >= ajustes.max, max: ajustes.max, empezada: G.fase === 'juego' }; };
const pidePerfil = id => red.manda(id, { t: 'vista', v: 'perfil', ...disponibles(), n: 0 }), libres = () => { for (const id of sueltos) red.manda(id, { t: 'usadas', ...disponibles() }); };
export function estado() { const l = G.jug.map(j => ({ id: j.id, nombre: j.nombre, ficha: j.ficha, ...(j.look && { look: j.look }), pops: j.pops, pos: j.pos, vivo: j.vivo, prenda: j.prenda || '', turno: G.fase === 'juego' && G.jug[G.turno] === j })); for (const j of G.jug) if (!j.bot) red.manda(j.id, { t: 'estado', yo: j.id, jug: l, meta: META, fase: G.fase, puede: G.jug.length > 1, largo: G.largo, sala: G.fase === 'lobby' && !completo() ? resumen() + '.' : '' }); }
export const espera = (j, texto) => enviar(j, { ...base(j), texto: texto || '' }), todosEsperan = (t, salvo) => G.jug.forEach(j => j !== salvo && espera(j, t));

// Pide algo a un celular y espera la respuesta (o el tiempo). valida(v) puede devolver {sigue:true,...} para que siga probando.
export function pedir(j, vista, { seg = 40, valida, evento, bot } = {}) {
  return new Promise(ok => {
    const n = ++sec, listo = v => { if (pend.get(j.id)?.n !== n) return; clearTimeout(t); pend.delete(j.id); ok(v); }, t = setTimeout(() => listo(null), seg * 1000 * (RAPIDO < 1 && !j.bot ? .6 : 1) + 600);
    pend.get(j.id)?.listo(null); pend.set(j.id, { n, listo, valida, evento }); enviar(j, { ...vista, n, seg, hasta: ahora() + seg * 1000 });
    if (j.bot) { const r = bot ? bot() : robot(vista, j); if (r) setTimeout(() => listo(r.v), (r.ms ?? 900 + Math.random() * 1400) * RAPIDO); }
  });
}
export const cancelar = j => pend.get(j.id)?.listo(null), aviso = (j, m) => !j.bot && red.manda(j.id, m);
function robot(v) { switch (v.v) { case 'tirar': return { v: { f: Math.random() } }; case 'votar': return { v: Math.random() < .66 }; case 'fotos': case 'colores': case 'opciones': return { v: Math.random() < .5 && v.ok != null ? v.ok : Math.random() * v.ops.length | 0, ms: 2500 + Math.random() * 5000 }; case 'elegir': return { v: azar(v.ops).id }; default: return { v: null }; } }

function llega(id, m) {
  const j = yo(id);
  if (m.k === 'perfil') { if (j) return; const mio = m.look ? limpiaLook(m.look) : null, f = mio ? mio.f : m.ficha | 0; if (G.jug.length >= ajustes.max || f < 0 || f > 7 || !mio && cuenta(f) >= cupo()) return pidePerfil(id); return sumar({ id, nombre: String(m.nombre || '').trim().slice(0, 12) || FICHAS[f].n, ficha: f, look: mio || (cuenta(f) ? gemela(f) : null), propio: !!mio }); }
  if (!j) return;
  if (m.k === 'pausa') return pausar(j.nombre); if (m.k === 'repaso') return pausar(j.nombre, j); if (m.k === 'seguir') return seguir(); if (m.k === 'menu') return id === G.primero && (G.pausada || G.fase === 'fin') ? terminar() : null; if (G.pausada) return;
  if (m.k === 'empezar' && G.fase === 'lobby' && id === G.primero) return empezar();
  if (m.k === 'otra' && G.fase === 'fin') return volverAlLobby();
  if (m.k === 'reaccion') return reaccion(j, m.v | 0);
  if (m.k === 'corten') { const p = G.jug.find(x => x.prenda && x !== j); if (p) corten(p, j); return; }
  if (m.k === 'poder' && G.fase === 'juego') { const a = yo(m.v); if (a && a !== j && j.pops >= 2 && !G.cola.some(c => c.de === j)) { G.cola.push({ de: j, a }); j.pops -= 2; estado(); pintar(); locutor(`${j.nombre} está juntando puntería…`); G.dev?.popazo?.(); } return; }
  const p = pend.get(id); if (!p || m.n !== p.n) return;
  if (m.k === 'evento') return p.evento?.(m.v);
  if (p.valida) { const r = p.valida(m.v); if (r?.sigue) return red.manda(id, { t: 'mal', ...r }); return p.listo(r ?? m.v); } p.listo(m.v);
}

// ================= jugadores =================
function sumar({ id, nombre, ficha, bot, look = null, propio = false }) {
  if (G.jug.some(x => x.nombre.toLowerCase() === nombre.toLowerCase())) nombre = (nombre.slice(0, 10) + ' ' + (G.jug.length + 1));
  const tarde = G.fase === 'juego', j = { id, nombre, ficha, look, propio, bot, vivo: true, pos: tarde ? Math.min(...G.jug.map(x => x.pos)) : 0, pops: 1, st: { gana: 0, pierde: 0, roba: 0, atras: 0, risas: 0 } }; G.jug.push(j); sueltos.delete(id); if (!bot && !G.primero) G.primero = id;
  mundo.entra(id, verDe(j), j.pos, nombre); libres(); if (G.fase === 'lobby' && !bot) locutor(`¡${nombre} ya está en la sala!`); espera(j); estado(); mandaAyuda(j); pintar(); if (G.pausada) avisaPausa(j); if (tarde) locutor(`${nombre} llegó tarde a la función. Pidan permiso y que pase.`); G.jug.forEach(x => x !== j && G.fase === 'lobby' && enviar(x, base(x)));
}
const cara = j => `<img src="${mundo.fotos.de(verDe(j))}" alt="">`, popSVG = iconoCanvas('pop', 64).toDataURL();
export function pintar() {
  if (G.fase === 'lobby') {
    const b = $('#empezar'), n = G.jug.length; b.disabled = n < (G.dev ? 1 : 2); $('#cuantos').textContent = n ? `${n} de ${ajustes.max} en la sala` : 'Nadie en la sala todavía'; b.textContent = n < 2 ? (n ? 'Falta uno más' : 'Faltan jugadores') : '¡Que empiece la función!'; if (G.dev) b.textContent = n ? 'Abrir el panel de pruebas' : 'Falta entrar un celular';
    $('#largoTxt').textContent = { corto: 'Dos dados. Unos 5 minutos por jugador.', largo: 'Un dado. Unos 10 minutos por jugador.', extendida: 'Un dado, y ganar un desafío avanza 1 en vez de 2. Traigan abrigo.' }[G.largo] + (n > 8 && G.largo !== 'corto' ? ' Con tanta gente, conviene «Corto».' : ''); $('#queSale').textContent = completo() ? '' : resumen();
  }
  $('#tira').classList.toggle('muchos', G.jug.length > 8); $('#tira').innerHTML = G.jug.map((j, i) => `<div class="jug ${i === G.turno && G.fase === 'juego' ? 'on' : ''} ${j.vivo ? '' : 'off'}" style="--col:${tinteDe(j)}">${cara(j)}<div><b>${esc(j.nombre)}</b><small><span>${j.pos >= META ? '¡Llegó!' : j.pos ? 'casilla ' + j.pos : 'en la fila'}</span><span class="pops"><img src="${popSVG}" style="width:1.35em;height:1.35em;border:0;background:none;border-radius:0" alt="pops">${j.pops}</span></small></div></div>`).join(''); G.dev?.pinta?.();
}
async function pintarQR(c) {
  try {
    if (ENLINEA) { const { default: qr } = await import('../vendor/qrcode.js'), q = qr(0, 'M'); q.addData(`${window.ENLACE}#sala-${c.toLowerCase()}`); q.make(); $('#qr').innerHTML = q.createSvgTag({ cellSize: 4, margin: 6, scalable: true }); $('#dir').textContent = 'Cada celular entra con una cuenta de Claude que tenga acceso a este juego.'; return; }
    const b = (await (await fetch('/api/base')).json()).base; $('#qr').innerHTML = await (await fetch('/api/qr?t=' + encodeURIComponent(b + '/' + c))).text(); $('#dir').textContent = b.replace(/^https?:\/\//, '');
  } catch (e) { console.error(e); }
}

// ================= voz y carteles =================
export { decir, callar }; let tl; export function locutor(t, fijo) { const e = $('#locutor'); e.textContent = t; clearTimeout(tl); if (!fijo) tl = setTimeout(() => e.textContent = '', 5200); decir(t); }
export const frase = (k, j) => azar(FRASES[k]).replace('{j}', j.nombre);
const CLAROS = ['#ffb81c', '#ff8fcb'];
async function cartel(tipo, extra) { const t = TIPOS[tipo], a = $('#anuncio'); a.hidden = false; a.innerHTML = `<div class="cartel ${CLAROS.includes(t.col) ? 'claro' : ''}" style="--col:${t.col}"><canvas width="400" height="400"></canvas><div><h2>${t.n}</h2><p>${esc(extra || t.d)}</p></div></div>`; icono(a.querySelector('canvas').getContext('2d'), tipo, 200, 200, 370); son(t.g === 'castigo' ? 'castigo' : 'premio'); if (await decir([t.n, extra || t.d])) await pausa(3000); else await pausa(3900); /* si el locutor habla, se lo deja terminar y se espera un poco más */ a.firstChild.classList.add('sale'); await pausa(280); a.hidden = true; }
export async function golpe(t, sub = '', ms = 1700) { const a = $('#anuncio'); a.hidden = false; a.innerHTML = `<div class="golpe relieve">${esc(t)}<small>${esc(sub)}</small></div>`; const v = sub && decir(sub); await pausa(ms); await v; a.hidden = true; }

// ================= «qué hay que hacer»: la ventana que explica cada casilla la primera vez =================
const opGuia = () => ({ completo: completo(), paso: G.largo === 'extendida' ? 1 : 2 }), mandaAyuda = j => aviso(j, { t: 'ayuda', tipo: G.ayuda || null, op: opGuia() }); // qué casilla puede repasar cada celular
export const ayuda = tipo => { if (tipo === G.ayuda) return; G.ayuda = tipo; G.jug.forEach(mandaAyuda); };
const hojaGuia = (x, pie) => `<div class="hojaGuia carton" style="--col:${x.col}"><header class="${CLAROS.includes(x.col) ? 'claro' : ''}"><canvas width="200" height="200"></canvas><h2>${x.n}</h2><b>${x.clase}</b></header>${vinetas(x)}<footer>${pie}</footer></div>`, iconoGuia = (e, tipo) => icono(e.querySelector('canvas').getContext('2d'), tipo, 100, 100, 184);
const leeGuia = (e, x) => { const q = [...e.querySelectorAll('.vinetas li, .gana')]; decir([...x.pasos, x.gana], i => q.forEach((o, k) => o.classList.toggle('lee', k === i))); }; // va marcando el dibujo que explica
export async function explica(j, tipo) {
  const lee = !j.bot && j.vivo ? j : G.jug.find(x => !x.bot && x.vivo); if ((G.vistas ||= []).includes(tipo) || !lee) return ayuda(tipo); ayuda(null);
  const op = opGuia(), x = guia(tipo, op), e = $('#guia'); let tocado = false; G.jug.forEach(r => r !== lee && enviar(r, { v: 'guia', tipo, op, de: lee.nombre, n: 0 }));
  e.innerHTML = hojaGuia(x, `<p>${esc(lee.nombre)}, leé tranqui y tocá <b>¡Entendido!</b> en tu celular.</p><button class="boton v">Continuar</button>`); iconoGuia(e, tipo); e.hidden = false; son('claqueta'); leeGuia(e, x);
  const b = e.querySelector('button'); b.onclick = () => { tocado = true; son('clic'); cancelar(lee); }; b.focus({ preventScroll: true });
  const v = await pedir(lee, { v: 'guia', tipo, op, mio: true }, { seg: 150 }); callar(); if (v !== null || tocado) G.vistas.push(tipo); // si se acabó la espera sin que nadie la aceptara, la próxima vez se explica de nuevo
  e.hidden = true; e.innerHTML = ''; todosEsperan(''); ayuda(tipo);
}

// ================= la "pantalla de cine" de los desafíos =================
// Fotograma Miope: cuánto se desenfoca (en % del ancho del video, al empezar y al final) y cuánto se aclara, según la luz de la escena
const MIOPIA = { clara: [1.15, .95, 1], media: [1, .8, 1.1], oscura: [1, .85, 1.75] };
export function miopia(luz) { const { clara, media, oscura } = MIOPIA; if (luz == null) return media; const m = (a, b, k) => a.map((x, i) => x + (b[i] - x) * Math.max(0, Math.min(1, k))); return luz < 100 ? m(media, oscura, (100 - luz) / 60) : m(media, clara, (luz - 100) / 50); }
 const encuadra = () => { const t = $('#tela'); if (!document.documentElement.classList.contains('sinaspecto') || $('#cine').hidden) return; t.style.width = Math.min(t.parentNode.clientWidth * .94, t.clientHeight * 16 / 9) + 'px'; }; addEventListener('resize', encuadra); // navegadores sin proporciones fijas
 let ct; export const cine = {
  async abre(tipo, sub) { const t = TIPOS[tipo]; const ic = $('#cineIco'), x = ic.getContext('2d'); x.clearRect(0, 0, 200, 200); icono(x, tipo, 100, 100, 190); $('#cineTit').textContent = t.n; this.sub(sub); this.pon(''); this.video(false); $('#butacas').innerHTML = ''; $('#cuenta').style.visibility = 'hidden'; const c = $('#cine'); c.className = ''; c.hidden = false; encuadra(); mundo.tapado = true; son('telon'); bajarMusica(true); await pausa(60); c.offsetWidth; c.classList.add('abierto'); await pausa(850); },
  async cierra() { clearInterval(ct); $('#cine').classList.remove('abierto'); son('telon'); await pausa(880); M.parar(); this.video(false); this.pon(''); $('#cine').hidden = true; mundo.tapado = false; bajarMusica(false); },
  sub(s) { $('#cineSub').textContent = s; }, pon(h, fondo) { const c = $('#contenido'); c.innerHTML = h; c.classList.toggle('lleno', !!fondo); if (fondo) c.style.setProperty('--fondo', fondo === true ? '#fff6e3' : fondo); },
  video(v, { entero = true, miope = false, luz } = {}) { const e = $('#video'); this.vista?.cancel(); this.vista = null; e.classList.toggle('miope', miope); $('#niebla').hidden = !miope; if (miope) { const [a, , c] = miopia(luz); this.enfoca(a, a, 0, c); }; e.classList.toggle('entero', entero); e.classList.toggle('ve', !!v); },
  // Desenfoque en % del ancho del video (se ve igual en cualquier tele): nunca pasa por un cuadro nítido, así no se llega a leer el título
  aclara(seg, luz) { const [a, b, c] = miopia(luz); this.enfoca(a, b, seg, c); },
  enfoca(de, a, seg, brillo = 1) { this.vista?.cancel(); const w = $('#tela').clientWidth / 100, f = b => `blur(${(b * w).toFixed(2)}px) brightness(${brillo.toFixed(2)}) contrast(${(1 + (brillo - 1) * .2).toFixed(2)}) saturate(1.25)`; this.vista = $('#video').animate([{ filter: f(de) }, { filter: f(a) }], { duration: seg * 1000, fill: 'both', easing: 'linear' }); },
  async prepara() { return M.hayVideo && M.prepararVideo($('#video')); },
  cuenta(seg) { clearInterval(ct); const e = $('#cuenta'); if (!seg) { e.style.visibility = 'hidden'; return; } e.style.visibility = 'visible'; const f = ahora() + seg * 1000; const p = () => { const r = Math.max(0, (f - ahora()) / 1000); e.querySelector('b').textContent = Math.ceil(r); const G2 = $('#granCuenta'); if (G2) G2.textContent = Math.ceil(r); $('#cuentaA').style.strokeDashoffset = 100 - r / seg * 100; e.classList.toggle('apuro', r < 6 && r > 0); if (r <= 0) clearInterval(ct); }; p(); let ult = 99; ct = setInterval(() => { p(); const r = Math.ceil((f - ahora()) / 1000); if (r < ult && r <= 5 && r > 0) son('tic'); ult = r; }, 200); },
  butacas(l) { requestAnimationFrame(encuadra); $('#butacas').classList.toggle('llena', l.length > 9); $('#butacas').innerHTML = l.map(j => `<div class="but" data-b="${esc(j.id)}" style="--col:${tinteDe(j)}">${cara(j)}<i></i></div>`).join(''); },
  marca(j, c, s = '') { const b = [...document.querySelectorAll('.but')].find(x => x.dataset.b === j.id); if (b) { b.className = 'but on ' + (c || ''); b.querySelector('i').textContent = s; } son('voto'); },
};

// ================= reglas del turno =================
const cedula = j => mundo.fichas.get(j.id);
async function mover(j, n) { // mueve sin activar la casilla nueva
  if (G.quieta) return; // modo desarrollador: el desafío se juega, la ficha no se mueve
  if (n < 0) { n = Math.max(n, -j.pos); j.st.atras -= n; } if (!n) return; const sobra = Math.max(0, j.pos + n - META); // al Pop de Oro se entra justo: lo que sobra se camina para atrás
  mundo.activa = null; let p = await mundo.mover(j.id, n - sobra);
  if (sobra) { locutor(`¡${j.nombre} se pasó por ${sobra}! Al Pop de Oro se entra con el número justo.`); await golpe('¡TE PASASTE!', `Sobran ${sobra}: rebotás ${sobra} para atrás`, 1500); p = await mundo.mover(j.id, -sobra); }
  j.pos = p; pintar(); estado();
}
const gano = j => j.pos >= META;
async function corten(p, j) { p.gritos ||= new Set(); p.gritos.add(j.id); const hacen = Math.max(1, Math.ceil(rivales(p).filter(x => !x.bot).length / 2)); if (p.gritos.size < hacen) return; p.prenda = null; p.gritos = null; p.debe = (p.debe || 0) + 1; p.st.pierde++; estado(); son('claqueta'); locutor(`¡CORTEN! ${p.nombre} se salió del personaje: retrocede 1.`); }
function reaccion(j, i) { const f = cedula(j); if (!f || (j.ur || 0) > Date.now() - 700) return; j.ur = Date.now(); mundo.estallar(f.raiz.position, ['pop', 'cara', 'admira', 'plata'][i] || 'pop', 9, .8); f.vy = -7; son('pop'); }
async function pendientes() { // popazos y cortes acumulados, entre turnos
  while (G.cola.length) { const { de, a } = G.cola.shift(); locutor(`¡Popazo de ${de.nombre} a ${a.nombre}! Retrocede 2.`); await mundo.lanzarPop(de.id, a.id); await mover(a, -2); await pausa(500); }
  for (const j of G.jug) while (j.debe) { j.debe--; await mover(j, -1); await pausa(300); }
}
async function tirarDado(j, n = 1, { titulo = 'Te toca tirar', nota = '' } = {}) {
  todosEsperan(`Tira ${j.nombre}`, j); const r = await pedir(j, { v: 'tirar', titulo, nota, dados: n, empujon: titulo === 'Te toca tirar' && j.pops >= 2 }, { seg: 45 });
  const v = Array.from({ length: n }, () => 1 + (crypto.getRandomValues(new Uint32Array(1))[0] % 6)); if (window.TRUCO) v.splice(0, n, ...window.TRUCO); if (r?.empujon && j.pops >= 2) { j.pops -= 2; pintar(); estado(); } espera(j, '¡Rodando!');
  await mundo.tirar(v, Math.max(0, Math.min(1, +r?.f || .6))); return { total: v.reduce((a, b) => a + b, 0), v, extra: r?.empujon ? 2 : 0 };
}
async function avance(j) { // tira y camina, con las trabas y los empujones que tenga
  const falta = META - j.pos, nd = G.largo === 'corto' && falta > 6 ? 2 : 1, d = await tirarDado(j, nd, { nota: j.sombrero ? 'Hay uno con sombrero adelante: tu tirada vale la mitad.' : falta <= 6 * nd ? `Para el Pop de Oro necesitás ${falta} justo. Si te pasás, rebotás.` : '' }); let n = d.total + d.extra, sub = d.extra ? `${d.total} + 2 de empujón` : '';
  if (j.sombrero) { n = Math.ceil(n / 2); j.sombrero = false; sub = 'La mitad, por el del sombrero'; }
  await golpe(String(n), sub, 1000); mundo.guardarDados(); await mover(j, n);
}
async function turno(j) {
  mundo.activa = cedula(j); mundo.activa.estado = 'turno'; mundo.mirar('ficha', mundo.activa); if (j.prenda && j.desde !== G.rondas) { j.prenda = null; locutor(`${j.nombre} se saca el vestuario: terminó su personaje.`); await pausa(1200); }
  pintar(); estado();
  if (j.pierde) { j.pierde = false; await golpe('PAUSA', `${j.nombre} sigue viendo la tanda. Pierde el turno.`, 2200); return; }
  locutor(frase('turno', j)); let otra = true;
  while (otra && !gano(j)) {
    otra = false; await avance(j); if (gano(j)) return; mundo.aterrizar(j.pos); await pausa(1100); otra = await caer(j);
  }
}
async function caer(j) { // devuelve true si tira de nuevo
  let tipo = TABLERO[j.pos]; const t = TIPOS[tipo]; if (!t || tipo === 'salida') return false; if (G.vistas?.includes(tipo)) ayuda(tipo);
  if (t.g === 'desafio') { const v0 = tipo; if (j.bot && !G.dev) tipo = retoParaBot(tipo); const soloBots = G.jug.every(x => x === j || x.bot); if (tipo === 'contala' && soloBots) tipo = 'tia'; if (!await puedeVideo()) tipo = sinVideoCambio(tipo, j.bot && !G.dev); const antes = tipo; tipo = enSuLugar(tipo); if (j.bot && !G.dev) tipo = enSuLugar(retoParaBot(tipo)); if (tipo !== v0 && antes !== tipo) await cartel(v0, `Con lo que eligieron para esta sala no alcanza: se juega «${TIPOS[tipo].n}».`); else await cartel(v0, tipo !== v0 ? (j.bot ? `Eso los bots no lo saben hacer: juega «${TIPOS[tipo].n}».` : v0 === 'contala' ? `Los bots no saben contar pelis: jugás «${TIPOS[tipo].n}».` : `Acá no hay video: jugás «${TIPOS[tipo].n}».`) : tipo === 'cinco' && !completo() ? 'Cinco personajes de este título en 30 segundos.' : ''); await explica(j, tipo); const r = await RETOS[tipo](j); await premiar(j, r); return false; }
  const f = cedula(j), ya = G.vistas?.includes(tipo); if (tipo !== 'prenda') await cartel(tipo); if (!j.bot || ya) await explica(j, tipo); if (t.g === 'castigo') { f.estado = 'triste'; }
  switch (tipo) {
    case 'spoiler': { const d = await tirarDado(j, 1, { titulo: 'Tirá para retroceder', nota: 'Lo que salga, lo volvés.' }); await golpe('−' + d.total, `${j.nombre} no quería saber ese dato.`, 1300); mundo.guardarDados(); await mover(j, -d.total); break; }
    case 'tanda': j.pierde = true; break; case 'sombrero': j.sombrero = true; break;
    case 'critico': { const n = j.pops; j.pops = 0; mundo.estallar(f.raiz.position, 'pop', 24); locutor(n ? `Se llevó ${n} ${n > 1 ? 'pops' : 'pop'}. Ni las gracias.` : `${j.nombre} no tenía pops. El crítico se fue más amargado todavía.`); await pausa(1500); break; }
    case 'reboot': { const at = G.jug.filter(x => x !== j && x.pos <= j.pos).sort((a, b) => b.pos - a.pos)[0]; if (!at || at.pos === j.pos) { locutor('No hay nadie atrás. El reboot se canceló solo: retrocedés 3.'); await mover(j, -3); } else await cambiar(j, at); break; }
    case 'colado': { const ad = G.jug.filter(x => x !== j && x.pos > j.pos).sort((a, b) => a.pos - b.pos)[0]; if (!ad) { locutor('Ya vas primero. El sobretodo te da 2 casilleros.'); await mover(j, 2); } else await cambiar(j, ad); break; }
    case 'prenda': { const { PRENDAS } = await import('./contenido.js'); j.prenda = azar(PRENDAS); j.desde = G.rondas; j.gritos = null; await cartel(tipo, `${j.nombre}: ${j.prenda}. Dura hasta tu próximo turno.`); estado(); todosEsperan(''); break; }
    case 'pop': j.pops += 2; mundo.estallar(f.raiz.position, 'pop', 40); break; case 'alfombra': f.estado = 'fiesta'; await pausa(700); await mover(j, 3); break; case 'doble': return true;
    case 'riesgo': { todosEsperan(`${j.nombre} está pensando si se anima`, j); const r = await pedir(j, { v: 'opciones', titulo: '¿Hacés vos la escena de riesgo?', ops: ['Me animo: par +6, impar −4', 'Me bajo: avanzo 1'] }, { seg: 20, bot: () => ({ v: Math.random() < .7 ? 0 : 1 }) }); if (r !== 0) { locutor(`${j.nombre} llamó al doble. Avanza 1, sin aplausos.`); await mover(j, 1); break; } const d = await tirarDado(j, 1, { titulo: 'Par +6, impar −4' }), par = d.total % 2 === 0; await golpe(par ? '¡+6!' : '−4', par ? 'Toma única. Impecable.' : 'Se comió el decorado.', 1500); son(par ? 'gana' : 'pierde'); mundo.guardarDados(); await mover(j, par ? 6 : -4); break; }
  }
  f.estado = 'quieto'; pintar(); estado(); await pausa(400); return false;
}
async function cambiar(a, b) { const p = a.pos, q = b.pos; mundo.mirar('general'); await pausa(600); await Promise.all([mundo.volarA(a.id, q), mundo.volarA(b.id, p)]); a.pos = q; b.pos = p; mundo.acomodar(p); mundo.acomodar(q); locutor(`${a.nombre} y ${b.nombre} cambiaron de butaca.`); pintar(); await pausa(900); }
async function premiar(j, r) {
  const f = cedula(j); mundo.mirar('ficha', f); if (G.dev) G.dev.salio = r.ok; if (r.listo) return pintar();
  if (r.ok) { j.pops++; j.st.gana++; f.estado = 'fiesta'; son('gana'); mundo.papelitos(50); locutor(frase('gana', j)); const pr = G.largo === 'extendida' ? 1 : 2; await golpe('¡GANASTE!', r.narra ? `${j.nombre} avanza ${pr} y ${r.narra.nombre} avanza 1` : `+${pr} ${pr > 1 ? 'casilleros' : 'casillero'} y un pop`, r.narra ? 2300 : 1700); await mover(j, pr); }
  else { j.st.pierde++; f.estado = 'triste'; son('pierde'); locutor(frase('pierde', j)); await golpe('¡CORTEN!', r.narra ? `${j.nombre} y ${r.narra.nombre} retroceden 1` : 'Retrocedés 1', r.narra ? 2300 : 1600); await mover(j, -1); }
  f.estado = 'quieto'; if (r.narra && !gano(j)) { const g = cedula(r.narra); if (g) { g.estado = r.ok ? 'fiesta' : 'triste'; await mover(r.narra, r.ok ? 1 : -1); g.estado = 'quieto'; } } if (r.socio && !gano(j)) { locutor(`${r.socio.nombre} la adivinó: avanza 1.`); await mover(r.socio, 1); } if (!r.ok && r.robo) { r.robo.st.roba++; locutor(frase('roba', r.robo) + ' Avanza 1.'); await mover(r.robo, 1); } await pausa(400);
}
let vid; async function puedeVideo() { return vid ??= cine.prepara(); }

async function empezar(sigue) {
  if (G.dev) return G.dev.abrir?.();
  if (G.fase === 'juego' || G.jug.length < 2) return; activarSonido(); G.fase = 'juego'; if (!sigue) { G.turno = 0; G.rondas = 0; } G.ganador = null; document.body.classList.remove('enlobby'); $('#bPausa').hidden = false; $('#lobby').hidden = true; mundo.aLaFila(); $('#hud').hidden = false; pintar(); estado(); todosEsperan('Se apagan las luces'); puedeVideo(); musicaOn(true); mundo.mirar('general'); son('claqueta');
  try { navigator.wakeLock?.request('screen').catch(() => {}); } catch {}
  await golpe('¡ACCIÓN!', 'El primero que cae justo en el centro se queda con el Pop de Oro', 2400);
  while (true) {
    const j = G.jug[G.turno]; guardar(); if (j.vivo || j.bot || G.jug.every(x => !x.vivo)) { try { await turno(j); } catch (e) { console.error(e); $('#cine').hidden = $('#guia').hidden = true; mundo.tapado = false; $('#anuncio').hidden = true; if (window.ALFALLAR) window.ALFALLAR(e); } } else { locutor(`${j.nombre} salió de la sala: salteamos su turno.`); await pausa(1600); }
    ayuda(null); mundo.activa = null; const f = cedula(j); if (f) f.estado = 'quieto'; await pendientes(); const g = G.jug.find(gano); if (g) return final(g);
    todosEsperan(''); G.turno++; if (G.turno >= G.jug.length) { G.turno = 0; G.rondas++; } await pausa(350);
  }
}
async function final(j) {
  G.fase = 'fin'; $('#bPausa').hidden = true; G.ganador = j.id; borrar(); musicaOn(false); son('victoria'); pintar(); estado(); todosEsperan(''); $('#hud').hidden = true;
  const mas = k => [...G.jug].sort((a, b) => b.st[k] - a.st[k])[0], P = [['Mejor protagonista', j, 'cayó justo en el centro']], m = [['Favorito de la crítica', 'gana', 'desafíos ganados'], ['Marcha atrás de oro', 'atras', 'casilleros retrocedidos'], ['Robaescenas', 'roba', 'robos'], ['Peor guion', 'pierde', 'desafíos perdidos']]; for (const [t, k, d] of m) { const x = mas(k); if (x.st[k]) P.push([t, x, `${x.st[k]} ${x.st[k] === 1 ? d.replace(/s\b/g, '') : d}`]); }
  const e = $('#fin'); e.hidden = false; e.innerHTML = `<h1 class="relieve">¡${esc(j.nombre)} se lleva el Pop de Oro!</h1><div><div class="premios">${P.map(([t, x, d]) => `<div class="carton premio"><b>${t}</b>${esc(x.nombre)}: ${d}</div>`).join('')}</div><br><button class="boton v" id="otra">Otra función</button> <button class="boton c" id="cerrarFin">Cerrar la sala y volver al menú</button></div>`; $('#otra').onclick = volverAlLobby; $('#cerrarFin').onclick = terminar; decir(`${j.nombre} se lleva el Pop de Oro`); mundo.final(j.id);
}
function volverAlLobby() { $('#fin').hidden = true; mundo.reiniciar(); mundo.desfile = !G.solo; G.jug = G.jug.filter(j => j.vivo); for (const j of G.jug) { Object.assign(j, { pos: 0, pops: 1, pierde: 0, sombrero: 0, prenda: null, debe: 0, st: { gana: 0, pierde: 0, roba: 0, atras: 0, risas: 0 } }); mundo.entra(j.id, verDe(j), 0, j.nombre); } G.fase = 'lobby'; G.ganador = null; if (G.solo) return arrancaDemo(); document.body.classList.add('enlobby'); $('#lobby').hidden = false; mundo.mirar('lobby'); pintar(); estado(); todosEsperan(); }
const guardar = () => { if (G.solo) return; try { sessionStorage.setItem('partida', JSON.stringify({ t: Date.now(), jug: G.jug.map(({ vista, gritos, ur, ...j }) => j), turno: G.turno, rondas: G.rondas, largo: G.largo, primero: G.primero, vistas: G.vistas, ajustes })); } catch {} }, borrar = () => { try { sessionStorage.removeItem('partida'); } catch {} };

// ================= pausa =================
const CHISTES = ['Vayan al baño ahora o callen para siempre.', 'El que se levanta pierde la butaca.', 'Aprovechen para rellenar el pop.', 'Nadie spoilee mientras tanto.'];
const avisaPausa = j => aviso(j, { t: 'pausa', on: !!G.pausada, por: G.pausada || '', jefe: j.id === G.primero, ...(G.pausada && G.repasa && { repasa: G.repasa === j.id ? 'yo' : 'otro' }) });
function congelarTodo(si) { congela(si); mundo.congelado = si; M.congelar(si); congelarSonido(si); si ? cine.vista?.pause() : cine.vista?.play(); try { si ? speechSynthesis.pause() : speechSynthesis.resume(); } catch {} document.body.classList.toggle('pausado', si); }
function pausar(quien = 'la tele', repasa) { // repasa: pidió que le expliquen la casilla de nuevo
  if (G.fase !== 'juego' || G.pausada || repasa && !G.ayuda) return; if (G.sinPausa) return locutor('Un segundito: esto no se puede frenar por la mitad.');
  G.pausada = quien; G.repasa = repasa?.id || null; congelarTodo(true); G.jug.forEach(avisaPausa); verPausa();
}
function verPausa(confirma) {
  const e = $('#pausa'), rep = G.repasa && !confirma; e.hidden = false; e.classList.toggle('repaso', !!rep); e.innerHTML = rep ? hojaGuia(guia(G.ayuda, opGuia()), `<p><b>${esc(G.pausada)}</b> pidió un repaso. El juego está en pausa.</p><button class="boton v" data-p="no">Volver al juego</button>`) : confirma ? `<div class="hoja carton"><h2>¿Terminamos la función?</h2><p>La partida se pierde, la sala se cierra y salen todos los celulares. Para volver a jugar hay que crear una sala nueva.</p><div class="bots"><button class="boton v" data-p="no">No, volver al juego</button><button class="boton r" data-p="si">Sí, volver al menú</button></div></div>`
    : `<i class="barras"><b></b><b></b></i><h1 class="relieve">Pausa</h1><p class="chiste">${azar(CHISTES)}</p><p class="quien">Frenó ${esc(G.pausada)}</p><div class="bots"><button class="boton v" data-p="no">Volver al juego</button><button class="boton r" data-p="menu">Volver al menú</button></div>`;
  if (rep) { iconoGuia(e, G.ayuda); leeGuia(e, guia(G.ayuda, opGuia())); } e.onclick = ev => { const p = ev.target.dataset.p; if (p === 'no') seguir(); if (p === 'menu') verPausa(true); if (p === 'si') terminar(); }; e.querySelector('.boton').focus({ preventScroll: true });
}
function seguir() { if (!G.pausada) return; if (G.repasa) callar(); G.pausada = G.repasa = null; $('#pausa').hidden = true; congelarTodo(false); G.jug.forEach(avisaPausa); }
function terminar() { // cierra la sala para siempre y arranca de cero en el menú
  if (G.cerrando) return; G.cerrando = true; borrar(); red.cerrar(); const e = $('#pausa'); e.hidden = false; e.classList.remove('repaso'); e.innerHTML = '<h1 class="relieve">¡Fin!</h1><p class="chiste">Apagando el proyector…</p>'; window.setTimeout(() => location.reload(), 900);
}
$('#bPausa').onclick = () => pausar(); addEventListener('keydown', e => { if ((e.key === 'p' || e.key === 'P') && !/INPUT|TEXTAREA/.test(e.target.tagName)) G.pausada ? seguir() : pausar(); });

// ================= arranque =================
const BOTS = [['Bot Marley', 6], ['Bot Dylan', 4], ['Botijo', 5], ['Bot Esponja', 3]];
function arrancaDemo() { G.fase = 'lobby'; for (const [n, f] of BOTS) if (G.jug.length < 4 && !G.jug.some(x => x.ficha === f)) sumar({ id: 'bot' + f, nombre: n, ficha: f, bot: true }); setTimeout(() => empezar(), 1800); }
async function abrirSala(demo) {
  activarSonido(); son('claqueta'); $('#inicio').hidden = true; if (!await cargar()) return; G.solo = demo;
  if (demo) { document.body.classList.add('consim'); mundo.simula = true; mundo.medir(); G.fase = 'demo'; const s = $('#simulado'), f = s.querySelector('iframe'), mide = () => { f.style.transform = `scale(${s.clientWidth / 390})`; f.style.height = s.clientHeight / (s.clientWidth / 390) + 'px'; }; s.hidden = false; new ResizeObserver(mide).observe(s); const sum = sumar; red.local(f); f.src = 'cel.html?local=1'; const x = setInterval(() => { if (G.jug.length && G.fase === 'demo') { clearInterval(x); arrancaDemo(); } }, 300); return; }
  G.fase = 'lobby'; mundo.desfile = true; document.body.classList.add('enlobby'); $('#lobby').hidden = false; pintar();
  if (ENLINEA) { try { await red.enlinea(SalaTV); } catch (e) { console.warn(e); G.fase = 'inicio'; mundo.desfile = false; document.body.classList.remove('enlobby'); $('#lobby').hidden = true; $('#inicio').hidden = false; $('#avisoIni').textContent = 'No se pudo abrir la sala. Fijate que en esta pantalla esté iniciada tu cuenta de Claude y probá de nuevo.'; return; } } else red.servidor();
  try { const p = JSON.parse(sessionStorage.getItem('partida') || 'null'); if (p && Date.now() - p.t < 3 * 36e5) { Object.assign(G, { jug: p.jug.map(j => ({ ...j, vivo: !!j.bot })), turno: p.turno, rondas: p.rondas, largo: p.largo, primero: p.primero, vistas: p.vistas || [] }); if (p.ajustes) ajusta(p.ajustes); mundo.desfile = false; G.jug.forEach(j => mundo.entra(j.id, verDe(j), j.pos, j.nombre)); empezar(true); } } catch {}
}
const svg = d => `<svg viewBox="0 0 24 24">${d}</svg>`; let callado = false; const bs = $('#bSon'), bv = $('#bVoz');
const pintaB = () => { bs.innerHTML = svg('<path d="M4 9v6h4l6 5V4L8 9z"/>' + (callado ? '<path d="M18 9l4 6M22 9l-4 6"/>' : '<path d="M18 8q3 4 0 8"/>')); bs.className = callado ? 'no' : ''; bv.innerHTML = svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11q0 7 7 7t7-7M12 18v3"/>' + (hablaOn() ? '' : '<path d="M3 3l18 18"/>')); bv.className = hablaOn() ? '' : 'no'; }; pintaB(); $('#bPausa').innerHTML = svg('<path d="M8 5v14M16 5v14"/>'); $('#bPan').innerHTML = svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>');
bs.onclick = () => { callado = !callado; silenciar(callado); pintaB(); }; bv.onclick = () => { prender(!hablaOn()); pintaB(); decir('Hola. Soy el acomodador. Bajen la voz.'); }; $('#bPan').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {});
const dr = $('#reglas'), abreReglas = () => { const f = g => Object.entries(TIPOS).filter(([k, t]) => t.g === g && k !== 'salida').map(([k, t]) => `<div><canvas width="160" height="160" data-i="${k}" style="--col:${t.col}"></canvas><span><b>${t.n}</b>${t.c}</span></div>`).join('');
  dr.innerHTML = `<header><h2>Cómo se juega</h2><button class="boton c" data-x aria-label="Cerrar">Cerrar</button></header>
  <ol><li><b>Entren a la sala.</b> La tele es el tablero y cada celular es un mando. De 2 a 8 jugadores, o hasta 16 desde «Editar sala».</li><li><b>Tirá el dado</b> desde tu celular. Tu ficha avanza sola.</li><li><b>La casilla manda.</b> Puede ser un desafío, un castigo o un premio.</li><li><b>Si ganás el desafío,</b> avanzás 2 casilleros y te llevás un pop. <b>Si lo perdés,</b> retrocedés 1. Esos pasos extra no activan otra casilla.</li><li><b>En los de adivinar juegan todos.</b> Si fallás y otro la sabía, el primero que acertó avanza 1.</li><li><b>Gastá tus pops de a 2:</b> sumás 2 a tu tirada, o le tirás un popazo a alguien y retrocede 2.</li><li><b>Gana</b> el primero que cae justo en el Pop de Oro, en el centro. Si el número te sobra, rebotás para atrás lo que sobra. Para frenar, está el botón de pausa en la tele y en cada celular.</li></ol>
  <h3>Desafíos <small>los ganás o los perdés</small></h3><div class="cas">${f('desafio')}</div><h3>Castigos <small>pasan y listo</small></h3><div class="cas">${f('castigo')}</div><h3>Premios <small>disfrutalos</small></h3><div class="cas">${f('premio')}</div>`;
  dr.querySelectorAll('canvas').forEach(c => icono(c.getContext('2d'), c.dataset.i, 80, 80, 146)); dr.querySelector('[data-x]').onclick = () => dr.close(); dr.onclick = e => e.target === dr && dr.close(); dr.showModal(); dr.scrollTop = 0; }; $('#bRegla').onclick = $('#reglas1').onclick = abreReglas;
// ---- Editar sala: qué entra en las casillas y cuánta gente
const de = $('#editor'), GUARDA = 'nms-sala', PRUEBA = ['foto', 'musica', 'doblaje', 'oreja', 'foley', 'traductor', 'infiltrado', 'quien', 'cinco'];
function editor(av = '') {
  const a = ajustes, op = (g, l) => `<div class="seg" role="radiogroup" aria-label="${g}">${l.map(([v, n, no]) => `<button data-${g}="${v}" role="radio" aria-checked="${String(a[g]) === String(v)}" class="${String(a[g]) === String(v) ? 'on' : ''}" ${no ? 'disabled' : ''}>${n}</button>`).join('')}</div>`, n = cuantos(a), faltan = PRUEBA.filter(t => !puede(t)), y = de.scrollTop;
  de.innerHTML = `<header><h2>Editar sala</h2><button class="boton v" data-x>Listo</button></header>
  <section><h3>Qué se juega</h3>${op('que', [['todo', 'Pelis y series'], ['pelis', 'Solo pelis'], ['series', 'Solo series']])}</section>
  <section><h3>Categorías</h3><div class="llaves">${CATS.map(([k, t]) => `<button role="switch" data-cat="${k}" aria-checked="${a.cats.includes(k)}"><i></i>${t}</button>`).join('')}</div>${a.cats.length < TODAS.length ? '<button class="quita" data-todas>Prender todas</button>' : ''}</section>
  <section><h3>Jugadores</h3>${op('max', [[8, 'Hasta 8', G.jug.length > 8], [16, 'Hasta 16']])}<p>${G.jug.length > 8 ? `Ya hay ${G.jug.length} adentro, así que no se puede bajar a 8.` : a.max > 8 ? 'Cada ficha se puede repetir una vez, con otro color. Conviene jugar en «Corto».' : ''}</p></section>
  <p class="saldo" role="status">${av || `Entran <b>${n} títulos</b>.${n < 15 ? ' Son pocos: alguno se va a repetir.' : ''}`}</p>${faltan.length ? `<p class="faltan">No alcanza para ${faltan.map(t => `«${TIPOS[t].n}»`).join(', ')}. Cuando alguien caiga ahí, se juega otro desafío.</p>` : ''}`; de.scrollTop = y;
}
const cambiaSala = n => { ajusta(n); try { localStorage.setItem(GUARDA, JSON.stringify(ajustes)); } catch {} son('clic'); pintar(); estado(); libres(); };
de.onclick = e => { if (e.target === de) return de.close(); const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if ('x' in d) return de.close(); let av = '';
  if (d.que) cambiaSala({ que: d.que }); else if (d.max) cambiaSala({ max: +d.max }); else if ('todas' in d) cambiaSala({ cats: TODAS }); else if (d.cat) { const c = ajustes.cats.includes(d.cat) ? ajustes.cats.filter(x => x !== d.cat) : [...ajustes.cats, d.cat]; if (c.length) cambiaSala({ cats: c }); else av = 'Dejá al menos una categoría prendida.'; }
  editor(av); const f = d.cat ? `[data-cat="${d.cat}"]` : d.que ? `[data-que="${d.que}"]` : d.max ? `[data-max="${d.max}"]` : '[data-x]'; de.querySelector(f)?.focus({ preventScroll: true }); };
try { ajusta(JSON.parse(localStorage.getItem(GUARDA)) || {}); } catch {} // la sala nueva arranca como quedó la última vez en esta pantalla
$('#editar').onclick = () => { editor(); de.showModal(); de.scrollTop = 0; };
// ---- Calidad de imagen: se ajusta sola; acá se ve qué detectó y se puede fijar a mano
const uso = usaPlaca(ritmo.eq), UA = navigator.userAgent, NAV = /Edg\//.test(UA) ? ['Edge', 'edge'] : /OPR\//.test(UA) ? ['Opera', 'opera'] : /Firefox/.test(UA) ? ['Firefox', ''] : ['Chrome', 'chrome'];
const arreglo = () => { // qué tocar cuando el navegador no usa la placa de video
  if (!uso) return ''; const win = /Windows/.test(UA), acel = NAV[1] ? `Escribí <code>${NAV[1]}://settings/system</code> en la barra de direcciones y prendé «Usar aceleración gráfica cuando esté disponible».` : 'En Ajustes, General, Rendimiento, marcá «Usar aceleración de hardware cuando esté disponible».', cerra = `Cerrá ${NAV[0]} del todo, abrilo de nuevo y volvé acá.`;
  const pasos = uso === 'sin' ? [acel, cerra] : win ? [`En Windows, entrá a Configuración, Sistema, Pantalla, Gráficos.`, `Buscá ${NAV[0]} en la lista (o agregalo) y elegile «Alto rendimiento».`, cerra, 'Si es una PC de escritorio, fijate que el monitor esté enchufado a la placa de video y no a la placa madre.'] : [acel, cerra];
  return `<div class="ojo"><b>${uso === 'sin' ? `${NAV[0]} no está usando la placa de video` : `${NAV[0]} está usando el video integrado`}</b><p>${uso === 'sin' ? 'El 3D lo está dibujando el procesador, por eso va lento en cualquier calidad.' : 'Si esta compu tiene otra placa más potente, el juego no la está aprovechando. Para que la use:'}</p><ol>${pasos.map(p => `<li>${p}</li>`).join('')}</ol></div>`;
};
if (uso) { const av = $('#avisoPlaca'), lento = () => { av.hidden = false; }; av.innerHTML = `<span>${uso === 'sin' ? `${NAV[0]} no está usando tu placa de video: el juego va a ir lento.` : `El juego va lento y ${NAV[0]} está usando el video integrado.`}</span> <button class="boton">Cómo arreglarlo</button>`; av.querySelector('button').onclick = () => $('#bCal').click();
  if (uso === 'sin') lento(); else { const t = setInterval(() => { if (ritmo.fps && ritmo.fps < 45) { lento(); clearInterval(t); } }, 3000); } }
const dg = $('#grafica'), verGrafica = () => {
  const E = ritmo.eq, tipo = { tele: 'una tele', compu: 'una computadora', celular: 'un celular', tableta: 'una tableta', consola: 'una consola' }[E.tipo], m = ritmo.manual, o = [[null, 'Automática'], [1, NIVELES[1]], [2, NIVELES[2]], [3, NIVELES[3]], [4, NIVELES[4]]];
  dg.innerHTML = `<header><h2>Calidad de imagen</h2><button class="boton v" data-x>Listo</button></header><p>Esto es <b>${tipo}${E.marca ? ' ' + esc(E.marca) : ''}</b>. ${E.gpu ? `El navegador dibuja con <b>${uso === 'sin' ? 'el procesador' : esc(nombrePlaca(E.gpu))}</b>. ` : ''}<span id="gMide"></span></p>${arreglo()}<div class="seg" role="radiogroup" aria-label="Calidad">${o.map(([v, n]) => `<button role="radio" data-n="${v}" aria-checked="${m === v}" class="${m === v ? 'on' : ''}">${n}</button>`).join('')}</div><p class="nota">${m === null ? 'En automática, el juego mide cómo viene y busca la mejor imagen que no se tranque.' : 'Es el máximo que va a usar. Si el equipo no llega, baja solo la resolución para que no se tranque.'}</p>`;
  const mide = () => { const e = $('#gMide'); if (!dg.open || !e) return clearInterval(t); const c = $('#mundo'); e.textContent = `Va en calidad ${NIVELES[ritmo.nivel].toLowerCase()}, a ${ritmo.fps ? Math.round(Math.min(ritmo.fps, ritmo.medio ? 30 : ritmo.hz)) + ' cuadros por segundo' : 'una velocidad que está midiendo'} y ${c.width} × ${c.height}.`; }, t = setInterval(mide, 600); if (!dg.open) dg.showModal(); mide();
};
dg.onclick = e => { const b = e.target.closest('button'); if (e.target === dg || b && 'x' in b.dataset) return dg.close(); if (b?.dataset.n) { ritmo.elige(b.dataset.n === 'null' ? null : +b.dataset.n); verGrafica(); } };
$('#bCal').innerHTML = svg('<path d="M4 18a9 9 0 1 1 16 0M12 14l4-5"/>'); $('#bCal').onclick = async () => { if (await cargar()) verGrafica(); };
$('#crear').onclick = () => abrirSala(false); $('#probar').onclick = () => abrirSala(true);
// ---- modo desarrollador: la clave la revisa el servidor
const dc = $('#clave'), pideClave = () => { dc.className = 'carton'; dc.innerHTML = '<form method="dialog"><h2>Desarrollador</h2><p>Entrada solo para los que hicimos el juego.</p><input type="password" id="laClave" inputmode="numeric" autocomplete="off" maxlength="40" placeholder="Contraseña" aria-label="Contraseña"><p id="avisoClave" role="status"></p><div class="bots"><button class="boton v" type="submit">Entrar</button><button class="boton c" type="button" data-d="no">Volver al menú</button></div></form>';
    dc.querySelector('form').onsubmit = async e => { e.preventDefault(); const v = $('#laClave').value.trim(), av = $('#avisoClave'); if (!v) return; av.textContent = 'Revisando…'; let r; try { r = await (await fetch('/api/dev', { method: 'POST', body: v })).json(); } catch { r = { e: 'red' }; }
      if (!dc.open) return; if (r.ok) return modosDev(); if (r.e) return av.textContent = { espera: 'Demasiados intentos. Esperá diez minutos.', 'sin-clave': 'Falta configurar la contraseña en el servidor (CLAVE_DEV).' }[r.e] || 'No hay conexión con el servidor. Probá de nuevo.'; flaco(); }; if (!dc.open) dc.showModal(); $('#laClave').focus(); };
const flaco = () => { activarSonido(); son('castigo'); dc.className = 'carton flaco'; dc.innerHTML = '<canvas width="400" height="400"></canvas><h2>¿Qué querés hacer flaco?</h2><div class="bots"><button class="boton c" data-d="no">Nada, perdón</button><button class="boton v" data-d="otra">Le erré, pruebo de nuevo</button></div>'; icono(dc.querySelector('canvas').getContext('2d'), 'critico', 200, 200, 370); decir('¿Qué querés hacer, flaco?'); };
const modosDev = () => { dc.className = 'carton'; dc.innerHTML = '<h2>¡Pasá, crack!</h2><p>Elegí cómo querés probar los modos.</p><div class="bots"><button class="boton v" data-d="cel">Con celulares</button><button class="boton a" data-d="solo">Solo, con bots</button><button class="boton c" data-d="no">Volver al menú</button></div>'; };
dc.onclick = async e => { const d = e.target.dataset.d; if (d === 'no') dc.close(); if (d === 'otra') pideClave(); if (d === 'cel' || d === 'solo') { dc.close(); borrar(); G.dev = (await import('./dev.js')).DEV; abrirSala(d === 'solo'); } };
if (ENLINEA) $('#desarrollador').hidden = true; else $('#desarrollador').onclick = pideClave; $('#empezar').onclick = () => empezar(); $('#largo').onclick = e => { const l = e.target.dataset.l; if (!l) return; G.largo = l; document.querySelectorAll('#largo button').forEach(b => b.classList.toggle('on', b.dataset.l === l)); pintar(); estado(); };
function modoCelular(cod) { document.body.classList.add('escel'); const f = document.createElement('iframe'); f.title = 'Tu mando'; f.id = 'mando'; puenteCelular(f); f.src = 'cel.html?puente=1' + (cod ? '&sala=' + cod : ''); document.body.append(f); $('#carga')?.remove(); $('#inicio').hidden = true; }
if (ENLINEA) $('#soycel').onclick = e => { e.preventDefault(); modoCelular(); };
let cargando; const cargar = () => cargando ??= (async () => {
  const c = $('#carga'); c.classList.remove('chica'); try { await document.fonts.load('40px "Bowlby One"'); await mundo.cargar(p => $('.barra i').style.width = p * 100 + '%'); } catch (e) { console.error(e); $('#carga p').textContent = 'No se pudo cargar el 3D. Probá con Chrome actualizado y la aceleración gráfica activada.'; return false; }
  c.style.opacity = 0; setTimeout(() => c.remove(), 700); return true;
})();
(async () => {
  const h = /^#sala-([a-z]{4})$/i.exec(location.hash); if (ENLINEA && h) return modoCelular(h[1]);
  if (innerWidth < 760) $('#carga').classList.add('chica'); else if (!await cargar()) return; // en un celular no baja el tablero hasta que haga falta
  G.fase = 'inicio'; $('#inicio').hidden = false; window.LISTO = true;
})();
export { G, rivales, M as media, mundo, FICHAS, avance, turno, caer, pendientes, corten, puedeVideo, sumar, seguir, terminar, BOTS };
