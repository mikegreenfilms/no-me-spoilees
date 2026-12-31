// Piezas compartidas entre la pantalla y los celulares: carga, materiales con trama, fichas animadas y dados.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { MOLDE, CLASES, pinta, accesorio, gemela, colorDe, sueltos } from './munecos.js';
export { THREE };
export const FICHAS = [
  { n: 'Popi', col: '#f0432e' }, { n: 'Doña Claqueta', col: '#ffb81c' }, { n: 'Rolo', col: '#ff8fcb' }, { n: 'Zapping', col: '#8a5cff' },
  { n: 'Don VHS', col: '#2a3fe5' }, { n: 'Tresdé', col: '#12a66a' }, { n: 'Sorbete', col: '#22c3e6' }, { n: 'Butaquita', col: '#ff7a1a' }];
const RUTA = new URL('../assets/', import.meta.url).href;
const B64 = false; // la demo en línea guarda los modelos como texto: hay hostings que no sirven .glb ni .hdr
const binario = async f => { const t = (await (await fetch(RUTA + f + '.json')).json()).b, s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; };
export const glb = async f => B64 ? new GLTFLoader().parseAsync(await binario(f), '') : new GLTFLoader().loadAsync(ruta(f));
const VERSION = 9; // subir este número al cambiar algo de assets/, así los navegadores bajan lo nuevo
export const ruta = f => `${RUTA}${f}?v=${VERSION}`;
export const lerp = (a, b, t) => a + (b - a) * t;
export const amort = (a, b, v, dt) => lerp(a, b, 1 - Math.exp(-v * dt));
export const E = { io: t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2, out: t => 1 - (1 - t) ** 3, back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2, rebote: t => { const n = 7.5625, d = 2.75; return t < 1 / d ? n * t * t : t < 2 / d ? n * (t -= 1.5 / d) * t + .75 : t < 2.5 / d ? n * (t -= 2.25 / d) * t + .9375 : n * (t -= 2.625 / d) * t + .984375; }, lin: t => t };

// ---- animaciones por promesa ----
export class Reloj {
  constructor() { this.l = new Set(); this.t = 0; }
  anim(dur, fn, ease = E.io) { return new Promise(ok => { const a = { t: 0, dur, fn, ease, ok }; fn(ease(0), 0); this.l.add(a); }); }
  espera(s) { return this.anim(s, () => {}, E.lin); }
  paso(dt) { this.t += dt; for (const a of [...this.l]) { a.t += dt; const k = Math.min(1, a.t / a.dur); a.fn(a.ease(k), k); if (k >= 1) { this.l.delete(a); a.ok(); } } }
}

// ---- trama de puntos en las sombras: el sello gráfico del juego, llevado al 3D ----
// figura: además usa la oclusión guardada en el modelo (atributo _occ, 0 si no está), no ensucia lo negro con puntos y le da un filo de luz al borde
export function conTrama(m, fuerza = .5, escala = 5, base = 0, figura = false) {
  const tam = typeof escala === 'number' ? { value: escala } : escala; m.onBeforeCompile = s => { s.uniforms.uTrama = tam; // el tamaño del punto acompaña a la resolución
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uTrama;');
    if (figura) {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float _occ; varying float vOcc;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOcc = _occ;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vOcc;').replace('#include <opaque_fragment>', `
      { float o = smoothstep(.0, .85, vOcc); outgoingLight *= mix(vec3(1.), vec3(.42,.27,.52), o * .85); float f = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.); outgoingLight += (vec3(.10,.11,.24) + diffuseColor.rgb * .12) * f * (1. - o); }
      #include <opaque_fragment>`);
    }
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
      outgoingLight += diffuseColor.rgb * ${base.toFixed(2)};
      { float lumA = max(.06, dot(diffuseColor.rgb, vec3(.3,.59,.11))); float L = dot(outgoingLight, vec3(.3,.59,.11)) / lumA;
        vec2 q = mat2(.866,-.5,.5,.866) * gl_FragCoord.xy / uTrama; float d = length(fract(q) - .5); float r = smoothstep(.72, .22, L) * .62;
        outgoingLight = mix(outgoingLight, diffuseColor.rgb * vec3(.30,.22,.50), (1. - smoothstep(r - .08, r + .02, d)) * step(.02, r) * ${figura ? 'smoothstep(.03, .16, dot(diffuseColor.rgb, vec3(.3,.59,.11))) * ' : ''}${fuerza.toFixed(2)}); }
      #include <opaque_fragment>`);
  }; return m;
}
// El contorno es la misma malla, inflada y vista por dentro. h la hunde hacia atrás: así la línea sale solo en la silueta y no entre piezas que se tocan
export const contorno = (g = .022, c = '#14123a', h = 0) => new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { g: { value: g }, c: { value: new THREE.Color(c) }, h: { value: h } },
  vertexShader: 'uniform float g, h; attribute vec3 suave; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); vec3 n = normalize(normalMatrix * suave); p.xyz += n * g * (1. + max(0., -p.z) * .035); gl_Position = projectionMatrix * p; vec4 q = projectionMatrix * vec4(p.xy, p.z - h, 1.); gl_Position.z = q.z / q.w * gl_Position.w; }',
  fragmentShader: 'uniform vec3 c; void main(){ gl_FragColor = vec4(c,1.); \n#include <colorspace_fragment>\n }' });

// Normales promediadas por posición: en los cantos vivos la línea no se abre ni hace puntas
function alisa(g) {
  if (g.attributes.suave) return g; const P = g.attributes.position, N = g.attributes.normal, n = P.count, m = new Map(), id = new Uint32Array(n), S = [], F = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const k = `${Math.round(P.getX(i) * 2000)},${Math.round(P.getY(i) * 2000)},${Math.round(P.getZ(i) * 2000)}`; let q = m.get(k); if (q === undefined) { q = S.length / 3; m.set(k, q); S.push(0, 0, 0); } id[i] = q; S[q * 3] += N.getX(i); S[q * 3 + 1] += N.getY(i); S[q * 3 + 2] += N.getZ(i); }
  for (let i = 0; i < n; i++) { const q = id[i] * 3, l = Math.hypot(S[q], S[q + 1], S[q + 2]); if (l > .01) { F[i * 3] = S[q] / l; F[i * 3 + 1] = S[q + 1] / l; F[i * 3 + 2] = S[q + 2] / l; } else { F[i * 3] = N.getX(i); F[i * 3 + 1] = N.getY(i); F[i * 3 + 2] = N.getZ(i); } }
  g.setAttribute('suave', new THREE.BufferAttribute(F, 3)); return g;
}
const linea = (g, mat) => new THREE.Mesh(alisa(g), mat);

export async function ambiente(ren) {
  const url = B64 ? URL.createObjectURL(new Blob([await binario('ambiente.hdr')])) : ruta('ambiente.hdr'), t = await new HDRLoader().loadAsync(url); t.mapping = THREE.EquirectangularReflectionMapping;
  const p = new THREE.PMREMGenerator(ren), e = p.fromEquirectangular(t).texture; t.dispose(); p.dispose(); return e;
}

// ---- personajes ----
export class Elenco {
  constructor(gltf, { trama = 5, env = 1.15, base = 0 } = {}) { this.g = gltf.scene; this.trama = { value: trama }; this.mat = conTrama(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .48, metalness: 0, envMapIntensity: env }), .34, this.trama, base, true); this.bor = contorno(.022, '#14123a', .13); this.borF = contorno(.022, '#14123a', .07); }
  crear(q) { return new Ficha(this, q); } // número de ficha, o un personaje a medida
}
export class Ficha {
  constructor(el, q) {
    const look = this.look = typeof q === 'number' ? null : q, i = this.i = look ? look.f : q; this.col = colorDe(look, FICHAS[i].col); this.raiz = new THREE.Group(); this.cuerpo = el.g.getObjectByName('p' + i).clone(true); this.cuerpo.position.set(0, 0, 0); this.raiz.add(this.cuerpo);
    this.p = {}; const ms = []; this.cuerpo.traverse(o => { if (o.isMesh) ms.push(o); });
    for (const o of ms) { o.material = el.mat; o.castShadow = true; if (/_(ojo|boca)/.test(o.name)) continue; /* ojos y boca ya traen su línea modelada */ o.add(linea(o.geometry, /_(brazo|pierna)/.test(o.name) ? el.borF : el.bor)); }
    for (const k of ['cuerpo', 'ojoI', 'ojoD', 'boca', 'brazoI', 'brazoD', 'piernaI', 'piernaD', 'extra']) { const o = this.cuerpo.getObjectByName(`p${i}_${k}`); if (o) { this.p[k] = o; o.userData.y = o.position.y; } }
    if (look) this.viste(el, look);
    this.fase = Math.random() * 9; this.estado = 'quieto'; this.parp = 1 + Math.random() * 3; this.aplasta = 1; this.vy = 0;
  }
  viste(el, look) { // colores y accesorios
    for (const [k, o] of Object.entries(this.p)) { if (k.startsWith('ojo') || k.startsWith('brazo') || k === 'boca') continue; const g = pinta(o.geometry, look, k.startsWith('pierna') ? 'pierna' : k); if (g !== o.geometry) { o.geometry = g; o.children.forEach(c => { if (c.isMesh && (c.material === el.bor || c.material === el.borF)) c.geometry = g; }); } }
    for (const k of CLASES) { if (!look[k]) continue; const g = accesorio(k, look[k][0], look[k][1], look.f, this.p), m = new THREE.Mesh(g, el.mat); m.castShadow = true; m.add(linea(g, el.bor2 ||= contorno(.016, '#14123a', .06))); const en = k === 'gorro' && MOLDE[look.f].tapa && this.p.extra || this.cuerpo; if (en !== this.cuerpo) m.position.copy(en.position).negate(); en.add(m); }
  }
  paso(t, dt) {
    const p = this.p, f = t * 3 + this.fase, e = this.estado; let bI = 0, bD = 0, pI = 0, pD = 0, salto = 0, giro = 0, boca = 1;
    if (e === 'quieto') { bI = Math.sin(f) * .12; bD = -Math.sin(f) * .12; salto = Math.abs(Math.sin(f * .5)) * .035; giro = Math.sin(f * .5) * .05; }
    if (e === 'turno') { bD = Math.sin(f * 3.4) * .5; bI = Math.sin(f) * .3; salto = Math.abs(Math.sin(f * 1.4)) * .16; giro = Math.sin(f * 1.4) * .12; }
    if (e === 'aire') { bI = 1.2; bD = -1.2; pI = .7; pD = -.7; boca = 1.35; }
    if (e === 'fiesta') { bI = .9 + Math.sin(f * 5) * .6; bD = -.9 + Math.sin(f * 5) * .6; salto = Math.abs(Math.sin(f * 2.2)) * .5; pI = Math.sin(f * 4) * .5; pD = -pI; giro = Math.sin(f * 2.2) * .25; boca = 1.3; }
    if (e === 'triste') { bI = -.35; bD = .35; giro = Math.sin(f * .6) * .1; boca = -.7; salto = -.02; }
    const k = 1 - Math.exp(-14 * dt), pon = (o, eje, v) => o && (o.rotation[eje] += (v - o.rotation[eje]) * k);
    pon(p.brazoI, 'z', -bI); pon(p.brazoD, 'z', -bD); pon(p.piernaI, 'x', pI); pon(p.piernaD, 'x', pD); pon(this.cuerpo, 'z', giro);
    if (p.boca) p.boca.scale.y += (boca - p.boca.scale.y) * k;
    if (p.extra) p.extra.rotation.z = Math.max(0, Math.sin(f * (e === 'quieto' ? .7 : 3))) * .45;
    this.parp -= dt; const oj = this.parp < .12 ? .12 : 1; if (this.parp < 0) this.parp = 1.5 + Math.random() * 3.5;
    for (const o of [p.ojoI, p.ojoD]) if (o) o.scale.y = oj * (e === 'aire' ? 1.12 : 1);
    this.vy += ((1 - this.aplasta) * 260 - this.vy * 13) * dt; this.aplasta += this.vy * dt; const a = Math.max(.4, Math.min(1.6, this.aplasta)); // resorte
    this.cuerpo.scale.set(1 / Math.sqrt(a), a, 1 / Math.sqrt(a)); this.cuerpo.position.y = salto;
  }
}
// retratos 2D para las interfaces: de cualquier ficha, personaje a medida o accesorio suelto. Se sacan una vez y se recuerdan.
export class Fotos {
  constructor(ren, elenco, env, px = 220) {
    Object.assign(this, { ren, elenco, px, hechas: new Map() }); const e = this.esc = new THREE.Scene(); e.environment = env; const l = new THREE.DirectionalLight('#fff', 2); l.position.set(-2, 3, 4); e.add(l);
    this.cam = new THREE.PerspectiveCamera(26, 1, .1, 30); this.rt = new THREE.WebGLRenderTarget(px, px, { samples: 4, colorSpace: THREE.SRGBColorSpace }); this.buf = new Uint8Array(px * px * 4);
  }
  de(q) { // número de ficha o look
    const k = typeof q === 'number' ? q : JSON.stringify([q.f, q.c, q.d, q.z, ...CLASES.map(c => q[c] || 0)]); if (this.hechas.has(k)) return this.hechas.get(k); if (this.hechas.size > 120) this.hechas.clear();
    const f = this.elenco.crear(q); f.cuerpo.rotation.y = -.12; f.estado = 'fiesta'; for (let k = 0; k < 30; k++) f.paso(.4, .03); f.cuerpo.position.y = 0; f.cuerpo.scale.setScalar(1); for (const o of [f.p.ojoI, f.p.ojoD]) if (o) o.scale.y = 1;
    const alto = f.look?.gorro ? .27 : 0; this.cam.position.set(0, 1.5 + alto, 4.7 + alto * 2.2); this.cam.lookAt(0, .86 + alto * .8, 0); const u = this.saca(f.raiz); this.hechas.set(k, u); return u;
  }
  accesorio(k, id, color) {
    const n = k + id + color; if (this.hechas.has(n)) return this.hechas.get(n); const g = accesorio(k, id, color, 0, sueltos), m = new THREE.Mesh(g, this.elenco.mat), G = new THREE.Group(); m.add(linea(g, contorno(.016, '#14123a', .03))); g.computeBoundingSphere(); const { center: c, radius: r } = g.boundingSphere; m.position.set(-c.x, -c.y, -c.z); G.add(m); G.rotation.set(.18, k === 'extra' && ['capa', 'alas', 'cohete'].includes(id) ? Math.PI + .35 : -.35, 0); G.scale.setScalar(1 / r); this.cam.position.set(0, 0, 5); this.cam.lookAt(0, 0, 0); const u = this.saca(G); g.dispose(); this.hechas.set(n, u); return u;
  }
  saca(o) {
    const { ren, px, buf } = this, viejo = ren.getRenderTarget(), ca = ren.getClearAlpha(); this.esc.add(o); ren.setClearAlpha(0); ren.setRenderTarget(this.rt); ren.clear(); ren.render(this.esc, this.cam); ren.readRenderTargetPixels(this.rt, 0, 0, px, px, buf); this.esc.remove(o); ren.setRenderTarget(viejo); ren.setClearAlpha(ca);
    if (this.rt.samples && !buf.some(x => x)) { this.rt.dispose(); this.rt = new THREE.WebGLRenderTarget(px, px, { colorSpace: THREE.SRGBColorSpace }); return this.saca(o); } // hay placas viejas que no suavizan bordes fuera de pantalla: va sin suavizar
    const c = document.createElement('canvas'); c.width = c.height = px; const x = c.getContext('2d'), im = x.createImageData(px, px);
    for (let y = 0; y < px; y++) im.data.set(buf.subarray((px - 1 - y) * px * 4, (px - y) * px * 4), y * px * 4); for (let k = 0; k < im.data.length; k += 4) { const a = im.data[k + 3] / 255; if (a > 0 && a < 1) for (let j = 0; j < 3; j++) im.data[k + j] = Math.min(255, im.data[k + j] / a); }
    x.putImageData(im, 0, 0); return c.toDataURL();
  }
  todas() { return FICHAS.map((_, i) => this.de(i)); }
}
let _mancha; export function mancha() { // sombra pintada, para los equipos que no pueden con la de verdad
  if (!_mancha) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 8, 64, 64, 62); g.addColorStop(0, 'rgba(13,10,51,.62)'); g.addColorStop(.55, 'rgba(13,10,51,.4)'); g.addColorStop(1, 'rgba(13,10,51,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); _mancha = [new THREE.PlaneGeometry(1.5, 1.2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })]; }
  const m = new THREE.Mesh(..._mancha); m.position.set(.06, .025, .02); m.renderOrder = -1; return m;
}
export function luzDeTarima(px = 1024) { // la luz de los celulares y del taller: sombra corta y de borde suave, ajustada a la ficha
  const l = new THREE.DirectionalLight('#fff', 2.6); l.position.set(-2.4, 6.5, 4.2); l.castShadow = px > 0; l.shadow.mapSize.set(px || 512, px || 512); Object.assign(l.shadow.camera, { left: -1.7, right: 1.7, top: 2.4, bottom: -1.5, near: 3, far: 13 }); l.shadow.bias = -.0008; l.shadow.normalBias = .02; l.shadow.radius = 5; return l;
}
export const verDe = j => j.look || j.ficha, tinteDe = j => colorDe(j.look, FICHAS[j.ficha].col); // cómo se ve un jugador, sea de fábrica o a medida
export function tarima() { // plataforma ilustrada donde posa la ficha
  const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d'); x.scale(2, 2); x.translate(256, 256); for (let i = 0; i < 24; i++) { x.fillStyle = i & 1 ? '#fff6e3' : '#ffb81c'; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 256, i * Math.PI / 12, (i + 1) * Math.PI / 12); x.fill(); } x.lineWidth = 26; x.strokeStyle = '#14123a'; x.beginPath(); x.arc(0, 0, 243, 0, 7); x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const la = new THREE.MeshStandardMaterial({ color: '#14123a', roughness: .5 }), tp = new THREE.MeshStandardMaterial({ map: t, roughness: .8, envMapIntensity: .7 }), m = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.6, .35, 48), [la, tp, la]); m.position.y = -.18; m.receiveShadow = true; return m;
}

// ---- dado: cubo redondeado con puntos dibujados ----
const CARAS = [3, 4, 1, 6, 2, 5]; // valor en +x -x +y -y +z -z
export const NORMAL = {}; [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach((v, i) => NORMAL[CARAS[i]] = new THREE.Vector3(...v));
export function crearDado(tam = 1.5, fondo = '#fff6e3', tinta = '#14123a', uno = '#f0432e', brillo = 1.2) {
  const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]] };
  const mats = CARAS.map(v => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = fondo; x.fillRect(0, 0, 256, 256);
    x.fillStyle = 'rgba(255,143,203,.55)'; for (let j = 0; j < 22; j++) for (let i = 0; i < 22; i++) { const r = Math.max(0, (i + j - 24) * .3); if (r > .4) { x.beginPath(); x.arc(i * 12, j * 12, Math.min(r, 5), 0, 7); x.fill(); } }
    for (const [a, b] of P[v]) { x.beginPath(); x.arc(128 + a * 60, 128 + b * 60, v === 1 ? 46 : 25, 0, 7); x.fillStyle = v === 1 ? uno : tinta; x.fill(); if (v === 1) { x.lineWidth = 10; x.strokeStyle = tinta; x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.arc(114, 112, 10, 0, 7); x.fill(); } }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return new THREE.MeshStandardMaterial({ map: t, roughness: .35, envMapIntensity: brillo, emissive: '#fff', emissiveMap: t, emissiveIntensity: brillo > 2 ? .34 : 0 });
  });
  const g = new RoundedBoxGeometry(tam, tam, tam, 4, tam * .16), m = new THREE.Mesh(g, mats); m.castShadow = true; m.add(linea(g, contorno(.035)));
  const cont = new THREE.Group(); cont.add(m); cont.userData = { malla: m, cara(v) { m.quaternion.setFromUnitVectors(NORMAL[v], new THREE.Vector3(0, 1, 0)); } }; return cont;
}
