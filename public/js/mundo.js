// El mundo 3D de la pantalla grande: tablero horneado en Blender, fichas, dados con física, cámara y partículas.
import * as C from '../vendor/cannon-es.js';
import { THREE, Elenco, Reloj, E, glb, ruta, ambiente, amort, lerp, crearDado, Fotos, NORMAL, mancha } from './base3d.js'; import { bucle } from './rendimiento.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { iconoCanvas, kit, C as COL } from './iconos.js';
import { TABLERO, TIPOS } from './casillas.js';
import { son } from './sonido.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export class Mundo extends Reloj {
  constructor(cv, ritmo) { super(); this.cv = cv; this.ritmo = ritmo; this.fichas = new Map(); this.part = []; this.ondas = []; this.tiembla = 0; this.brilloCel = []; this.vista = 'lobby'; this.desfile = false; }
  async cargar(avance = () => {}) {
    const Q = this.ritmo.q, chica = Q.liviano || this.ritmo.eq.tex < 4096, r = this.r = new THREE.WebGLRenderer({ canvas: this.cv, antialias: !!Q.directo && Q.aa > 0, powerPreference: 'high-performance' });
    r.setPixelRatio(this.ritmo.razon(innerWidth, innerHeight)); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping; r.setClearColor('#5b1030');
    const e = this.e = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(36, 1, .5, 160); this.obj = V(0, 1, 0); this.cam.position.set(0, 30, 60);
    let n = 0; const T = 9, paso = p => p.then(x => (avance(++n / T), x)), tl = new THREE.TextureLoader(), tex = (f, srgb = true) => paso(tl.loadAsync(ruta(f)).then(t => { t.colorSpace = THREE.SRGBColorSpace; t.flipY = f === 'piso.webp'; t.anisotropy = Math.min(Q.aniso, r.capabilities.getMaxAnisotropy()); return t; }));
    const [T0, H, tab, esc, fic, tro, lam, luz, pis] = await Promise.all([paso(fetch(ruta('tablero.json')).then(x => x.json())), paso(fetch(ruta('horneado.json')).then(x => x.json())), paso(glb('tablero.glb')), paso(glb('escena.glb')), paso(glb(Q.liviano ? 'fichas-l.glb' : 'fichas.glb')), paso(glb('trofeo.glb')), tex(chica ? 'tablero-m.webp' : 'tablero.webp'), tex('luz.webp'), tex('piso.webp')]);
    this.T = T0; this.env = e.environment = await ambiente(r);
    // tablero: ilustración × luz global horneada
    const mb = new THREE.MeshLambertMaterial({ map: lam, lightMap: luz, lightMapIntensity: Math.PI * H.luzMax * 1.0 }); luz.channel = 1; // la luz tiene sus propias coordenadas: los costados son de color liso
    mb.envMapIntensity = 0; this.cel = [];
    tab.scene.traverse(o => { if (!o.isMesh) return; o.material = mb; o.receiveShadow = true; const m = /^c(\d+)$/.exec(o.name); if (m) { this.cel[+m[1]] = { o, y: o.position.y, v: 0, d: 0 }; o.castShadow = false; } });
    e.add(tab.scene);
    // escenario con la luz guardada en los vértices
    const mv = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }); esc.scene.traverse(o => { if (o.isMesh) o.material = mv; }); e.add(esc.scene);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshBasicMaterial({ map: pis })); p.rotation.x = -Math.PI / 2; p.position.y = -.72; e.add(p);
    // focos de la marquesina
    const fg = new THREE.SphereGeometry(.19, 12, 8); this.focos = new THREE.InstancedMesh(fg, new THREE.MeshBasicMaterial({ color: '#fff' }), H.focos.length); const M = new THREE.Matrix4(); H.focos.forEach((f, i) => { this.focos.setMatrixAt(i, M.makeTranslation(...f)); this.focos.setColorAt(i, new THREE.Color(1, 1, 1)); }); e.add(this.focos);
    // luz viva (acompaña a la horneada) y sombras de fichas y dados
    const s = this.sol = new THREE.DirectionalLight('#ffe9cf', .85); s.position.set(-13, 26, 15); s.castShadow = Q.sombra > 0; s.shadow.mapSize.set(Q.sombra || 512, Q.sombra || 512); Object.assign(s.shadow.camera, { left: -24, right: 24, top: 26, bottom: -22, near: 5, far: 70 }); s.shadow.bias = -.0006; s.shadow.normalBias = .03; s.shadow.radius = 4; e.add(s);
    const rosa = new THREE.DirectionalLight('#ff7ac0', .7); rosa.position.set(16, 8, -9); e.add(rosa);
    const som = new THREE.Mesh(new THREE.CircleGeometry(3.95, 48), new THREE.ShadowMaterial({ color: '#0d0a33', opacity: .42 })); som.rotation.x = -Math.PI / 2; som.position.set(0, -.15, 19.2); som.receiveShadow = true; e.add(som);
    // haces de proyector
    this.haces = []; const hm = c => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color(c) }, a: { value: .16 } }, vertexShader: 'varying float h; varying vec3 n; varying vec3 v; void main(){ h = uv.y; vec4 p = modelViewMatrix*vec4(position,1.); n = normalMatrix*normal; v = -p.xyz; gl_Position = projectionMatrix*p; }', fragmentShader: 'uniform vec3 c; uniform float a; varying float h; varying vec3 n; varying vec3 v; void main(){ float f = pow(abs(dot(normalize(n), normalize(v))), 2.2); gl_FragColor = vec4(c, a*f*smoothstep(0.,.9,h)); }' });
    for (const [x, c] of [[-17, '#ffd45c'], [17, '#ff8fcb'], [0, '#fff0c0']]) { const g = new THREE.CylinderGeometry(.35, x ? 4.4 : 3.4, 30, 40, 1, true); g.translate(0, -15, 0); const m = new THREE.Mesh(g, hm(c)); m.position.set(x, 27, x ? -8 : 0); m.userData.x = x; e.add(m); this.haces.push(m); }
    // trofeo
    this.trofeo = new THREE.Group(); tro.scene.traverse(o => { if (o.isMesh) { o.material = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .55, roughness: .28, envMapIntensity: 1.8 }); o.castShadow = true; } }); tro.scene.position.set(0, 0, 0); tro.scene.children.forEach(c => c.position.set(0, 0, 0)); this.trofeo.add(tro.scene); this.trofeo.position.y = T0.hCentro; this.trofeo.scale.setScalar(.92); e.add(this.trofeo);
    this.elenco = new Elenco(fic, { trama: 5 * r.getPixelRatio() * .8, env: 2.2, base: .22 }); this.fotos = new Fotos(r, this.elenco, this.env); this.fotos.todas();
    this.dados = [0, 1].map(() => { const d = crearDado(1.45, undefined, undefined, undefined, 2.4); d.visible = false; e.add(d); return d; });
    // aro que marca de quién es el turno
    this.aro = new THREE.Mesh(new THREE.TorusGeometry(.62, .06, 12, 56), new THREE.MeshBasicMaterial({ color: '#fff' })); this.aro.rotation.x = Math.PI / 2; this.aro.visible = false; e.add(this.aro);
    this.prepararParticulas(); this.armar();
    const med = () => { const w = innerWidth, h = innerHeight; r.setPixelRatio(this.ritmo.razon(w, h)); r.setSize(w, h, false); if (this.comp) { this.comp.setPixelRatio(r.getPixelRatio()); this.comp.setSize(w, h); } this.elenco.trama.value = 4 * r.getPixelRatio(); this.cam.aspect = w / h; if (this.simula) this.cam.setViewOffset(w, h, w > 760 ? w * .125 : 0, w > 760 ? 0 : h * .26, w, h); this.cam.updateProjectionMatrix(); }; addEventListener('resize', med); med(); this.medir = med;
    this.ritmo.aplica = nivel => { if (nivel) this.armar(); med(); }; this.calienta(); let ult = 0;
    bucle(r, this.ritmo, dt => {
      this.ritmo.quieto = !!(this.tapado || this.congelado || document.hidden); const D = this.congelado ? 0 : dt * (this.prisa || 1), n = Math.max(1, Math.ceil(D / .034)); for (let i = 0; i < n; i++) this.cuadro(D / n); // en un equipo lento el juego no va en cámara lenta: da más pasos por cuadro
      if (this.tapado) return; if (this.congelado && performance.now() - ult < 400) return; ult = performance.now(); this.dibuja(); // lo que no se ve, no se dibuja
    });
  }
  armar() { // pone en marcha lo que corresponde al nivel actual
    const { r, ritmo: { q } } = this; if (this.comp) { this.comp.passes.forEach(p => p.dispose?.()); this.comp.dispose(); this.comp = null; }
    if (!q.directo) { this.comp = new EffectComposer(r, new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: q.aa })); this.comp.addPass(new RenderPass(this.e, this.cam)); if (q.brillo) this.comp.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), .5, .5, 1.5)); this.comp.addPass(new OutputPass()); }
    const s = this.sol; if (s.castShadow !== q.sombra > 0) s.castShadow = q.sombra > 0; if (q.sombra && s.shadow.mapSize.x !== q.sombra) { s.shadow.mapSize.set(q.sombra, q.sombra); s.shadow.map?.dispose(); s.shadow.map = null; }
    this.haces.forEach(h => h.visible = q.haces); for (const f of this.fichas.values()) f.mancha.visible = !q.sombra;
  }
  dibuja() { this.comp ? this.comp.render() : this.r.render(this.e, this.cam); }
  calienta() { // dibuja una vez todo lo que va a aparecer después, con la pantalla de carga puesta: así no hay tirones la primera vez
    const f = this.elenco.crear(0), S = Object.values(this.mp).flat().map((m, i) => { const s = new THREE.Sprite(m); s.position.set(i % 8 - 4, 3, (i >> 3) - 2); return s; }), o = [f.raiz, ...S], c = this.cam.position.clone(); f.raiz.position.set(0, .5, 9); this.e.add(...o); this.dados.forEach((d, i) => { d.visible = true; d.position.set(i * 2 - 1, 1, 18); }); this.aro.visible = true; this.onda(V(0, 1, 6), '#fff');
    this.cam.position.set(0, 30, 26); this.cam.lookAt(0, .2, 1.2); this.dibuja(); this.cam.position.copy(c); this.e.remove(...o); this.dados.forEach(d => d.visible = false); this.aro.visible = false; this.ritmo.pausa(3);
  }
  // ---------- cuadro a cuadro ----------
  cuadro(dt) {
    this.paso(dt); const t = this.t;
    for (const c of this.cel) if (c && (c.v || c.d)) { c.v += (-c.d * 190 - c.v * 11) * dt; c.d += c.v * dt; if (Math.abs(c.d) < .002 && Math.abs(c.v) < .02) c.d = c.v = 0; c.o.position.y = c.y + c.d; }
    for (const f of this.fichas.values()) { f.paso(t, dt); if (!f.volando) { const q = f.casa; f.raiz.position.x = amort(f.raiz.position.x, q.x, 9, dt); f.raiz.position.z = amort(f.raiz.position.z, q.z, 9, dt); f.raiz.position.y = q.y + (this.cel[f.celda]?.d || 0); f.raiz.scale.setScalar(amort(f.raiz.scale.x, q.e, 9, dt)); } f.raiz.rotation.y = amort(f.raiz.rotation.y, f.rumbo || 0, 8, dt); }
    for (const f of this.fichas.values()) if (f.tag) { const p = f.raiz.position, k = f.raiz.scale.x; f.tag.visible = this.desfile || this.activa === f; const h = this.desfile ? .95 : .98; f.tag.position.set(p.x, p.y + (f.alto + .08) * k + (this.desfile ? 0 : .1 + Math.sin(t * 5) * .07), p.z); f.tag.scale.set(f.tag.userData.a * h, h, 1); }
    const A = this.activa; this.aro.visible = !!A && !A.volando; if (A) { const p = A.raiz.position, k = A.raiz.scale.x; this.aro.position.set(p.x, p.y + .06, p.z); this.aro.scale.setScalar(k * (1 + Math.sin(t * 5) * .08)); this.aro.material.color.set(A.col).multiplyScalar(1.5); }
    const col = this._c ||= new THREE.Color(); for (let i = 0; i < this.focos.count; i++) { const on = (i + Math.floor(t * 5)) % 3 === 0 || this.fiesta && Math.random() < .5; this.focos.setColorAt(i, on ? col.setRGB(4.5, 3.3, 1.7) : col.setRGB(1.1, .6, .25)); } this.focos.instanceColor.needsUpdate = true;
    this.haces.forEach((h, i) => { h.rotation.z = Math.sin(t * .35 + i * 2) * .22 + (h.userData.x ? -Math.sign(h.userData.x) * -.35 : 0); h.rotation.x = Math.cos(t * .27 + i) * .16; h.material.uniforms.a.value = (this.fiesta ? .3 : .13) * (h.userData.x ? 1 : .4); });
    this.trofeo.rotation.y = t * .6; this.trofeo.position.y = this.trofeoY ?? this.T.hCentro + .12 + Math.sin(t * 1.6) * .1;
    this.moverParticulas(dt); this.moverCamara(dt);
  }
  moverCamara(dt) {
    const t = this.t, an = Math.min(1, this.cam.aspect / 1.6), lejos = 1 / Math.max(.55, an); let p, o, v = 2.6;
    if (this.vista === 'lobby') { p = V(Math.sin(t * .13) * 3.5, 8.6 + Math.sin(t * .2) * .6, 35.5 * lejos); o = V(0, 3.2, 0); v = 1.2; }
    else if (this.vista === 'general') { p = V(Math.sin(t * .1) * 2.5, 30 * lejos, 26 * lejos); o = V(0, .2, 1.2); }
    else if (this.vista === 'dados') { const D = this.dados[0], x = D.visible ? D.position.x * .4 : 0, l = Math.min(1.5, lejos); p = V(x, 12.5 * l, 18.3 + 9.2 * l); o = V(x, -.4, 18.3); v = 4; }
    else if (this.vista === 'centro') { const a = t * .22; p = V(Math.sin(a) * 5, 11.5, 14 * lejos); o = V(0, 1.7, 0); v = 1.8; }
    else if (this.vista === 'ficha' && this.sigue) { const q = this.sigue.raiz.position; const l = Math.min(1.45, lejos); p = V(q.x * .76, q.y + 5.9 * l, q.z + 8.6 * l); o = V(q.x, q.y + .9, q.z - .5); v = 3.4; }
    else return;
    const c = this.cam.position; c.x = amort(c.x, p.x, v, dt); c.y = amort(c.y, p.y, v, dt); c.z = amort(c.z, p.z, v, dt); this.obj.x = amort(this.obj.x, o.x, v * 1.2, dt); this.obj.y = amort(this.obj.y, o.y, v * 1.2, dt); this.obj.z = amort(this.obj.z, o.z, v * 1.2, dt);
    this.cam.lookAt(this.obj); if (this.tiembla > .001) { this.cam.position.x += (Math.random() - .5) * this.tiembla; this.cam.position.y += (Math.random() - .5) * this.tiembla; this.tiembla *= Math.exp(-7 * dt); }
  }
  mirar(v, f) { this.vista = v; if (f) this.sigue = f; }
  // ---------- fichas ----------
  centro(i) { const c = this.T.celdas[i]; return c ? V(c.cx, c.h, -c.cy) : V(0, this.T.hCentro, 0); }
  acomodar(i) { // reparte a los que comparten casilla
    if (this.desfile) { const g = [...this.fichas.values()], n = g.length, at = n > 8 ? n >> 1 : 0; g.forEach((f, k) => { const fila = k < at ? 1 : 0, m = at ? fila ? at : n - at : n, i = fila ? k : k - at, d = Math.min(4, 18 / Math.max(1, m - 1)); f.casa = { x: 2.6 + (i - (m - 1) / 2) * d, z: fila ? 8.4 : 12.4, y: fila ? 2.5 : .55, e: at ? 1.6 : n > 5 ? 1.9 : 2.6 }; }); return; } // en la sala de espera posan en fila, bien grandes
    const g = [...this.fichas.values()].filter(f => f.celda === i && !f.volando), n = g.length, c = this.T.celdas[i], a = c ? -c.a : 0, b = this.centro(i);
    g.forEach((f, k) => { let u = 0, w = 0, e = i ? 1.12 : .8; const col = i === 0 ? n > 8 ? 6 : 4 : n > 9 ? 4 : n > 4 ? 3 : 2; if (n > 1) { const fil = Math.ceil(n / col), enF = Math.min(col, n - Math.floor(k / col) * col); u = ((k % col) - (enF - 1) / 2) * (i ? 1.75 / col : 1.02); if (!i && n > 8) u *= .68; w = (Math.floor(k / col) - (fil - 1) / 2) * (i ? 1.9 / Math.max(2, fil) : fil > 2 ? .82 : 1.15); e = i ? n > 9 ? .4 : n > 4 ? .5 : .7 : n > 8 ? .52 : .7; }
      f.casa = { x: b.x + u * Math.cos(a) + w * Math.sin(a), z: b.z - u * Math.sin(a) + w * Math.cos(a), y: b.y, e }; });
  }
  async entra(id, quien, celda = 0, nombre = '') {
    this.saca(id); const f = this.elenco.crear(quien); f.alto = Math.min(2.6, new THREE.Box3().setFromObject(f.raiz).max.y); f.mancha = mancha(); f.mancha.visible = !this.ritmo.q.sombra; f.raiz.add(f.mancha); if (nombre) { f.tag = this.etiqueta(nombre, f.col); this.e.add(f.tag); } f.celda = celda; f.casa = { x: 0, y: 0, z: 0, e: .66 }; f.volando = false; this.fichas.set(id, f); this.acomodar(celda); const q = f.casa; f.volando = true; f.estado = 'aire'; f.raiz.scale.setScalar(q.e); this.e.add(f.raiz);
    await this.anim(.75, k => f.raiz.position.set(q.x, q.y + 14 * (1 - k), q.z), t => t * t); f.volando = false; f.estado = 'quieto'; f.vy = -9; if (!this.desfile) this.golpe(celda, 1.2); this.estallar(f.raiz.position, 'estrella', 14); son('cae'); this.acomodar(celda);
  }
  saca(id) { const f = this.fichas.get(id); if (!f) return; this.e.remove(f.raiz); if (f.tag) { this.e.remove(f.tag); f.tag.material.map.dispose(); f.tag.material.dispose(); } this.fichas.delete(id); if (this.activa === f) this.activa = null; this.acomodar(f.celda); }
  etiqueta(s, col) { // globito con el nombre y una punta que señala al personaje
    const c = document.createElement('canvas'), x = c.getContext('2d'), F = '54px "Bowlby One", Impact, sans-serif'; x.font = F; const w = Math.max(150, Math.ceil(x.measureText(s).width) + 72), med = w / 2; c.width = w; c.height = 132;
    const globo = () => { x.beginPath(); x.moveTo(46, 6); x.lineTo(w - 46, 6); x.arcTo(w - 6, 6, w - 6, 50, 40); x.arcTo(w - 6, 94, w - 46, 94, 40); x.lineTo(med + 22, 94); x.lineTo(med, 122); x.lineTo(med - 22, 94); x.lineTo(46, 94); x.arcTo(6, 94, 6, 50, 40); x.arcTo(6, 6, 46, 6, 40); x.closePath(); };
    globo(); x.fillStyle = COL.crema; x.fill(); x.save(); x.clip(); x.fillStyle = col; x.fillRect(0, 82, w, 60); x.restore(); globo(); x.lineWidth = 9; x.lineJoin = 'round'; x.strokeStyle = COL.tinta; x.stroke();
    x.font = F; x.fillStyle = COL.tinta; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; const q = x.measureText(s); x.fillText(s, med - (q.actualBoundingBoxRight - q.actualBoundingBoxLeft) / 2, 65);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); m.renderOrder = 5; m.center.set(.5, 0); m.userData.a = w / 132; return m;
  }
  async aLaFila() { // de la pose de espera a la casilla de salida, de un salto
    if (!this.desfile) return; this.desfile = false; this.acomodar(0); await Promise.all([...this.fichas.values()].map(async (f, k) => { f.volando = true; f.estado = 'aire'; const d = f.raiz.position.clone(), e = f.raiz.scale.x, q = f.casa; await this.espera(k * .12 + .01); son('fiu'); await this.anim(.9, t => { f.raiz.position.set(lerp(d.x, q.x, t), lerp(d.y, q.y, t) + Math.sin(t * Math.PI) * 5, lerp(d.z, q.z, t)); f.raiz.scale.setScalar(lerp(e, q.e, t)); }); f.volando = false; f.estado = 'quieto'; f.vy = -9; this.golpe(0, .7); son('cae'); }));
  }
  poner(id, celda) { const f = this.fichas.get(id); if (!f) return; const i0 = f.celda; f.celda = celda; f.volando = false; f.estado = 'quieto'; f.rumbo = 0; this.acomodar(i0); this.acomodar(celda); f.raiz.position.set(f.casa.x, f.casa.y, f.casa.z); f.raiz.scale.setScalar(f.casa.e); } // sin caminar (modo desarrollador)
  golpe(i, f = 1) { const c = this.cel[i]; if (c) c.v -= 5.5 * f; }
  async salto(f, a, dur = .36, alto = 1.5) {
    const d = f.raiz.position.clone(), i0 = f.celda; f.volando = true; f.celda = a; this.acomodar(i0); const b = this.centro(a), dir = Math.atan2(b.x - d.x, b.z - d.z); f.rumbo = Math.max(-1.1, Math.min(1.1, Math.atan2(Math.sin(dir), Math.cos(dir)) * .45)); f.estado = 'aire'; f.vy = 6;
    await this.anim(dur, k => { f.raiz.position.set(lerp(d.x, b.x, k), lerp(d.y, b.y, k) + Math.sin(k * Math.PI) * alto, lerp(d.z, b.z, k)); f.raiz.scale.setScalar(amort(f.raiz.scale.x, 1.12, 6, .016)); }, E.lin);
    f.vy = -8; this.golpe(a, .8); this.polvo(b);
  }
  async mover(id, pasos) { // camina casilla a casilla; devuelve dónde quedó
    const f = this.fichas.get(id), meta = TABLERO.length, s = Math.sign(pasos); let n = Math.abs(pasos); this.mirar('ficha', f);
    while (n-- > 0) { const sig = f.celda + s; if (sig < 0) break; await this.salto(f, sig, s < 0 ? .27 : .34, sig === meta ? 3.4 : s < 0 ? .9 : 1.45); son('paso', f.celda); if (sig >= meta) break; await this.espera(.045); }
    f.volando = false; f.estado = 'quieto'; f.rumbo = 0; this.acomodar(f.celda); return f.celda;
  }
  async volarA(id, celda) { const f = this.fichas.get(id), d = f.raiz.position.clone(), i0 = f.celda; f.volando = true; f.celda = celda; f.estado = 'aire'; this.acomodar(i0); const b = this.centro(celda); son('fiu'); await this.anim(1.1, k => { f.raiz.position.set(lerp(d.x, b.x, k), lerp(d.y, b.y, k) + Math.sin(k * Math.PI) * 6, lerp(d.z, b.z, k)); f.raiz.rotation.y = k * 12.56; }); f.raiz.rotation.y = f.rumbo = 0; f.volando = false; f.estado = 'quieto'; f.vy = -10; this.golpe(celda, 1.4); this.estallar(b, 'estrella', 16); this.acomodar(celda); }
  aterrizar(i) { // cada casilla explota distinto
    const p = this.centro(i), t = TABLERO[i], ti = TIPOS[t]; if (!ti) return; this.golpe(i, 2.4); this.tiembla = .35; const m = { foto: 'ojo', musica: 'nota', oreja: 'nota', doblaje: 'boca', foley: 'toc', cinco: 'cinco', tia: 'rulero', emoji: 'cara', mimica: 'estrella', traductor: 'pregunta', contala: 'pregunta', infiltrado: 'ojo', quien: 'boca', barras: 'peluca', lavado: 'burbuja', duelo: 'rayo', orden: 'claqueta', pop: 'pop', alfombra: 'estrella', doble: 'entrada', riesgo: 'fuego', colado: 'pregunta', spoiler: 'admira', tanda: 'plata', reboot: 'calavera', sombrero: 'galera', prenda: 'cara', critico: 'calavera' }[t];
    this.estallar(p, m, 26, 1.15); this.estallar(p, 'pop', 8); this.onda(p, ti.col); this.onda(p, '#fff6e3', .12); this.cartel(p, ti.g === 'castigo' ? ['¡PLOP!', '¡CRASH!', '¡AUCH!'] : ti.g === 'premio' ? ['¡TARÁN!', '¡EPA!', '¡PUM!'] : ['¡PUM!', '¡BOING!', '¡ZAS!', '¡PLAF!'], ti.col);
  }
  // ---------- dados ----------
  async tirar(valores, fuerza = .7) { // física real; después se elige qué cara mostrar arriba
    this.mirar('dados'); await this.espera(.45); const w = new C.World({ gravity: new C.Vec3(0, -34, 0) }); w.allowSleep = true; const md = new C.Material(), mp = new C.Material(); w.addContactMaterial(new C.ContactMaterial(md, mp, { friction: .28, restitution: .42 })); w.addContactMaterial(new C.ContactMaterial(md, md, { friction: .1, restitution: .5 }));
    const piso = new C.Body({ mass: 0, material: mp, shape: new C.Plane() }); piso.quaternion.setFromEuler(-Math.PI / 2, 0, 0); piso.position.y = -.17; w.addBody(piso);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, b = new C.Body({ mass: 0, material: mp, shape: new C.Plane() }); b.position.set(Math.sin(a) * 3.35, 0, 19.2 + Math.cos(a) * 3.35); b.quaternion.setFromEuler(0, a + Math.PI, 0); w.addBody(b); }
    const tam = 1.45, cu = valores.map((_, i) => { const b = new C.Body({ mass: 1, material: md, shape: new C.Box(new C.Vec3(tam / 2, tam / 2, tam / 2)), sleepSpeedLimit: .25, sleepTimeLimit: .25, linearDamping: .12, angularDamping: .14 }); b.position.set((i - (valores.length - 1) / 2) * 1.9 + Math.random() * .4, 6.5 + i, 21.2); const r = () => (Math.random() - .5) * 2; b.quaternion.setFromEuler(r() * 3, r() * 3, r() * 3); b.velocity.set(r() * 3, -3, -(5 + fuerza * 6)); b.angularVelocity.set(-(9 + fuerza * 12), r() * 8, r() * 12); w.addBody(b); return b; });
    const peli = [], golpes = []; cu.forEach(b => b.addEventListener('collide', ev => { const v = Math.abs(ev.contact.getImpactVelocityAlongNormal()); if (v > 1.6) golpes.push([peli.length, Math.min(1, v / 12)]); }));
    for (let i = 0; i < 420; i++) { w.step(1 / 60); peli.push(cu.map(b => [b.position.x, b.position.y, b.position.z, b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w])); if (i > 50 && cu.every(b => b.sleepState === 2 || b.velocity.length() + b.angularVelocity.length() < .06)) break; }
    const D = valores.map((v, i) => { const d = this.dados[i], q = peli.at(-1)[i], inv = new THREE.Quaternion(q[3], q[4], q[5], q[6]).invert(), up = V(0, 1, 0).applyQuaternion(inv); let n = null, m = -2; for (const k in NORMAL) { const p = NORMAL[k].dot(up); if (p > m) { m = p; n = NORMAL[k]; } } d.userData.malla.quaternion.setFromUnitVectors(NORMAL[v], n); d.visible = true; d.scale.setScalar(1); return d; });
    let g = 0; const N = peli.length; await this.anim(N / 60, k => { const i = Math.min(N - 1, Math.floor(k * N)); D.forEach((d, j) => { const q = peli[i][j]; d.position.set(q[0], q[1], q[2]); d.quaternion.set(q[3], q[4], q[5], q[6]); }); while (g < golpes.length && golpes[g][0] <= i) { son('dado', golpes[g][1]); if (golpes[g][1] > .5) this.tiembla = .16; g++; } }, E.lin);
    D.forEach(d => { this.estallar(d.position, 'estrella', 12); this.onda(V(d.position.x, -.1, d.position.z), COL.mostaza); }); son('ding'); await this.anim(.35, k => D.forEach(d => d.scale.setScalar(1 + Math.sin(k * Math.PI) * .3))); await this.espera(.5);
  }
  guardarDados() { const D = this.dados.filter(d => d.visible); return this.anim(.25, k => D.forEach(d => d.scale.setScalar(Math.max(.001, 1 - k)))).then(() => D.forEach(d => d.visible = false)); }
  // ---------- partículas ilustradas ----------
  prepararParticulas() {
    const hoja = (fn, px = 128) => { const c = document.createElement('canvas'); c.width = c.height = px; const x = c.getContext('2d'); x.scale(px / 100, px / 100); fn(kit(x), x); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }); };
    const ic = id => { const t = new THREE.CanvasTexture(iconoCanvas(id, 128)); t.colorSpace = THREE.SRGBColorSpace; return new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }); }, tx = (s, c) => hoja(k => k.t(s, 50, 52, 74, c, { s: 14 }));
    this.mp = { pop: [hoja(k => { for (const [x, y, r] of [[34, 40, 22], [62, 34, 20], [68, 60, 20], [40, 66, 22]]) k.circ(x, y, r, COL.crema, { s: 6 }); k.circ(50, 50, 20, COL.crema, { s: 0 }); k.circ(54, 54, 7, COL.mostaza, { s: 0 }); })], estrella: ['#ffb81c', '#ff8fcb', '#fff6e3'].map(c => hoja(k => k.boom(50, 50, 44, 5, c, { s: 8 }))), nota: ['#fff6e3', '#ffb81c'].map(c => hoja(k => { k.l('M36 74V22L76 14V64', 9); k.circ(27, 76, 13, c, { s: 7 }); k.circ(67, 66, 13, c, { s: 7 }); })),
      ojo: [hoja(k => k.ojo(50, 50, 42))], boca: [ic('doblaje')], toc: [ic('foley')], cinco: [ic('cinco')], rulero: [ic('tia')], peluca: [ic('barras')], burbuja: ['#ff8fcb', '#ffb81c', '#8fd8ff'].map(c => hoja(k => { k.circ(50, 50, 40, c, { t: '#fff', dir: 1 }); k.el(36, 34, 9, 6, '#fff', { s: 0, r: -.6 }); })), cara: [ic('emoji'), ic('prenda')], pregunta: [tx('?', '#ffb81c'), tx('¿', '#ff8fcb')], admira: [tx('!', '#f0432e'), ic('spoiler')], rayo: [hoja(k => k.p('M58 4L18 56H46L36 96L82 38H54Z', COL.mostaza, { s: 8 }))], claqueta: [ic('orden')], entrada: [ic('doble')], fuego: [ic('riesgo')], plata: [tx('$', '#12a66a')], calavera: [ic('reboot'), ic('critico')], galera: [ic('sombrero')],
      papel: ['#2a3fe5', '#f0432e', '#ff8fcb', '#ffb81c', '#12a66a', '#fff6e3'].map(c => hoja(k => k.rr(20, 32, 60, 36, 4, c, { s: 7 }), 48)), polvo: [hoja(k => k.circ(50, 50, 40, '#fff6e3', { s: 9 }))] };
  }
  suelta(m, p, v, vida, tam, o = {}) { if (this.part.length > this.ritmo.q.part) return; const s = new THREE.Sprite(m); s.position.copy(p); s.scale.setScalar(tam); s.material = m; this.e.add(s); this.part.push({ s, v, t: 0, vida, tam, g: o.g ?? 17, giro: o.giro ?? (Math.random() - .5) * 8, roce: o.roce ?? .4 }); if (o.giro !== 0) { s.material = m.clone(); s.material.rotation = Math.random() * 6; s.userData.propio = true; } }
  estallar(p, tipo, n = 18, tam = .75) { const l = this.mp[tipo] || this.mp.estrella; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, r = 2 + Math.random() * 4.5; this.suelta(l[i % l.length], V(p.x, p.y + .5, p.z), V(Math.cos(a) * r, 6 + Math.random() * 7, Math.sin(a) * r), .9 + Math.random() * .8, tam * (.6 + Math.random() * .7)); } }
  polvo(p) { for (let i = 0; i < 5; i++) { const a = i * 1.26 + Math.random(); this.suelta(this.mp.polvo[0], V(p.x, p.y + .12, p.z), V(Math.cos(a) * 2.4, .9, Math.sin(a) * 2.4), .38, .34, { g: 0, roce: 5, giro: 0 }); } }
  papelitos(n = 140) { for (let i = 0; i < n; i++) this.suelta(this.mp.papel[i % 6], V((Math.random() - .5) * 26, 14 + Math.random() * 10, (Math.random() - .5) * 20), V((Math.random() - .5) * 4, -1, (Math.random() - .5) * 4), 3.5 + Math.random() * 2, .55, { g: 2.2, roce: .8, giro: (Math.random() - .5) * 14 }); }
  moverParticulas(dt) {
    for (let i = this.part.length - 1; i >= 0; i--) { const q = this.part[i]; q.t += dt; if (q.t > q.vida) { this.e.remove(q.s); if (q.s.userData.propio) q.s.material.dispose(); this.part.splice(i, 1); continue; } q.v.y -= q.g * dt; q.v.multiplyScalar(Math.exp(-q.roce * dt)); q.s.position.addScaledVector(q.v, dt); if (q.s.userData.propio) q.s.material.rotation += q.giro * dt; const k = q.t / q.vida; q.s.scale.setScalar(q.tam * Math.min(1, k * 9) * (k > .7 ? (1 - k) / .3 : 1)); }
  }
  onda(p, c, ret = 0) { const m = new THREE.Mesh(this._ag ||= new THREE.TorusGeometry(1, .07, 8, 48), new THREE.MeshBasicMaterial({ color: c, transparent: true })); m.rotation.x = Math.PI / 2; m.position.set(p.x, p.y + .15, p.z); m.visible = false; this.e.add(m); this.espera(Math.max(.01, ret)).then(() => { m.visible = true; return this.anim(.7, k => { m.scale.setScalar(.6 + k * 4.4); m.material.opacity = 1 - k; }, E.out); }).then(() => { this.e.remove(m); m.material.dispose(); }); }
  cartel(p, ops, col) { // onomatopeya de historieta
    const s = ops[Math.random() * ops.length | 0], c = document.createElement('canvas'); c.width = 512; c.height = 300; const x = c.getContext('2d'); x.scale(3, 3); const k = kit(x); x.save(); x.translate(85, 50); x.scale(1.7, 1); x.translate(-50, -50); k.boom(50, 50, 47, 13, '#fff6e3', { t: '#ffb81c' }); x.restore(); k.t(s, 85, 51, 30, col, { s: 8, r: -.08 });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); m.position.set(p.x + 1.4, p.y + 3, p.z); this.e.add(m); this.anim(.3, k => m.scale.set(4.6 * k, 2.7 * k, 1), E.back).then(() => this.espera(.65)).then(() => this.anim(.2, k => m.material.opacity = 1 - k)).then(() => { this.e.remove(m); t.dispose(); m.material.dispose(); });
  }
  async lanzarPop(de, a) { const f = this.fichas.get(de), g = this.fichas.get(a), o = f.raiz.position.clone().add(V(0, 1.6, 0)), d = g.raiz.position.clone().add(V(0, 1, 0)); this.mirar('general'); await this.espera(.5); son('fiu'); const L = Array.from({ length: 14 }, () => { const s = new THREE.Sprite(this.mp.pop[0]); this.e.add(s); return { s, r: Math.random() * .16, x: Math.random() - .5, z: Math.random() - .5 }; }); await this.anim(1, (_, k) => L.forEach(q => { const u = Math.min(1, Math.max(0, (k - q.r) / .84)); q.s.position.set(lerp(o.x, d.x, u) + q.x, lerp(o.y, d.y, u) + Math.sin(u * Math.PI) * 7, lerp(o.z, d.z, u) + q.z); q.s.scale.setScalar(.8); })); L.forEach(q => this.e.remove(q.s)); this.estallar(d, 'pop', 30, .9); this.tiembla = .4; g.vy = -9; son('pum'); }
  async final(id) { const f = this.fichas.get(id); this.fiesta = true; this.activa = null; this.mirar('centro'); f.estado = 'fiesta'; f.volando = true; const p = f.raiz.position; this.anim(1.1, k => { this.trofeoY = this.T.hCentro + k * 3.1; this.trofeo.scale.setScalar(.92 * (1 - k * .5)); }, E.back); await this.anim(.6, k => { p.set(lerp(p.x, 0, k), this.T.hCentro, lerp(p.z, 0, k)); f.raiz.scale.setScalar(lerp(.92, 1.7, k)); }); for (const g of this.fichas.values()) if (g !== f) g.estado = 'fiesta'; for (let i = 0; i < 9; i++) { this.papelitos(Math.round(this.ritmo.q.part / 9.5)); this.estallar(V((Math.random() - .5) * 8, 3, (Math.random() - .5) * 5), 'pop', 12); son(i % 2 ? 'pop' : 'pum'); await this.espera(.5); } }
  reiniciar() { this.fiesta = false; this.trofeoY = undefined; this.trofeo.scale.setScalar(.92); this.activa = null; for (const id of [...this.fichas.keys()]) this.saca(id); }
}
