// Reconoce el equipo (tele, compu, celular o tableta) y regula la imagen mientras se juega:
// primero que vaya fluido, y con lo que sobra, la mejor calidad que ese equipo aguante.
export const NIVELES = ['Mínima', 'Fluida', 'Equilibrada', 'Alta', 'Máxima'];
// Tablero. px: millones de píxeles que dibuja (mínimo y máximo); directo: sin pasada de brillos; liviano: personajes y tablero más chicos
export const TABLERO = [
  { px: [.2, .8], directo: true, aa: 0, sombra: 0, liviano: true, aniso: 2, part: 70, haces: false },
  { px: [.55, 1.6], directo: true, aa: 4, sombra: 1024, liviano: true, aniso: 4, part: 140, haces: true },
  { px: [.9, 2.8], aa: 2, brillo: true, sombra: 1024, aniso: 8, part: 260, haces: true },
  { px: [1.3, 5], aa: 4, brillo: true, sombra: 2048, aniso: 16, part: 420, haces: true },
  { px: [2, 8.4], aa: 4, brillo: true, sombra: 4096, aniso: 16, part: 600, haces: true }];
// Una sola ficha en pantalla: los celulares y el taller de personajes
export const FICHA = [
  { px: [.12, .3], aa: 0, sombra: 0, liviano: true, tope: 30 }, { px: [.2, .6], aa: 4, sombra: 512, liviano: true }, { px: [.35, 1.3], aa: 4, sombra: 1024 }, { px: [.6, 2.6], aa: 4, sombra: 1024 }, { px: [.8, 4], aa: 4, sombra: 2048 }];

// ---------- qué equipo es ----------
function placa() { // nombre de la placa de video y cuánto aguanta, con un lienzo de descarte
  try {
    const c = document.createElement('canvas'); c.width = c.height = 1; const g = c.getContext('webgl2'); if (!g) return { gpu: '', tex: 0 };
    const e = g.getExtension('WEBGL_debug_renderer_info'), gpu = String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER) || ''), tex = g.getParameter(g.MAX_TEXTURE_SIZE); g.getExtension('WEBGL_lose_context')?.loseContext(); return { gpu, tex };
  } catch { return { gpu: '', tex: 0 }; }
}
export function tipoDe(ua, { toques = 0, movil } = {}) {
  if (/PlayStation|Xbox|Nintendo/i.test(ua)) return 'consola';
  if (/SMART-?TV|SmartCast|Tizen(?!.*Mobile)|Web0S|webOS\.?TV|NetCast|HbbTV|BRAVIA|\bAFT[A-Z0-9]|Google ?TV|Android ?TV|CrKey|\bRoku|VIDAA|Hisense|Viera|PhilipsTV|AppleTV|\bMiTV|MIBOX|Chromecast|DTV|\bTV\b/i.test(ua)) return 'tele';
  if (/iPhone|iPod/.test(ua)) return 'celular'; if (/iPad/.test(ua) || /Macintosh/.test(ua) && toques > 1) return 'tableta';
  if (/Android/.test(ua)) return /Mobile/.test(ua) || movil ? 'celular' : toques ? 'tableta' : 'tele'; // un Android sin pantalla táctil es un TV box
  return /Mobi/.test(ua) ? 'celular' : 'compu';
}
export function marcaDe(ua) { for (const [r, n] of [[/Tizen|Samsung|SM-/i, 'Samsung'], [/Web0S|webOS|NetCast|\bLG/i, 'LG'], [/BRAVIA|Sony/i, 'Sony'], [/\bAFT/, 'Fire TV'], [/CrKey|Chromecast|Google ?TV/i, 'Google TV'], [/Philips/i, 'Philips'], [/VIDAA|Hisense/i, 'Hisense'], [/\bTCL/i, 'TCL'], [/MiTV|MIBOX|Xiaomi|Redmi|POCO/i, 'Xiaomi'], [/PlayStation/, 'PlayStation'], [/Xbox/, 'Xbox'], [/iPhone/, 'iPhone'], [/iPad/, 'iPad'], [/Macintosh/, 'Mac'], [/Windows/, 'Windows'], [/CrOS/, 'Chromebook'], [/moto/i, 'Motorola'], [/Linux/, 'Linux']]) if (r.test(ua)) return n; return ''; }
export function fuerza(gpu, tipo, { nucleos = 4, memoria = 8, tex = 8192 } = {}) { // 0 a 4, para empezar; después manda lo que se mide
  const n = +(/(?:Adreno[^0-9]*|Mali-[TG]?|Immortalis-G)(\d+)/i.exec(gpu) || [])[1] || 0; let f;
  if (!tex) f = 0; else if (sinPlaca(gpu)) f = 0;
  else if (/Adreno/i.test(gpu)) f = n >= 730 ? 4 : n >= 640 ? 3 : n >= 610 ? 2 : n >= 500 ? 1 : 0;
  else if (/Immortalis/i.test(gpu)) f = 4; else if (/Mali-4|Mali-T/i.test(gpu)) f = n >= 860 ? 1 : 0;
  else if (/Mali-G/i.test(gpu)) f = n >= 710 ? 4 : n >= 610 || n === 76 || n === 77 || n === 78 ? 3 : n >= 57 && n < 100 || n === 310 ? 2 : n >= 51 ? 1 : 0;
  else if (/PowerVR|Vivante|VideoCore|Tegra/i.test(gpu)) f = 1; else if (/Xclipse/i.test(gpu)) f = 4;
  else if (/Apple M\d|RTX|Radeon (RX|Pro)|\bArc\b|GTX 1[0-9]|Quadro/i.test(gpu)) f = 4; else if (/Apple/i.test(gpu)) f = 3;
  else if (/GeForce|Radeon|Iris|NVIDIA|AMD/i.test(gpu)) f = 3; else if (/Intel.*HD Graphics (\d{4}|[2-5]\d\d\b|$)|GMA/i.test(gpu)) f = 1; else if (/Intel|UHD/i.test(gpu)) f = 2;
  else f = { tele: 1, celular: 2, tableta: 2, consola: 3, compu: 2 }[tipo];
  if (memoria <= 1) f = Math.min(f, 0); else if (memoria <= 2) f = Math.min(f, 1); else if (memoria <= 4) f = Math.min(f, 3); if (nucleos <= 2) f = Math.min(f, tipo === 'compu' ? 2 : 1); if (tex < 4096) f = Math.min(f, 1);
  if (tipo === 'tele') f = Math.min(f, 2); // el resto de la tele (video, sistema) también come de la misma placa: si le sobra, sube solo
  return f;
}
let yo; export function equipo() { // se mira una sola vez
  if (yo) return yo; const n = navigator, ua = n.userAgent, { gpu, tex } = placa(), tipo = tipoDe(ua, { toques: n.maxTouchPoints || 0, movil: n.userAgentData?.mobile }), datos = { nucleos: n.hardwareConcurrency || 4, memoria: n.deviceMemory || 8, tex };
  return yo = { tipo, marca: tipo === 'tableta' && /Macintosh/.test(ua) ? 'iPad' : tipo === 'tele' && marcaDe(ua) === 'Linux' ? '' : marcaDe(ua), gpu, ...datos, nivel: fuerza(gpu, tipo, datos) };
}
// ¿El navegador usa la placa buena? 'sin': dibuja con el procesador. 'integrada': usa el video del procesador, aunque haya otra placa
export const sinPlaca = gpu => /SwiftShader|llvmpipe|softpipe|Basic Render|Software/i.test(gpu);
export const usaPlaca = ({ gpu, tipo }) => tipo !== 'compu' ? '' : sinPlaca(gpu) ? 'sin' : /Intel(?!.*\bArc\b)|Radeon(\(TM\))? (\d{3}M|Vega \d+ )?\s*Graphics/i.test(gpu) && !/Radeon (RX|Pro)/i.test(gpu) ? 'integrada' : '';
export const nombrePlaca = gpu => (/^ANGLE \([^,]*, (?:ANGLE Metal Renderer: )?(.+?)(?: \(0x\w+\))?(?: Direct3D.*| OpenGL.*|, (?:OpenGL|Vulkan|D3D|Unspecified|Version).*)?\)$/.exec(gpu)?.[1] || gpu).replace(/\((R|TM)\)/g, '').replace(/, or similar$/, '').trim();
const mem = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

// ---------- regulador ----------
// Mide cuánto tarda cada cuadro y ajusta: primero la resolución, después el nivel. Si bajar no ayuda, lo deshace: el freno era otro.
export class Ritmo {
  constructor({ tabla = TABLERO, clave = 'tablero', aplica = () => {}, eq = equipo(), forzado } = {}) {
    Object.assign(this, { tabla, aplica, eq, clave: 'nms-calidad2-' + clave }); try { localStorage.removeItem('nms-calidad-' + clave); } catch {} /* lo que se aprendió con el regulador anterior no sirve */ const g = mem.get(this.clave), vale = g && g.gpu === eq.gpu;
    this.manual = vale && Number.isInteger(g.manual) ? g.manual : null; this.tope = eq.tipo === 'tele' ? 3 : 4; this.nivel = forzado ?? this.manual ?? (vale && Number.isInteger(g.nivel) ? Math.max(0, Math.min(this.tope, g.nivel)) : eq.nivel); this.escala = vale && this.nivel === g.nivel && g.escala >= 0 ? Math.min(1, g.escala) : 1;
    if (forzado !== undefined && forzado !== null) this.fijo = true; this.inicial = this.nivel; this.hz = 60; this.fps = 0; this.medio = false; this.t = 0; this.espera = 2.5; this.bien = 0; this.castigo = 15; this.subio = -99; this.nada = 0; this.techo = -99; this.dura = 45; this.flojo = 0; this.huecos = 0; this.reinicia();
  }
  get q() { return this.tabla[this.nivel]; }
  reinicia() { this.n = 0; this.suma = 0; this.min = 99; this.ms = []; }
  razon(w, h, dpr = globalThis.devicePixelRatio || 1) { // píxeles reales por píxel de página
    const [a, b] = this.q.px, area = w * h / 1e6, max = Math.min(b, area * dpr * dpr), min = Math.min(a, max); return Math.max(.4, Math.sqrt((min + (max - min) * this.escala) / Math.max(.01, area)));
  }
  pausa(s = 1.5) { this.espera = Math.max(this.espera, s); this.reinicia(); } // después de un cambio grande no se mide: siempre hay un tirón
  cuadro(ms) { // un cuadro terminado; devuelve si cambió algo
    if (this.quieto) { this.pausa(1); return false; } // tapado o en pausa: no cuenta
    if (!(ms > 0)) return false; if (ms > 700) { if (++this.huecos < 3 || ms > 5000) { this.pausa(.8); return false; } } else this.huecos = 0; this.t += ms / 1000; // un hueco suelto es un cambio de pestaña; tres seguidos, un equipo que no da más
    if (this.espera > 0) { this.espera -= ms / 1000; return false; }
    this.n++; this.suma += ms; this.min = Math.min(this.min, ms); this.ms.push(ms); if (this.suma < 1200 || this.n < 4) return false;
    const o = this.ms.sort((a, b) => a - b), med = o[o.length >> 1], sin = o.length > 12 ? o.filter((x, i) => x < med * 3 || i < o.length * .92) : o; // un tirón suelto (un video que carga, otra pestaña) no es falta de placa: no cuenta
    const fps = this.fps = sin.length * 1000 / sin.reduce((a, b) => a + b, 0); const m = this.min; this.reinicia(); if (m < 12 && fps > 62) this.hz = Math.min(144, Math.max(this.hz, Math.round(fps))); if (this.fijo) return false; return this.decide(fps);
  }
  decide(fps) {
    const meta = this.medio ? 30 : 60, piso = this.manual !== null ? this.manual : 0;
    if (this.antes) { // ¿sirvió lo último que se bajó?
      const a = this.antes, o = this.origen; this.antes = null; this.nada = fps < a.fps * 1.06 ? this.nada + 1 : 0;
      if (this.nada >= 3 && o && fps < o.fps * 1.08) { this.nada = 0; this.origen = null; this.techo = this.t; this.dura = Math.min(900, this.dura * 4); return this.pon(o.nivel, o.escala); } // nada ayuda (ahorro de batería, procesador ocupado): vuelve a verse bien y no insiste por un rato
    }
    const casi = fps >= meta * .87 && fps < meta * .955; this.flojo = casi ? this.flojo + 1 : 0;
    if (fps < meta * .87 || this.flojo >= 8) {
      this.bien = 0; if (this.t - this.techo < this.dura) return false; this.flojo = 0; if (this.t - this.subio < 7) { this.castigo = Math.min(240, this.castigo * 2.5); this.limite = [this.nivel, this.escala]; } this.origen ||= { nivel: this.nivel, escala: this.escala, fps }; this.antes = { fps };
      const f = fps / meta, paso = f < .5 ? .6 : f < .7 ? .4 : f < .87 ? .22 : .12; if (this.escala > .02 && !(this.nada && this.nivel > piso)) return this.pon(this.nivel, Math.max(0, this.escala - paso)); if (this.nivel > piso) return this.pon(this.nivel - 1, this.nada ? Math.max(.35, this.escala) : f < .6 ? .35 : .7);
      if (!this.medio && fps < 46) { this.antes = null; this.medio = true; this.pausa(2); return true; } this.antes = null; return false; // último recurso: 30 parejos en vez de 40 a los saltos
    }
    if (fps >= meta * .965) { this.origen = null; this.nada = 0; this.bien += 1.2; const tope = this.manual !== null ? this.manual : this.tope;
      if (this.bien >= (this.t - this.subio > this.castigo ? 6 : 1e9) && !this.medio) { this.bien = 0; const L = this.limite; if (this.escala < .98) { const e = Math.min(1, this.escala + .2); if (L && L[0] === this.nivel && e >= L[1] && this.castigo > 90) return false; this.subio = this.t; return this.pon(this.nivel, e); }
        if (this.nivel < tope && !(L && this.nivel + 1 >= L[0] && this.castigo > 90)) { this.subio = this.t; return this.pon(this.nivel + 1, .3); } }
      if (this.medio && this.bien > 90) { this.medio = false; this.bien = 0; this.pausa(2); return true; }
    } else this.bien = 0; return false;
  }
  pon(nivel, escala) { const n = this.nivel; this.nivel = nivel; this.escala = escala; this.pausa(nivel !== n ? 2 : .8); this.guarda(); this.aplica(nivel !== n); return true; }
  guarda() { mem.set(this.clave, { gpu: this.eq.gpu, nivel: this.nivel, escala: +this.escala.toFixed(2), manual: this.manual }); }
  elige(n) { this.manual = n; this.limite = null; this.castigo = 15; this.medio = false; this.techo = -99; this.dura = 45; this.fps = 0; this.pon(n === null ? Math.min(this.tope, this.eq.nivel) : n, 1); }
}
// Reparte los cuadros: si va a media velocidad, dibuja uno de cada dos y quedan parejos
export function bucle(r, ritmo, fn) {
  let a = performance.now(); r.setAnimationLoop(() => { const h = performance.now(), tope = ritmo.medio ? 30 : ritmo.q.tope || 0; if (tope && h - a < 1000 / tope - 5) return; const ms = h - a; a = h; const cambia = ritmo.cuadro(tope && !ritmo.medio ? 16.6 * Math.max(1, ms / (1000 / tope)) : ms); fn(Math.min(.12, ms / 1000), cambia); });
}
