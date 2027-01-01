// Modo desarrollador: jugar cualquier casilla al toque, sin dado ni partida. Usa los mismos desafíos y reglas que el juego real.
import { G, ayuda, callar, mundo, avance, turno, caer, pendientes, corten, puedeVideo, sumar, seguir, terminar, BOTS, cine, media, pausa, golpe, locutor, estado, pintar, todosEsperan, cancelar, rivales, esc, azar } from './pantalla.js';
import { verDe, tinteDe } from './base3d.js'; import { DICHOS } from './elencos.js'; import { PELIS } from './contenido.js'; import { TIPOS, TABLERO } from './casillas.js'; import { icono } from './iconos.js'; import { apura } from './tiempo.js'; import { activarSonido, silenciar, musicaOn, son } from './sonido.js';
const $ = s => document.querySelector(s), panel = $('#dev'), barra = $('#devBar');
const GRUPOS = [['desafio', 'Desafíos'], ['castigo', 'Castigos'], ['premio', 'Premios']], LISTA = Object.keys(TIPOS).filter(t => t !== 'salida');
const NOTAS = 'nms-notas-dev'; let notas = {}; try { notas = JSON.parse(localStorage.getItem(NOTAS)) || {}; } catch {}
const guarda = () => { try { localStorage.setItem(NOTAS, JSON.stringify(notas)); } catch {} };
let quien = 'turnos', ult = -1, actual = null, resumen = '', silencio = false;
const humanos = () => G.jug.filter(j => !j.bot && j.vivo);

export const DEV = {
  ocupado: null, salio: null,
  async abrir() { // reemplaza a la partida: deja la sala lista y muestra el panel
    if (G.fase === 'juego' || !humanos().length) return; activarSonido();
    if (G.jug.length < 2) for (const [n, f] of BOTS.slice(0, 3)) if (!G.jug.some(x => x.ficha === f)) sumar({ id: 'bot' + f, nombre: n, ficha: f, bot: true });
    G.fase = 'juego'; G.turno = -1; document.body.classList.remove('enlobby'); document.body.classList.add('endev'); $('#lobby').hidden = true; $('#hud').hidden = false; $('#bPausa').hidden = false; mundo.aLaFila(); mundo.mirar('general'); puedeVideo(); musicaOn(true);
    descansa(); arma(); panel.hidden = false;
  },
  pinta() { if (!panel.hidden) jugadores(); }, // entró o salió alguien
  async popazo() { if (this.ocupado) return; empieza('Popazo'); try { await pendientes(); } catch (e) { console.error(e); } termina(); }, // desde el celular, con el panel abierto
};

function descansa() { for (const j of G.jug) Object.assign(j, { pops: 3, pierde: false, sombrero: false, prenda: null, gritos: null, debe: 0 }); G.turno = -1; mundo.activa = null; estado(); pintar(); todosEsperan('Elijan un modo en la pantalla'); }
function acomoda(j, tipo) { // el que juega en su casilla y el resto cerca, así cada efecto tiene con quién pasar
  const i = TABLERO.map((t, k) => t === tipo ? k : -1).filter(k => k > 0).sort((a, b) => Math.abs(a - 24) - Math.abs(b - 24))[0]; j.pos = i; mundo.poner(j.id, i);
  rivales(j).forEach((r, k) => { r.pos = Math.max(1, Math.min(TABLERO.length - 1, i + (tipo === 'colado' ? 1 : -1) * (3 + k * 2))); mundo.poner(r.id, r.pos); });
}
function elige(tipo) {
  const H = humanos(); if (!H.length) return null; if (tipo === 'contala' && H.length === 1) return G.jug.find(j => j.bot) || null; // una sola persona: cuenta ella y el bot escucha
  return H.find(j => j.id === quien) || H[ult = (ult + 1) % H.length];
}
function empieza(n) { DEV.ocupado = n; DEV.salio = null; DEV.corto = false; panel.hidden = true; barra.hidden = false; barra.innerHTML = `<b>Prueba: ${esc(n)}</b><button class="boton r" id="cortar">Cortar y volver</button>`; $('#cortar').onclick = corta; }
function termina() { apura(1); mundo.prisa = 1; if (DEV.corto) silenciar(silencio); document.body.classList.remove('cortando'); G.quieta = G.sinPausa = false; G.cola.length = 0; media.parar(); cine.cuenta(0); $('#cine').hidden = $('#anuncio').hidden = $('#guia').hidden = true; ayuda(null); mundo.tapado = false; mundo.guardarDados(); mundo.mirar('general'); DEV.ocupado = null; barra.hidden = true; descansa(); arma(); panel.hidden = false; }
function corta() { // adelanta el reloj: el modo termina solo en un instante, sin dejar celulares colgados
  if (!DEV.ocupado || DEV.corto) return; if (G.pausada) seguir(); DEV.corto = true; silencio = $('#bSon').classList.contains('no'); silenciar(true); document.body.classList.add('cortando'); barra.innerHTML = '<b>Cortando…</b>'; mundo.prisa = 12; apura(80); callar(); G.jug.forEach(cancelar);
}
async function probar(tipo) {
  if (DEV.ocupado) return; const j = elige(tipo), t = TIPOS[tipo]; if (!j) return aviso('No hay ningún celular conectado.');
  empieza(t.n); actual = tipo; let falla = null; G.turno = G.jug.indexOf(j); G.rondas++; acomoda(j, tipo); mundo.activa = mundo.fichas.get(j.id); mundo.mirar('ficha', mundo.activa); pintar(); estado();
  try {
    G.quieta = t.g === 'desafio'; const otra = await caer(j); G.quieta = false;
    // los que pegan en el turno siguiente: se muestra también esa parte
    if (otra || tipo === 'sombrero') await avance(j); if (tipo === 'tanda') await turno(j);
    if (tipo === 'prenda') { locutor(`${j.nombre}, actuá. El resto grita ¡CORTEN! desde el celular cuando se salga del personaje.`); for (let s = 0; j.prenda && s < 60; s++) { await pausa(1000); if (s === 11 && !rivales(j).some(r => !r.bot)) corten(j, azar(rivales(j))); } }
    await pendientes(); if (t.g !== 'desafio') await pausa(1200);
  } catch (e) { console.error(e); falla = e; }
  resumen = falla ? `Se trabó: ${falla.message}. Mandale este texto a Claude.` : DEV.corto ? 'Cortaron la prueba por la mitad.' : t.g !== 'desafio' ? `Jugó ${j.nombre}.` : `${j.nombre} ${DEV.salio ? 'ganó: en una partida avanza 2 y suma un pop.' : 'perdió: en una partida retrocede 1.'}`;
  termina();
}

// Recorre los clips de ¿Quién lo Dijo? y los tráilers doblados, y anota cuáles no se pueden ver en esta compu
async function revisaClips() {
  if (DEV.ocupado) return; empieza('Revisión de clips'); actual = null; const L = [...DICHOS.flatMap(d => d.clips.map(k => ({ t: d.t, yt: k.yt, frase: 1 }))), ...PELIS.filter(p => p.la).map(p => ({ t: p.t, yt: p.la }))], mal = [], malos = [], sin = new Set(DICHOS.map(d => d.t));
  try { await puedeVideo(); await cine.abre('quien', 'Reviso video por video. Tarda unos minutos.'); for (let i = 0; i < L.length && !DEV.corto; i++) { cine.sub(`${L[i].frase ? 'Clip' : 'Tráiler doblado'}, ${i + 1} de ${L.length}: ${L[i].t}`); cine.video(true); const anda = await media.poner(L[i].yt, { mudo: true }), x = `${L[i].t} (${L[i].yt})`; if (!L[i].frase) { if (!anda) malos.push(x); } else if (anda) sin.delete(L[i].t); else mal.push(x); } await cine.cierra(); } catch (e) { console.error(e); }
  informe = DEV.corto ? '' : `Clips de ¿Quién lo Dijo?: andan ${L.filter(x => x.frase).length - mal.length} de ${L.filter(x => x.frase).length}.\n${sin.size ? 'Frases sin ningún clip: ' + [...sin].join(', ') + '.\n' : 'Todas las frases tienen al menos un clip que anda.\n'}${mal.length ? 'No andan: ' + mal.join(', ') + '\n' : ''}Tráilers doblados: ${malos.length ? 'no andan ' + malos.join(', ') + ' (se usa el original)' : 'andan todos'}.`; termina();
}
let informe = '';

// ================= panel =================
let av; function aviso(t) { const e = $('#devAviso'); if (!e) return; e.textContent = t; clearTimeout(av); av = window.setTimeout(() => e.textContent = '', 5000); }
function jugadores() {
  const H = humanos(), e = $('#devQuien'); if (!e) return; if (quien !== 'turnos' && !H.some(j => j.id === quien)) quien = 'turnos';
  e.innerHTML = H.length > 1 ? `<span>Juega</span><button data-q="turnos" aria-pressed="${quien === 'turnos'}">Una vez cada uno</button>${H.map(j => `<button data-q="${esc(j.id)}" aria-pressed="${quien === j.id}"><img src="${mundo.fotos.de(verDe(j))}" style="--col:${tinteDe(j)}" alt="">${esc(j.nombre)}</button>`).join('')}` : H.length ? `<span>Juega ${esc(H[0].nombre)}, con bots de relleno</span>` : '<span>No hay celulares conectados</span>';
  const c = $('#codigo').textContent; $('#devSala').textContent = G.solo ? '' : `Sala ${c}. Todavía se pueden sumar celulares.`;
}
function libreta() {
  const e = $('#devNota'); e.hidden = !actual; if (!actual) return; const t = TIPOS[actual];
  e.innerHTML = `<div><h3>${t.n}</h3><p>${esc(resumen)}</p><button class="boton v" data-t="${actual}">Probar otra vez</button></div><label>¿Qué le cambiarían?<textarea id="devTxt" rows="3" placeholder="Muy corto, muy difícil, no se entiende…"></textarea></label>`;
  const x = $('#devTxt'); x.value = notas[actual] || ''; x.oninput = () => { const v = x.value.trim(); v ? notas[actual] = v : delete notas[actual]; guarda(); marcas(); };
}
function marcas() { panel.querySelectorAll('.casDev').forEach(b => { b.classList.toggle('nota', !!notas[b.dataset.t]); b.querySelector('small').textContent = notas[b.dataset.t] ? 'Con nota' : ''; }); const n = Object.keys(notas).length; $('#devCopia').disabled = !n; $('#devCopia').textContent = n ? `Copiar notas (${n})` : 'Sin notas todavía'; }
async function copia() {
  const tx = 'Notas de prueba de ¡No me spoilees!\n' + LISTA.filter(t => notas[t]).map(t => `- ${TIPOS[t].n}: ${notas[t]}`).join('\n');
  try { await navigator.clipboard.writeText(tx); aviso('Notas copiadas. Pegalas donde quieran.'); } catch { const d = $('#devNota'); d.hidden = false; d.innerHTML = `<label>Copiá este texto<textarea rows="6" readonly>${esc(tx)}</textarea></label>`; d.querySelector('textarea').select(); }
}
function arma() {
  const y = panel.scrollTop; panel.innerHTML = `<header><h2>Modo desarrollador</h2><p>Tocá una casilla y se juega ya. Nadie tira el dado para llegar.</p><div class="bots"><button class="boton c" id="devCopia"></button><button class="boton r" id="devSale">Salir</button></div></header>
  <div id="devQuien" role="group" aria-label="Quién juega"></div><p id="devSala"></p><div id="devNota"></div><p id="devAviso" role="status"></p>
  ${GRUPOS.map(([g, n]) => `<h3>${n}</h3><div class="rej">${LISTA.filter(t => TIPOS[t].g === g).map(t => `<button class="casDev" data-t="${t}" style="--col:${TIPOS[t].col}"><canvas width="128" height="128"></canvas><span><b>${TIPOS[t].n}</b><small></small></span></button>`).join('')}</div>`).join('')}${informe ? `<div id="devInf"><textarea rows="5" readonly aria-label="Resultado de la revisión">${esc(informe)}</textarea></div>` : ''}<p class="pie"><button class="boton c" id="devClips">Revisar clips de ¿Quién lo Dijo?</button></p><p class="pie">El popazo se prueba desde el celular: siempre tienen 3 pops. En «Contala como Puedas», si hay una sola persona, cuenta ella y un bot escucha.</p>`;
  panel.querySelectorAll('.casDev').forEach(b => icono(b.firstChild.getContext('2d'), b.dataset.t, 64, 64, 116)); jugadores(); libreta(); marcas(); panel.scrollTop = actual ? 0 : y;
}
panel.onclick = e => { const b = e.target.closest('button'); if (!b) return; son('clic'); if (b.dataset.t) return probar(b.dataset.t); if (b.dataset.q) { quien = b.dataset.q; return jugadores(); } if (b.id === 'devSale') terminar(); if (b.id === 'devCopia') copia(); if (b.id === 'devClips') revisaClips(); };
