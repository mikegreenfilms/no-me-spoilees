// Taller de personajes: se arma la ficha, se guarda en este dispositivo y aparece para elegirla al entrar a jugar.
import './viejo.js';
import { THREE, Elenco, Reloj, Fotos, glb, ambiente, tarima, luzDeTarima, amort, FICHAS } from './base3d.js';
import { ACCESORIOS, CLASES, PALETA, TOPE, deFabrica, colorBase, colorInicial, colorDe, guardados, guarda } from './munecos.js'; import { son, activarSonido } from './sonido.js'; import { Ritmo, FICHA, bucle } from './rendimiento.js';
const $ = s => document.querySelector(s), q = new URLSearchParams(location.search), sala = /^[A-Za-z]{4}$/.test(q.get('sala') || '') ? q.get('sala').toUpperCase() : '', JUGANDO = !!sala || q.has('local'), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const azar = l => l[Math.random() * l.length | 0], mem = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
let L = null, solapa = 'ficha', nombre = '', fotos, tw; addEventListener('pointerdown', () => activarSonido(), { once: true });
const snd = k => !q.has('local') && son(k);
const sale = id => { if (id) mem('nms-ficha', 'm:' + id); location.href = sala ? 'cel.html?sala=' + sala : q.has('local') ? 'cel.html?local=1' : './'; };

class Taller extends Reloj {
  async cargar() {
    const cv = $('#c3d'), ritmo = new Ritmo({ tabla: FICHA, clave: 'ficha' }), Q = ritmo.q, r = this.r = new THREE.WebGLRenderer({ canvas: cv, antialias: Q.aa > 0, alpha: true, powerPreference: 'high-performance' }); r.shadowMap.enabled = true; const e = this.e = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(30, 1, .1, 60); const env = e.environment = await ambiente(r);
    const sol = luzDeTarima(Q.sombra); e.add(sol); e.add(new THREE.HemisphereLight('#fff', '#ff8fcb', .9));
    this.el = new Elenco(await glb(Q.liviano ? 'fichas-l.glb' : 'fichas.glb')); fotos = new Fotos(r, this.el, env, 200); this.plato = new THREE.Group(); this.plato.add(tarima()); e.add(this.plato); this.giro = this.va = 0;
    const med = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; r.setPixelRatio(ritmo.razon(w, h)); this.el.trama.value = 5 * r.getPixelRatio(); r.setSize(w, h, false); const a = w / h; this.cam.aspect = a; const d = a < .8 ? 8.6 / Math.max(.5, a) * .8 : 7.3; this.cam.position.set(0, 1.9, d); this.cam.lookAt(0, .92, 0); this.cam.updateProjectionMatrix(); }; new ResizeObserver(med).observe(cv); med();
    let px = null; const es = $('#escena'); es.onpointerdown = ev => { if (ev.target.closest('button')) return; px = ev.clientX; this.mano = 0; es.setPointerCapture(ev.pointerId); }; es.onpointermove = ev => { if (px === null) return; this.va += (ev.clientX - px) * .012; this.mano += Math.abs(ev.clientX - px); px = ev.clientX; }; es.onpointerup = es.onpointercancel = () => { if (px !== null && this.mano < 6 && this.f) { this.f.vy = -8; snd('pop'); } px = null; };
    ritmo.aplica = () => { sol.castShadow = ritmo.q.sombra > 0; med(); }; bucle(r, ritmo, d => { const n = Math.max(1, Math.ceil(d / .034)), dt = d / n; for (let i = 0; i < n; i++) { this.paso(dt); this.f?.paso(this.t, dt); this.giro = amort(this.giro, this.va, 9, dt); } this.plato.rotation.y = this.giro; r.render(e, this.cam); });
  }
  viste(look, salta) { if (!this.el) return; const vieja = this.f; this.f = this.el.crear(look); if (vieja) { this.plato.remove(vieja.raiz); this.f.fase = vieja.fase; } if (salta) this.f.vy = -7; this.plato.add(this.f.raiz); document.body.style.setProperty('--col', colorDe(look, FICHAS[look.f].col)); }
  mira(v) { this.va = Math.round(this.va / 6.2832) * 6.2832 + v; }
}
const T = new Taller();
const cartel = t => { const c = $('#cartelito'); c.textContent = t; clearTimeout(tw); tw = setTimeout(() => c.textContent = '', 2600); };
const cambia = (salta = true) => { T.viste(L, salta); snd('pop'); };
const SOLAPAS = [['ficha', 'Personaje'], ['color', 'Colores'], ...CLASES.map(k => [k, ACCESORIOS[k].n])], ESPALDA = ['capa', 'alas', 'cohete'];

const paleta = (id, v) => { const suelto = !PALETA.includes(v); return `<div class="colores" data-z="${id}">${PALETA.map(c => `<button data-c="${c}" style="--c:${c}" aria-label="Color ${c}" aria-pressed="${c === v}"></button>`).join('')}<label aria-label="Elegir cualquier color" title="Elegir cualquier color" ${suelto ? `style="background:${v};outline:4px solid var(--azul);outline-offset:1px"` : ''}><input type="color" value="${v}"></label></div>`; };
function opciones() {
  const o = $('#opciones'), y = o.scrollTop; document.querySelectorAll('#pestanas button').forEach(b => b.setAttribute('aria-selected', b.dataset.s === solapa));
  if (solapa === 'ficha') o.innerHTML = `<div class="piezas">${FICHAS.map((f, i) => `<button data-f="${i}" style="--c:${f.col}" aria-label="${f.n}" aria-pressed="${i === L.f}"><img src="${fotos.de(i)}" alt=""></button>`).join('')}</div>`;
  else if (solapa === 'color') o.innerHTML = [['c', 'Cuerpo'], ['d', 'Detalles'], ['z', 'Zapatos']].map(([z, n]) => `<div class="zona"><h3>${n}</h3>${paleta(z, L[z])}</div>`).join('');
  else { const k = solapa, m = L[k]; o.innerHTML = `${m ? `<div class="zona"><h3>${ACCESORIOS[k].l[m[0]][0]}</h3>${paleta('acc', m[1])}</div>` : ''}<div class="piezas"><button data-a="" aria-pressed="${!m}">Nada</button>${Object.entries(ACCESORIOS[k].l).map(([id, [n, c]]) => `<button data-a="${id}" aria-label="${n}" title="${n}" aria-pressed="${m?.[0] === id}"><img src="${fotos.accesorio(k, id, m?.[0] === id ? m[1] : c)}" alt=""></button>`).join('')}</div>`; }
  o.scrollTop = y;
  o.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const f = +b.dataset.f, v = deFabrica(L.f), n = deFabrica(f); for (const z of ['c', 'd', 'z']) if (L[z] === v[z]) L[z] = n[z]; L.f = f; cambia(); cartel(FICHAS[f].n); opciones(); });
  o.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const id = b.dataset.a; if (id) { L[solapa] = [id, colorInicial(solapa, id, L.f)]; cartel(ACCESORIOS[solapa].l[id][0]); } else delete L[solapa]; T.mira(ESPALDA.includes(id) ? 2.5 : 0); cambia(); o.scrollTop = 0; opciones(); });
  o.querySelectorAll('.colores').forEach(z => { const pon = (c, fin) => { if (z.dataset.z === 'acc') L[solapa][1] = c; else L[z.dataset.z] = c; fin ? (cambia(false), opciones()) : T.viste(L); }; z.querySelectorAll('button').forEach(b => b.onclick = () => pon(b.dataset.c, true)); const i = z.querySelector('input'); i.oninput = () => pon(i.value); i.onchange = () => pon(i.value, true); });
}
function edita(m) {
  L = m ? structuredClone(m) : { ...deFabrica(Math.random() * 8 | 0) }; nombre = m?.n || (JUGANDO && mem('nms-nombre')) || ''; solapa = 'ficha'; $('#azar').hidden = false; T.mira(0);
  $('#taller').innerHTML = `<div id="pestanas" role="tablist">${SOLAPAS.map(([k, n]) => `<button role="tab" data-s="${k}">${n}</button>`).join('')}</div><div id="opciones"></div><form id="pie"><input type="text" id="nom" maxlength="12" autocomplete="off" placeholder="Ponele un nombre" aria-label="Nombre del personaje" value="${esc(nombre)}"><button class="boton r">${JUGANDO ? 'Guardar y jugar' : 'Guardar'}</button><p id="av" role="status"></p></form>`;
  document.querySelectorAll('#pestanas button').forEach(b => b.onclick = () => { solapa = b.dataset.s; snd('clic'); $('#opciones').scrollTop = 0; opciones(); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); });
  $('#pie').onsubmit = e => { e.preventDefault(); const l = guardados(), n = $('#nom').value.trim() || FICHAS[L.f].n, id = L.id || 'p' + Date.now().toString(36) + (Math.random() * 1e4 | 0), x = { ...L, id, n }, i = l.findIndex(y => y.id === id); i < 0 ? l.push(x) : l[i] = x;
    if (l.length > TOPE) return $('#av').textContent = `Ya tenés ${TOPE} personajes. Borrá uno para guardar este.`; if (!guarda(l)) return $('#av').textContent = 'Este navegador no deja guardar. Probá fuera del modo privado.'; snd('gana'); if (JUGANDO) { mem('nms-nombre', n); return sale(id); } mem('nms-ficha', 'm:' + id); lista('¡Guardado!'); };
  T.viste(L, true); opciones();
}
function lista(t) {
  const l = guardados(); if (!l.length) return edita(); $('#azar').hidden = true; L = null; T.viste(l.at(-1), true); T.mira(0);
  $('#taller').innerHTML = `<div id="lista"><h1>${t || 'Tus personajes'}</h1><p>${JUGANDO ? 'Tocá uno para jugar con él.' : 'Quedan guardados solo en este dispositivo y aparecen cuando elegís con quién jugar. Si vas a jugar desde el celular, crealo en el celular.'}</p><div class="mios">${l.map(m => `<div class="mio" style="--c:${colorDe(m, FICHAS[m.f].col)}"><img src="${fotos.de(m)}" alt="${esc(m.n)}" data-ver="${m.id}"><b>${esc(m.n)}</b><div><button data-ed="${m.id}">Editar</button><button class="chau" data-bo="${m.id}">Borrar</button></div></div>`).join('')}</div><div class="fila">${l.length < TOPE ? '<button class="boton r" id="nuevo">Crear otro</button>' : ''}${JUGANDO ? '' : '<button class="boton v" id="listo">Volver al menú</button>'}</div></div>`;
  const de = id => l.find(m => m.id === id), on = (s, f) => document.querySelectorAll(s).forEach(b => b.onclick = () => { snd('clic'); f(b); });
  on('[data-ver]', b => JUGANDO ? sale(b.dataset.ver) : T.viste(de(b.dataset.ver), true)); on('[data-ed]', b => edita(de(b.dataset.ed))); on('#nuevo', () => edita()); on('#listo', () => sale());
  on('[data-bo]', b => { const m = de(b.dataset.bo), d = $('#borra'); d.innerHTML = `<h2>¿Borrar a ${esc(m.n)}?</h2><p>No se puede recuperar.</p><div><button class="boton c" data-no>No, dejalo</button><button class="boton r" data-si>Sí, borrar</button></div>`; d.showModal(); d.querySelector('[data-no]').onclick = () => d.close(); d.querySelector('[data-si]').onclick = () => { d.close(); guarda(l.filter(x => x !== m)); lista(); }; });
}
$('#volver').onclick = () => { snd('clic'); L && guardados().length ? lista() : sale(); };
$('#azar').onclick = () => { const f = Math.random() * 8 | 0, p = () => azar(PALETA), v = { id: L.id, f, c: p(), d: p(), z: p() }; for (const [k, pr] of [['lentes', .7], ['bigote', .55], ['gorro', .85], ['extra', .7]]) if (Math.random() < pr) { const id = azar(Object.keys(ACCESORIOS[k].l)); v[k] = [id, Math.random() < .5 ? colorBase(k, id) : p()]; } if (!v.id) delete v.id; L = v; T.mira(0); cambia(); opciones(); };
(async () => { try { await document.fonts.load('30px "Bowlby One"'); await T.cargar(); } catch (e) { console.error(e); $('#taller').innerHTML = '<div id="lista"><h1>No cargó el taller</h1><p>Probá con el navegador actualizado y la aceleración gráfica activada.</p></div>'; return; } q.has('nuevo') || !guardados().length ? edita() : lista(); window.LISTO = true; window.taller = T; })();
