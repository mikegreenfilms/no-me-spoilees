// Los desafíos. Cada uno recibe al jugador de turno y devuelve { ok, robo?, listo? }
import { G, cine, pedir, espera, todosEsperan, cancelar, aviso, rivales, explica, azar, mezcla, esc, pausa, golpe, locutor, estado, pintar } from './pantalla.js';
import { pon as setTimeout, saca as clearTimeout, ahora } from './tiempo.js';
import * as M from './media.js'; import { son } from './sonido.js'; import { iconoCanvas } from './iconos.js';
import { ELENCOS, DICHOS, PARECIDAS, fotos, autores, cuadro, precarga } from './elencos.js';
import { BARRAS, TINTA, preguntas } from './barras.js'; import { DESTEÑIDOS, PALETA, opciones, traer } from './colores.js'; import { PELIS, FOLEY, TRADUCTOR, PROHIBIDAS, acierta, enCastellano } from './contenido.js'; import { filtra, escenas, cinco, contables, claseDe } from './categorias.js';
const usadas = {}, vistas = {}; // no repite hasta agotar el mazo, y prefiere títulos que todavía no salieron en ninguna casilla. hablado: casi siempre, uno con video en español
const titulo = x => x.t ?? x.k ?? x[0], menos = l => { const v = x => vistas[titulo(x)] || 0, m = Math.min(...l.map(v)); return l.filter(x => v(x) === m); };
function saca(k, lista, hablado) { const u = usadas[k] ||= new Set(); let l = lista.filter(x => !u.has(titulo(x))); if (!l.length) { u.clear(); l = lista; } if (hablado && Math.random() < .9) { const e = l.filter(enCastellano); if (e.length) l = e; } const x = azar(menos(l)); u.add(titulo(x)); vistas[titulo(x)] = (vistas[titulo(x)] || 0) + 1; return x; }
const BOT = { adivinar: ['tia', 'emoji', 'traductor'], cambio: { foto: 'emoji', oreja: 'tia', musica: 'traductor', doblaje: 'mimica' } };
export const retoParaBot = t => ({ musica: 'traductor', doblaje: 'emoji', foley: 'tia', cinco: 'orden', mimica: 'emoji', contala: 'tia' })[t] || t;
export const sinVideoCambio = (t, bot) => { const c = BOT.cambio[t] || t; return bot ? retoParaBot(c) : c; };
const n = j => esc(j.nombre); let ultimoColor = '';

// Todos escriben a la vez. El de turno tiene 3 intentos; si falla, cobra el primer rival que acertó.
async function adivinar(j, p, seg, { titulo = '¿Qué peli o serie es?', alFinal, mas } = {}) { // mas: datos extra para el celular
  let robo = null, vidas = 3; cine.butacas([j, ...rivales(j)]); cine.cuenta(seg);
  const bot = pr => () => { const ok = Math.random() < pr; return { v: ok, ms: 6000 + Math.random() * (seg * 500) }; };
  const deRival = rivales(j).map(r => pedir(r, { v: 'escribir', titulo, ...mas, nota: `Si ${j.nombre} falla y vos acertás primero, le robás la escena.` }, { seg, valida: v => acierta(v, p) ? true : { sigue: true }, bot: bot(.3) }).then(v => { if (v === true) { robo ||= r; cine.marca(r, '', '✓'); espera(r, '¡La sabés! Ahora poné cara de póker.'); } }));
  const ok = await pedir(j, { v: 'escribir', titulo, ...mas, vidas, mio: true, paso: true }, { seg, valida: v => v === null ? false : acierta(v, p) ? true : --vidas > 0 ? { sigue: true, vidas } : false, bot: bot(.55) });
  rivales(j).forEach(cancelar); await Promise.all(deRival); cine.cuenta(0); cine.marca(j, ok === true ? 'ok' : 'mal', ok === true ? '✓' : '✗'); alFinal?.(); son(ok === true ? 'ding' : 'castigo'); return { ok: ok === true, robo };
}
async function revela(p, r, j) {
  todosEsperan(r.ok ? `¡${j.nombre} acertó!` : 'Miren la pantalla'); cine.sub(r.ok ? `¡Correcto, ${j.nombre}!` : r.robo ? `${j.nombre} falló, pero ${r.robo.nombre} la tenía` : 'No era por ahí'); const placa = `<div class="placa">${esc(p.t)}<small>${p.y || ''}</small></div>`;
  if (p.yt && M.hayVideo) { M.bucle(null); cine.video(false); cine.pon('<div class="g">Y era…</div>', '#ffd36e'); if (await M.ponerHablado(p)) { cine.pon(placa); cine.video(true); await pausa(7000); return; } }
  cine.pon(`<canvas id="rv" width="300" height="300" style="width:14vw"></canvas><div class="g">${esc(p.t)}</div><p>${p.y || ''}</p>`, r.ok ? '#9be3b8' : '#ffb1a6'); document.getElementById('rv')?.getContext('2d').drawImage(iconoCanvas(r.ok ? 'pop' : 'critico', 300), 0, 0); await pausa(3200);
}
async function votacion(j, titulo, si, no) { // votan los demás; con empate gana el jugador
  const V = rivales(j); if (!V.length) return true; cine.butacas(V); cine.cuenta(20); espera(j, 'La sala está votando…'); let a = 0, b = 0;
  await Promise.all(V.map(r => pedir(r, { v: 'votar', titulo, si, no }, { seg: 20 }).then(v => { if (v === null) return; v ? a++ : b++; cine.marca(r); espera(r, 'Voto en la urna'); })));
  cine.cuenta(0); const ok = a >= b; if (ok) j.st.risas++; cine.pon(`<div class="g">${a} a ${b}</div><p>${ok ? esc(si) : esc(no)}</p>`, ok ? '#9be3b8' : '#ffb1a6'); son(ok ? 'gana' : 'pierde'); await pausa(2400); return ok;
}
// Busca un video que ande; si uno está bloqueado o borrado, prueba con otro
async function videoSano(k, lista, op) { for (let i = 0; i < 5; i++) { const p = saca(k, lista, op.hablado), s = op.azar ? await M.ponerAlAzar(p.yt, op) : await M.poner(p.yt, { ...op, desde: p.desde }) ? p.desde : null; if (s !== null) return { p, s }; } return null; }

// Cuatro fotos en la tele y en los celulares. Elige el de turno; si falla, cobra el primer rival que acertó.
const LETRA = ['A', 'B', 'C', 'D'], rejilla = (im, cara) => `<div class="cuatro ${cara ? 'caras' : ''}">${im.map((u, i) => `<div><img src="${esc(u)}" alt=""><i>${LETRA[i]}</i></div>`).join('')}</div>`;
async function elegir4(j, vista, c, seg) {
  let robo = null; const v4 = x => ({ v: 'fotos', ops: LETRA, ...vista, ok: x.bot ? c : null }); cine.butacas([j, ...rivales(j)]); cine.cuenta(seg);
  const R = rivales(j).map(r => pedir(r, v4(r), { seg }).then(v => { if (v === null) return; cine.marca(r); if (v === c) robo ||= r; espera(r, 'Respuesta guardada'); })), v = await pedir(j, { ...v4(j), mio: true }, { seg }); espera(j, 'A ver, a ver…'); rivales(j).forEach(cancelar); await Promise.all(R); cine.cuenta(0);
  const ok = v === c; cine.marca(j, ok ? 'ok' : 'mal', ok ? '✓' : '✗'); son(ok ? 'ding' : 'castigo'); return { ok, robo };
}
// Pone el clip con sonido justo antes de la frase. Devuelve cuántos segundos dejarlo, o 0 si ese video no anda
export async function ponerFrase(k) { if (!await M.poner(k.yt, { desde: 0, mudo: true })) return 0; const D = M.duracion() || 60; if (D <= 36) { M.ir(0); M.sonar(true); return Math.max(4, D - 1); } const a = Math.max(0, Math.min(D - 20, (k.seg ?? k.en * D) - 11)); M.ir(a); M.sonar(true); return Math.min(24, D - a - 1); }

// Un personaje por columna. El alto de cada franja es proporcional; al revelar, cada color dice qué era.
export const columnas = (l, dice) => { const M = Math.max(...l.map(p => p.al)); return `<div class="colus ${dice ? 'dice' : ''} ${l.length > 3 ? 'varias' : ''}">${l.map((p, i) => { const S = p.b.reduce((s, b) => s + b.k, 0), tot = S; return `<figure style="--i:${i}"><div class="colu" style="--al:${l.length > 1 ? p.al / M : 1};--an:${p.an}">${p.b.map(b => `<i style="flex:${b.k / tot};background:${TINTA[b.c]}">${dice && l.length === 1 ? `<span>${esc(b.q)}</span>` : ''}</i>`).join('')}</div>${dice ? `<figcaption>${esc(p.n)}</figcaption>` : ''}</figure>`; }).join('')}</div>`; };

const otro = async (t, j) => { await explica(j, t); return RETOS[t](j); }; // cuando un desafío no se puede armar, se juega otro: también se explica
export const RETOS = {
  async foto(j) {
    await cine.abre('foto', 'Te olvidaste los lentes: guiate por las siluetas, los colores y el movimiento.'); todosEsperan('Limpiando los lentes…'); cine.pon('<div class="g">Rebobinando…</div>', '#ff8fcb');
    const x = await videoSano('foto', filtra(PELIS).filter(p => p.yt), { mudo: true, vel: .25, azar: true, hablado: true }); if (!x) { await cine.cierra(); return otro('emoji', j); }
    M.bucle(x.s, 1.1); const luz = await M.luz(x.p.yt, x.s); cine.pon(''); cine.video(true, { entero: false, miope: true, luz }); cine.aclara(36, luz); /* se adivinan siluetas y colores; las letras no */ const r = await adivinar(j, x.p, 38, {}); await revela(x.p, r, j); await cine.cierra(); return r;
  },
  async oreja(j) {
    await cine.abre('oreja', 'Paren la oreja: suena una vez, diez segundos.'); todosEsperan('Silencio, que va a sonar'); cine.pon('<div class="g">Buscando el casete…</div>', '#9be3b8'); let p, a;
    for (let i = 0; i < 5 && !a; i++) { p = saca('oreja', filtra(PELIS).filter(q => q.m), true); const l = await M.buscarMusica(p.m[0]), h = l.find(s => (s.titulo + ' ' + s.disco).toLowerCase().includes(p.m[1])); a = h && await M.cargarAudio(h.audio); }
    if (!a) { await cine.cierra(); return otro('tia', j); }
    cine.pon(`<div class="ondas">${Array.from({ length: 13 }, (_, i) => `<i style="animation-delay:${-i * .13}s;animation-duration:${.35 + (i * 7 % 5) * .08}s"></i>`).join('')}</div><p>¿De qué peli o serie es?</p>`, '#ffd36e'); await M.sonarAudio(a); const t = setTimeout(() => { M.pararAudio(); document.querySelectorAll('.ondas i').forEach(i => i.style.animationPlayState = 'paused'); }, 10000);
    const r = await adivinar(j, p, 32); clearTimeout(t); M.pararAudio(); await revela(p, r, j); await cine.cierra(); return r;
  },
  async tia(j) { const p = saca('tia', filtra(PELIS).filter(q => q.s), true); await cine.abre('tia', '«Te cuento la que vi anoche…»'); cine.pon(`<div class="largo">«${esc(p.s)}»</div>`, '#ffd36e'); const r = await adivinar(j, p, 35, { titulo: '¿Cuál vio tu tía?' }); await revela(p, r, j); await cine.cierra(); return r; },
  async barras(j) {
    const P = preguntas(filtra(BARRAS)), libres = P.filter(x => !(usadas.barras ||= new Set()).has(x.id)), L = libres.length ? libres : (usadas.barras.clear(), P); if (!L.length) return otro('emoji', j);
    const x = azar(menos(Math.random() < .45 && L.some(q => q.grupo) ? L.filter(q => q.grupo) : L.some(q => !q.grupo) ? L.filter(q => !q.grupo) : L)); usadas.barras.add(x.id); vistas[x.t] = (vistas[x.t] || 0) + 1; const k = claseDe(x.t), peli = PELIS.find(p => p.t === x.t);
    await cine.abre('barras', x.grupo ? 'Van juntos: ¿de qué peli o serie son?' : 'Arriba el pelo, abajo los zapatos. ¿Quién es?'); cine.pon(columnas(x.q), '#bcd0ff');
    const pista = setTimeout(() => cine.sub(x.grupo ? `Pista: es una ${k.serie ? 'serie' : 'peli'} que empieza con «${x.t.replace(/^(El|La|Los|Las|The) /, '')[0]}».` : `Pista: sale de una ${k.serie ? 'serie' : 'peli'} y su nombre empieza con «${x.id.replace(/^(El|La|Los|Las|Un|Una) /, '')[0]}».`), 18000);
    const r = await adivinar(j, { t: x.t, a: [...(peli?.a || []), ...x.q.flatMap(p => [p.n, ...p.alias])] }, 38, { titulo: x.grupo ? '¿De qué peli o serie son?' : '¿Qué personaje es?', mas: { sug: 'personajes' }, alFinal: () => clearTimeout(pista) });
    todosEsperan(r.ok ? `¡${j.nombre} acertó!` : 'Miren la pantalla'); cine.sub(r.ok ? `¡Correcto, ${j.nombre}!` : r.robo ? `${j.nombre} falló, pero ${r.robo.nombre} la tenía` : 'No era por ahí'); cine.pon(`${columnas(x.q, true)}${!x.grupo && x.id === x.t ? '' : `<div class="titulo4">${esc(x.t)}</div>`}`, r.ok ? '#9be3b8' : '#ffb1a6'); await pausa(5200); await cine.cierra(); return r;
  },
  // Un personaje sin su color de siempre y cuatro colores; al final recupera el verdadero
  async lavado(j) {
    await cine.abre('lavado', 'Entró con un color y salió con otro. ¿Cuál tenía?'); todosEsperan('Esperando que termine el centrifugado…'); cine.pon('<div class="g">Centrifugando…</div>', '#ffd0c4'); const U = usadas.lavado ||= new Set(), T = filtra(DESTEÑIDOS); let x, im;
    for (let i = 0; i < 5 && !im; i++) { let L = T.filter(p => !U.has(p.q)); if (!L.length) { U.clear(); L = T; } const otro = L.filter(p => p.c !== ultimoColor); x = azar(menos(otro.length ? otro : L)); U.add(x.q); im = await traer(x); }
    if (!im) { await cine.cierra(); return otro('traductor', j); } ultimoColor = x.c; vistas[x.t] = (vistas[x.t] || 0) + 1; const ops = opciones(x.c, mezcla), c = ops.indexOf(x.c), son1 = /^(los|las) /.test(x.q) ? 'eran' : 'era', preg = `¿De qué color ${son1} ${x.q}?`, may = s => s[0].toUpperCase() + s.slice(1);
    cine.sub('Elegí el color en tu celular. Hay una sola chance.'); cine.pon(`<h3 class="titulo4">${esc(preg)}</h3><div class="lavado"><div class="ropa"></div><div class="tintes">${ops.map((o, i) => `<div style="--t:${PALETA[o][1]}"><i>${LETRA[i]}</i><b>${may(o)}</b></div>`).join('')}</div></div>`, '#ffd0c4');
    im.color.className = 'vivo'; document.querySelector('.ropa')?.append(im.gris, im.color); const r = await elegir4(j, { v: 'colores', titulo: preg, ops: ops.map(may), tintes: ops.map(o => PALETA[o][1]) }, c, 22);
    document.querySelector('.ropa')?.classList.add('lista'); document.querySelectorAll('.tintes > div').forEach((d, i) => d.classList.add(i === c ? 'ok' : 'mal')); cine.sub(r.ok ? `¡Sí! ${may(x.q.replace(/ \(.*\)$/, ''))} ${son1} de color ${x.c}.` : `${may(x.q.replace(/ \(.*\)$/, ''))} ${son1} de color ${x.c}.`); todosEsperan(r.ok ? `¡${j.nombre} la sabía!` : 'Miren la pantalla');
    document.querySelector('#contenido')?.insertAdjacentHTML('beforeend', `<small class="cred">${esc(im.cred)}</small>`); await pausa(5600); await cine.cierra(); return r;
  },
  async emoji(j) { const p = saca('emoji', filtra(PELIS), true); await cine.abre('emoji', 'Traducí los emojis a un título.'); cine.pon(`<div class="em">${p.e}</div>`, '#bcd0ff'); const r = await adivinar(j, p, 35); await revela(p, r, j); await cine.cierra(); return r; },
  async traductor(j) {
    const T = filtra(TRADUCTOR), [es, donde, ok] = saca('trad', T), ops = mezcla([ok, ...mezcla([...new Set(T.map(t => t[2]))].filter(t => t !== ok)).slice(0, 3)]), c = ops.indexOf(ok), seg = 22; let robo = null;
    await cine.abre('traductor', `Así le pusieron en ${donde}. ¿Cuál es el título original?`); cine.pon(`<div class="g">${esc(es)}</div><div class="tira-op">${ops.map(o => `<span>${esc(o)}</span>`).join('')}</div>`, '#9be3b8'); cine.butacas([j, ...rivales(j)]); cine.cuenta(seg);
    const R = rivales(j).map(r => pedir(r, { v: 'opciones', titulo: es, ops, ok: r.bot ? c : null }, { seg }).then(v => { if (v === null) return; cine.marca(r); if (v === c) robo ||= r; espera(r, 'Respuesta guardada'); })), v = await pedir(j, { v: 'opciones', titulo: es, ops, ok: j.bot ? c : null, mio: true }, { seg }); espera(j, 'A ver, a ver…'); rivales(j).forEach(cancelar); await Promise.all(R); cine.cuenta(0);
    document.querySelectorAll('.tira-op span')[c]?.classList.add('ok'); cine.marca(j, v === c ? 'ok' : 'mal', v === c ? '✓' : '✗'); cine.sub(v === c ? `¡${j.nombre} habla idiomas!` : `Era «${ok}»`); son(v === c ? 'ding' : 'castigo'); await pausa(3000); await cine.cierra(); return { ok: v === c, robo };
  },
  // Tres actores del elenco y uno que no: hay que marcar al que sobra
  async infiltrado(j) {
    await cine.abre('infiltrado', 'Tres actuaron ahí. Uno se coló en la foto.'); todosEsperan('Armando la foto del elenco…'); cine.pon('<div class="g">Buscando las fotos…</div>', '#ffd36e'); let p, L, c;
    for (let i = 0; i < 4 && !L; i++) { p = saca('elenco', filtra(ELENCOS)); const falso = azar(p.no), n4 = mezcla([falso, ...mezcla(p.si).slice(0, 3)]); try { const r = await fotos(n4); if (r.every(x => x.img) && await precarga(r.map(x => x.img))) { L = r; c = n4.indexOf(falso); } } catch (e) { console.warn(e); } }
    if (!L) { await cine.cierra(); return otro('traductor', j); } const cred = autores(L);
    cine.sub(`¿Quién NO actuó en «${p.t}»?`); cine.pon(`<h3 class="titulo4">${esc(p.t)}</h3>${rejilla(L.map(x => x.img), true)}`, '#ffd36e'); const r = await elegir4(j, { titulo: '¿Quién es el infiltrado?', sub: `No actuó en «${p.t}»`, fotos: L.map(x => x.img), cara: true }, c, 25);
    document.querySelectorAll('.cuatro > div').forEach((d, i) => { d.classList.add(i === c ? 'mal' : 'ok'); d.insertAdjacentHTML('beforeend', `<b>${esc(L[i].n)}</b>`); }); cine.sub(r.ok ? `¡Lo descubriste! ${L[c].n} no estaba en el elenco.` : `Se te escapó: ${L[c].n} no estaba en el elenco.`); const a = await Promise.race([cred, pausa(1500)]); document.querySelector('#contenido')?.insertAdjacentHTML('beforeend', `<small class="cred">Fotos de Wikimedia Commons${a ? ': ' + esc(a) : ''}</small>`); todosEsperan(r.ok ? `¡${j.nombre} lo descubrió!` : 'Miren quién era'); await pausa(6000); await cine.cierra(); return r;
  },
  // Una frase y cuatro escenas parecidas; al final se ve el clip para comprobarlo
  async quien(j) {
    await cine.abre('quien', 'Una frase, cuatro escenas. ¿En cuál la dicen?'); todosEsperan('Cortando las escenas…'); cine.pon('<div class="g">Cortando las escenas…</div>', '#ffc4e4'); let p, ops, c;
    for (let i = 0; i < 4 && !ops; i++) { p = saca('dichos', filtra(DICHOS)); const ya = new Set([p.t]), cat = x => claseDe(x.t).c[0], trailers = mezcla(filtra(PELIS).filter(x => x.yt && !!x.serie === claseDe(p.t).serie)).map(x => ({ t: x.t, img: x.yt + '/2' })), otras = [...mezcla(filtra([...DICHOS, ...PARECIDAS]).filter(x => x.g === p.g)), ...trailers.filter(x => cat(x) === cat(p)), ...trailers].filter(x => !ya.has(x.t) && ya.add(x.t)).slice(0, 3), l = mezcla([p, ...otras]); if (l.length === 4 && await precarga(l.map(x => cuadro(x.img)))) { ops = l; c = l.indexOf(p); } }
    if (!ops) { await cine.cierra(); return otro('traductor', j); } const im = ops.map(x => cuadro(x.img));
    cine.pon(`<h3 class="titulo4">«${esc(p.f)}»</h3>${rejilla(im)}`, '#ffc4e4'); const r = await elegir4(j, { titulo: `«${p.f}»`, sub: '¿En qué escena la dicen?', fotos: im }, c, 28);
    document.querySelectorAll('.cuatro > div').forEach((d, i) => { d.classList.add(i === c ? 'ok' : 'mal'); d.insertAdjacentHTML('beforeend', `<b>${esc(ops[i].t)}</b>`); }); cine.sub(r.ok ? `¡Sí! Es de «${p.t}». Comprobalo.` : `Era de «${p.t}». Mirá y escuchá.`); todosEsperan(r.ok ? `¡${j.nombre} la sabía!` : 'Miren la pantalla'); await pausa(3000);
    const placa = `<div class="placa">«${esc(p.f)}»<small>${p.o === p.f ? '' : esc(p.o) + ' '}${esc(p.t)}, ${p.y}</small></div>`; if (M.hayVideo) for (const k of p.clips) { const d = await ponerFrase(k); if (!d) continue; M.subtitulos(true); cine.pon(placa); cine.video(true); await pausa(d * 1000); break; }
    await cine.cierra(); return r;
  },
  async orden(j) {
    const L = [], P = mezcla(filtra(PELIS)); for (const dif of [2, 0]) for (const p of P) if (L.length < 4 && L.every(q => Math.abs(q.y - p.y) > dif)) L.push(p); if (L.length < 4) return otro('emoji', j); const bien = [...L].sort((a, b) => a.y - b.y).map(p => L.indexOf(p)), seg = 40;
    await cine.abre('orden', 'De la más vieja a la más nueva.'); cine.pon(`<div class="tira-op">${L.map(p => `<span>${esc(p.t)}</span>`).join('')}</div>`, '#ffc4e4'); todosEsperan(`${j.nombre} está revolviendo cajas de VHS`, j); cine.butacas([j]); cine.cuenta(seg);
    const v = await pedir(j, { v: 'ordenar', titulo: 'Tocá en orden: la más vieja primero', ops: L.map(p => p.t) }, { seg, bot: () => ({ v: Math.random() < .5 ? bien : [0, 1, 2, 3], ms: 5000 }) }), ok = !!v && bien.every((x, i) => x === v[i]); cine.cuenta(0); espera(j);
    cine.pon(`<div class="tira-op">${bien.map((i, k) => `<span class="${v && v[k] === i ? 'ok' : ''}">${L[i].y} · ${esc(L[i].t)}</span>`).join('')}</div>`, ok ? '#9be3b8' : '#ffb1a6'); cine.marca(j, ok ? 'ok' : 'mal', ok ? '✓' : '✗'); son(ok ? 'ding' : 'castigo'); await pausa(4200); await cine.cierra(); return { ok };
  },
  async musica(j) {
    await cine.abre('musica', `${j.nombre} elige la canción en su celular.`); todosEsperan(`${j.nombre} está musicalizando. Preparen la risa.`, j); cine.pon('<div class="g">Cortando el audio…</div>', '#ffd36e'); const x = await videoSano('musica', filtra(PELIS).filter(p => p.yt), { mudo: true, azar: true }); if (!x) { await cine.cierra(); return otro('traductor', j); }
    const D = 15; M.bucle(x.s, D); cine.pon(''); cine.video(true, { entero: false }); cine.cuenta(100); const c = await pedir(j, { v: 'cancion', titulo: 'Ponele música a la escena', dur: D }, { seg: 100 }); cine.cuenta(0); M.bucle(null); espera(j, '¡A la sala de montaje!');
    if (!c?.audio || !/^https:\/\/[\w.-]+\.(apple\.com|mzstatic\.com)\//.test(c.audio)) { cine.sub('Se acabó el tiempo y no hubo canción.'); await pausa(1800); await cine.cierra(); return { ok: false }; }
    cine.sub('Estreno mundial'); const a = await M.cargarAudio(c.audio); if (!a) { cine.sub('Esa canción no quiso sonar. No cuenta: te salvaste.'); await pausa(2200); await cine.cierra(); return { ok: true }; }
    son('claqueta'); await M.poner(x.p.yt, { desde: x.s, mudo: true }); cine.pon(`<div class="placa">${esc(c.titulo)}<small>${esc(c.artista)}, elegida por ${n(j)}</small></div>`); await M.sonarAudio(a, +c.desde || 0); await pausa(D * 1000); M.parar(); cine.video(false); cine.pon('<div class="g">¿Se rieron?</div>', '#ffd36e'); const ok = await votacion(j, '¿Quedó gracioso?', 'Me reí', 'Ni una mueca'); await cine.cierra(); return { ok };
  },
  async doblaje(j) {
    const D = 12; await cine.abre('doblaje', 'Miren la escena sin sonido. ¿Qué decían?'); todosEsperan(`${j.nombre} va a doblar esta escena`, j); cine.pon('<div class="g">Apagando los parlantes…</div>', '#ffc4e4'); const x = await videoSano('dob', escenas(), { mudo: true, hablado: true }); if (!x) { await cine.cierra(); return otro('mimica', j); }
    let desde = x.s, ocupado = false; const cartelito = () => cine.pon(`<div class="placa"><small>${esc(x.p.t)}</small>${esc(x.p.n)}</div>`); M.bucle(desde, D); cartelito(); cine.video(true);
    const g = await pedir(j, { v: 'grabar', titulo: x.p.n, peli: x.p.t, dur: D }, { seg: 110, evento: async e => {
      if (ocupado) return; if (e === 'mover') { desde = (desde + 10) % Math.max(20, M.duracion() - D - 2); M.bucle(desde, D); M.ir(desde); }
      if (e === 'listo') { ocupado = G.sinPausa = true; M.bucle(null); for (const c of ['3', '2', '1']) { cine.pon(`<div class="golpe relieve">${c}</div>`); son('tic'); aviso(j, { t: 'cuenta', c }); await pausa(800); } cine.pon('<div class="placa">● GRABANDO</div>'); await M.poner(x.p.yt, { desde, mudo: true }); aviso(j, { t: 'graba', dur: D }); await pausa(D * 1000); cine.pon(''); M.bucle(desde, D); cartelito(); ocupado = G.sinPausa = false; } } });
    M.bucle(null); espera(j, 'Al estudio de sonido…'); const a = g?.url && (/^\/api\/audio\/[\w-]+$/.test(g.url) || (G.solo && g.url.startsWith('blob:' + location.origin))) ? await M.cargarAudio(g.url) : null; if (!a) { cine.sub('No llegó ninguna grabación.'); await pausa(2000); await cine.cierra(); return { ok: false }; }
    cine.sub(`Con las voces de ${j.nombre}`); son('claqueta'); await M.poner(x.p.yt, { desde, mudo: true }); cine.pon(`<div class="placa"><small>Voces adicionales y dignidad perdida</small>${n(j)}</div>`); await M.sonarAudio(a); await pausa(D * 1000 + 400); M.pararAudio();
    cine.sub('Y así era de verdad'); cine.pon('<div class="placa">Versión original</div>'); await M.poner(x.p.yt, { desde, mudo: false }); if (!enCastellano(x.p)) M.subtitulos(true); await pausa(D * 1000); M.parar(); cine.video(false); cine.pon('<div class="g">¿Se pareció?</div>', '#ffc4e4'); const ok = await votacion(j, '¿El doblaje quedó igual o parecido?', 'Clavado', 'Otra película'); await cine.cierra(); return { ok };
  },
  async foley(j) {
    const F = filtra(FOLEY), f = saca('foley', F), ops = mezcla([f, ...mezcla(F.filter(q => q !== f)).slice(0, 3)]), c = ops.indexOf(f), V = rivales(j), seg = 50; await cine.abre('foley', `${j.nombre} hace los ruidos. Los demás, a adivinar.`); cine.pon('<div class="g">Cierren los ojos y escuchen</div><p>Vale todo lo que haya en la mesa: vasos, llaves, papel, la boca. No vale hablar.</p>', '#ffb1a6'); cine.butacas(V); cine.cuenta(seg); let bien = 0, resp = 0;
    const m = pedir(j, { v: 'secreto', titulo: f[1], sub: f[0], nota: 'Hacé el sonido con lo que tengas a mano. Sin palabras.' }, { seg }); await Promise.all(V.map(r => pedir(r, { v: 'opciones', titulo: '¿Qué escena está haciendo?', ops: ops.map(o => `${o[0]}: ${o[1]}`), ok: c }, { seg, bot: () => ({ v: Math.random() < .6 ? c : 0, ms: 9000 + Math.random() * 9000 }) }).then(v => { if (v === null) return; resp++; if (v === c) bien++; cine.marca(r, v === c ? 'ok' : 'mal', v === c ? '✓' : '✗'); espera(r, v === c ? '¡Era esa!' : 'No era esa'); }))); cancelar(j); await m; cine.cuenta(0);
    const ok = bien > 0 && bien * 2 >= resp; cine.sub(ok ? 'Se entendió todo. Contratado.' : 'Eso era una licuadora.'); cine.pon(`<div class="g">${esc(f[0])}</div><p>${esc(f[1])}</p>`, ok ? '#9be3b8' : '#ffb1a6'); son(ok ? 'ding' : 'castigo'); await pausa(3400); await cine.cierra(); return { ok };
  },
  async mimica(j) {
    const p = saca('mimica', filtra(PELIS)), V = rivales(j), seg = 60; let gana = null; await cine.abre('mimica', `${j.nombre} actúa. Escriban el título en el celular.`); cine.pon('<div class="g">Se actúa sin hablar</div><p>El primero que la escriba bien también avanza 1.</p>', '#ffb1a6'); cine.butacas(V); cine.cuenta(seg);
    const m = pedir(j, { v: 'secreto', titulo: p.t, sub: String(p.y), nota: 'Actuala con el cuerpo. Sin hablar, sin sonidos y sin señalar cosas.' }, { seg });
    await Promise.race([m, ...V.map(r => pedir(r, { v: 'escribir', titulo: '¿Qué está actuando?', nota: 'Probá todas las veces que quieras.' }, { seg, valida: v => acierta(v, p) ? true : { sigue: true }, bot: () => ({ v: Math.random() < .5, ms: 12000 + Math.random() * 20000 }) }).then(v => new Promise(ok => { if (v === true) { gana ||= r; cine.marca(r, 'ok', '✓'); ok(); } else if (r.bot === undefined || V.every(q => q.bot)) setTimeout(ok, r.bot ? 25000 : 0); })))]); V.forEach(cancelar); cancelar(j); cine.cuenta(0); const ok = !!gana; await revela(p, { ok }, ok ? gana : j); await cine.cierra(); return { ok, robo: null, ...(ok && { socio: gana }) };
  },
  async cinco(j) {
    const { k: a, l, q, p: pide } = saca('cinco', cinco()), V = rivales(j).filter(r => !r.bot), juez = V.length ? azar(V) : j, seg = 30; await cine.abre('cinco', `${pide}. Los cuenta ${juez === j ? 'tu conciencia' : juez.nombre}.`); todosEsperan(`${j.nombre} está haciendo memoria`, juez); cine.pon(`<div class="g">${esc(a)}</div><p>${esc(pide)}. Empieza en 3…</p>`, '#9be3b8'); await pausa(2600); let k = 0;
    const pin = () => { cine.pon(`<div class="g">${esc(a)}</div><div class="cinco">${[0, 1, 2, 3, 4].map(i => `<canvas width="160" height="160" class="${i < k ? 'on' : ''}"></canvas>`).join('')}</div>`, '#9be3b8'); document.querySelectorAll('.cinco canvas').forEach(c => c.getContext('2d').drawImage(iconoCanvas('pop', 160), 0, 0)); }; pin(); cine.cuenta(seg); son('claqueta'); if (juez !== j) espera(j, `¡Decilo en voz alta! ${pide}.`);
    const v = await pedir(juez, { v: 'juez', titulo: q, de: juez === j ? 'vos' : j.nombre, lista: l }, { seg, evento: e => { k = Math.max(0, Math.min(5, e | 0)); pin(); son('pop'); if (k >= 5) cancelar(juez); } }); cine.cuenta(0); espera(juez); const ok = k >= 5; cine.sub(ok ? '¡Cinco de cinco!' : `Quedó en ${k}. Algunas eran: ${mezcla(l).slice(0, 3).join(', ')}.`); son(ok ? 'gana' : 'pierde'); await pausa(3600); await cine.cierra(); return { ok };
  },
  // Uno cuenta sin decir las prohibidas, el de turno adivina en voz alta. Con más de 2 jugadores, el resto ve la tarjeta y controla.
  async contala(j) {
    const i = G.jug.indexOf(j), narra = [...G.jug.slice(i + 1), ...G.jug.slice(0, i)].find(x => x.vivo && !x.bot); if (!narra) return otro('tia', j);
    const p = saca('contala', contables()), malas = PROHIBIDAS[p.t], seg = 60, testigos = rivales(j).filter(r => r !== narra);
    await cine.abre('contala', `${narra.nombre} cuenta. ${j.nombre} adivina en voz alta.`); todosEsperan('Preparados…'); cine.butacas([j, narra]); cine.pon(`<div class="g">${n(j)}, no mires los otros celulares</div><p>${n(narra)} está leyendo la tarjeta. Empieza en 5 segundos.</p>`, '#9be3b8');
    const tarjeta = { titulo: p.t, y: p.y, malas }; pedir(narra, { v: 'narrar', ...tarjeta, espera: true, de: j.nombre }, { seg: 5 }); testigos.forEach(t => espera(t, 'Ahora ves la tarjeta')); await pausa(5000); cancelar(narra);
    cine.pon(`<div class="g">${n(narra)} le cuenta una peli a ${n(j)}</div><div id="granCuenta">${seg}</div><p>Sin decir el título ni las 5 palabras prohibidas</p>`, '#9be3b8'); cine.cuenta(seg); son('claqueta');
    const T = testigos.map(t => pedir(t, { v: 'narrar', ...tarjeta, testigo: true, de: j.nombre, cuenta: narra.nombre }, { seg })), A = pedir(j, { v: 'escucha', de: narra.nombre }, { seg }), v = await pedir(narra, { v: 'narrar', ...tarjeta, de: j.nombre }, { seg });
    [j, ...testigos].forEach(cancelar); await Promise.all([A, ...T]); cine.cuenta(0); const ok = v === 'bien'; for (const x of [j, narra]) cine.marca(x, ok ? 'ok' : 'mal', ok ? '✓' : '✗'); todosEsperan(ok ? '¡La sacaron!' : v === 'mal' ? '¡Palabra prohibida!' : 'Se acabó el tiempo');
    cine.sub(ok ? `¡${j.nombre} la adivinó!` : v === 'mal' ? `¡${narra.nombre} dijo una palabra prohibida!` : 'Se acabó el minuto'); son(ok ? 'gana' : 'pierde');
    cine.pon(`<p>${ok ? 'Era' : 'La peli era'}</p><div class="g">${esc(p.t)}</div><div class="malas">${malas.map(m => `<span>${esc(m)}</span>`).join('')}</div>`, ok ? '#9be3b8' : '#ffb1a6'); await pausa(4200); await cine.cierra(); return { ok, narra };
  },
  async duelo(j) {
    const V = rivales(j); if (!V.length) return { ok: true }; todosEsperan(`${j.nombre} busca a quién pegarle`, j); const id = V.length === 1 ? V[0].id : await pedir(j, { v: 'elegir', titulo: '¿Contra quién?', ops: V.map(r => ({ id: r.id, nombre: r.nombre, ficha: r.ficha, look: r.look })) }, { seg: 20 }), r = V.find(x => x.id === id) || azar(V);
    await cine.abre('duelo', 'Cuando la claqueta se cierre, tocá. Si te adelantás, perdés.'); todosEsperan(`${j.nombre} contra ${r.nombre}`); cine.butacas([j, r]); cine.pon(`<div class="g">${n(j)} contra ${n(r)}</div><p>Dedo listo…</p>`, '#ffd36e'); const D = 2400 + Math.random() * 4200, T = {};
    const pide = x => pedir(x, { v: 'duelo' }, { seg: 14, bot: () => ({ v: 270 + Math.random() * 420, ms: 300 }) }).then(v => { T[x.id] = v === null ? 9999 : +v; }); const P = [pide(j), pide(r)]; await pausa(1200); const t = setTimeout(() => { if (!(T[j.id] < 0 || T[r.id] < 0)) { G.sinPausa = true; for (const x of [j, r]) aviso(x, { t: 'ya' }); cine.pon('<div class="golpe relieve">¡TOCÁ!</div>', '#f0432e'); son('claqueta'); } }, D);
    await Promise.race([Promise.all(P), new Promise(ok => { const i = setInterval(() => { if (T[j.id] < 0 || T[r.id] < 0) { clearInterval(i); clearTimeout(t); ok(); } }, 60); setTimeout(() => clearInterval(i), 16000); })]); cancelar(j); cancelar(r); await Promise.all(P); clearTimeout(t); G.sinPausa = false; const a = T[j.id], b = T[r.id], ok = a < 0 ? false : b < 0 ? true : a <= b, tx = v => v < 0 ? 'se adelantó' : v > 9000 ? 'se durmió' : `${Math.round(v)} ms`; const g = ok ? j : r; cine.pon(`<div class="g">${n(g)} se queda con la butaca</div><p>${n(j)}: ${tx(a)}. ${n(r)}: ${tx(b)}.</p>`, '#9be3b8'); cine.marca(g, 'ok', '✓'); son('gana'); await pausa(3200); await cine.cierra(); todosEsperan(''); return { ok, robo: ok ? null : r };
  },
};
