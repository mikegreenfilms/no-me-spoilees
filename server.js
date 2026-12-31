// ¡No me spoilees! — servidor: archivos, salas con código y grabaciones. No guarda nada en disco.
import http from 'http'; import fs from 'fs'; import path from 'path'; import os from 'os'; import crypto from 'crypto'; import zlib from 'zlib';
import { fileURLToPath } from 'url'; import { WebSocketServer } from 'ws'; import QR from 'qrcode';
import { huella } from './compilar.js';
const AQUI = path.dirname(fileURLToPath(import.meta.url)), DIR = path.join(AQUI, 'public'), LISTO = path.join(AQUI, '.listo');
const SELLO = (() => { try { const h = fs.readFileSync(path.join(LISTO, 'huella'), 'utf8'); return !process.env.SINCOMPILAR && h === huella() ? h : ''; } catch { return ''; } })(); // versión compilada (compilar.js); si falta o quedó vieja, van los archivos originales
if (!SELLO && !process.env.SINCOMPILAR) console.log('  Aviso: falta compilar (npm run compilar). El juego anda igual, pero carga más lento y no abre en navegadores viejos.');
const PUERTO = process.env.PORT || 3000;
const MIME = { html:'text/html; charset=utf-8', js:'text/javascript', css:'text/css', json:'application/json', glb:'model/gltf-binary', webp:'image/webp', hdr:'application/octet-stream', woff2:'font/woff2', svg:'image/svg+xml', png:'image/png' };
const salas = new Map(), audios = new Map(), cacheMusica = new Map(), comprimidos = new Map(), cerradas = new Map(), fallos = { n: 0, hasta: 0 }, cuadros = new Map(); // cerradas: códigos que ya terminaron y no se reusan

const ipLocal = () => { const c = []; for (const [n, l] of Object.entries(os.networkInterfaces())) for (const i of l || []) if (i.family === 'IPv4' && !i.internal) c.push([/^(wl|wi-?fi|en|eth)/i.test(n) ? 0 : 1, i.address]); return c.sort((a, b) => a[0] - b[0])[0]?.[1]; };
const json = (r, o, s = 200) => { r.writeHead(s, { 'content-type': 'application/json', 'cache-control': 'no-store' }); r.end(JSON.stringify(o)); };

const srv = http.createServer(async (q, r) => {
  let u; try { u = new URL(q.url, 'http://x'); } catch { return json(r, {}, 400); }
  try {
    if (u.pathname === '/api/salud') return json(r, { ok: true });
    if (u.pathname === '/api/dev' && q.method === 'POST') { // clave del modo desarrollador: vive en la variable CLAVE_DEV del hosting, nunca en el código
      if (!process.env.CLAVE_DEV) return json(r, { ok: false, e: 'sin-clave' }, 503);
      if (Date.now() > fallos.hasta) Object.assign(fallos, { n: 0, hasta: Date.now() + 6e5 }); if (fallos.n >= 60) return json(r, { ok: false, e: 'espera' }, 429);
      let t = ''; for await (const c of q) { t += c; if (t.length > 200) return json(r, {}, 413); }
      const h = s => crypto.createHash('sha256').update(String(s)).digest(), ok = crypto.timingSafeEqual(h(t.trim()), h(process.env.CLAVE_DEV)); if (!ok) fallos.n++; return json(r, { ok });
    }
    if (u.pathname === '/api/base') { // dirección que tienen que abrir los celulares
      const h = q.headers.host || '', local = /^(localhost|127\.|\[::1\])/.test(h), ip = ipLocal();
      return json(r, { base: local && ip ? `http://${ip}:${PUERTO}` : `${q.headers['x-forwarded-proto'] || 'http'}://${h}` });
    }
    if (u.pathname === '/api/qr') { const s = await QR.toString(u.searchParams.get('t') || '', { type: 'svg', margin: 1, color: { dark: '#14123a', light: '#fff6e3' } }); r.writeHead(200, { 'content-type': 'image/svg+xml' }); return r.end(s); }
    const cua = /^\/api\/cuadro\/([\w-]{11})\/([123])$/.exec(u.pathname); if (cua) { // fotograma de muestra de un video (25, 50 y 75 %): sirve para medir si es oscuro
      const g = u.searchParams.has('g') ? 'hq' : 'mq', k = cua[1] + g + cua[2]; if (!cuadros.has(k)) { const res = await fetch(`https://i.ytimg.com/vi/${cua[1]}/${g}${cua[2]}.jpg`, { signal: AbortSignal.timeout(5000) }); if (!res.ok) return json(r, {}, 404); const b = Buffer.from(await res.arrayBuffer()); if (cuadros.size > 400) cuadros.clear(); cuadros.set(k, b); }
      r.writeHead(200, { 'content-type': 'image/jpeg', 'x-content-type-options': 'nosniff', 'cache-control': 'public, max-age=86400' }); return r.end(cuadros.get(k));
    }
    if (u.pathname === '/api/musica') { // buscador de canciones (fragmentos de 30 s de Apple/iTunes)
      const t = (u.searchParams.get('q') || '').slice(0, 100).trim(); if (!t) return json(r, []);
      if (!cacheMusica.has(t)) {
        const res = await fetch(`https://itunes.apple.com/search?media=music&entity=song&limit=20&country=${process.env.PAIS || 'US'}&term=${encodeURIComponent(t)}`, { signal: AbortSignal.timeout(8000) });
        if (!res.ok) return json(r, { error: 'musica' }, 502);
        const d = await res.json(); if (cacheMusica.size > 500) cacheMusica.clear();
        cacheMusica.set(t, d.results.filter(x => x.previewUrl).map(x => ({ id: x.trackId, titulo: x.trackName, artista: x.artistName, disco: x.collectionName, tapa: x.artworkUrl100, audio: x.previewUrl, link: x.trackViewUrl })));
      } return json(r, cacheMusica.get(t));
    }
    if (u.pathname === '/api/audio' && q.method === 'POST') { // doblajes: viven en memoria 20 minutos
      if (!salas.has(u.searchParams.get('sala'))) return json(r, {}, 403);
      const p = []; let n = 0; for await (const c of q) { n += c.length; if (n > 6e6) return json(r, {}, 413); p.push(c); }
      if (audios.size > 80) audios.delete(audios.keys().next().value);
      const id = crypto.randomUUID(), tipo = /^(audio|video)\/[\w.+-]+/.exec(q.headers['content-type'] || '')?.[0] || 'audio/webm'; audios.set(id, { b: Buffer.concat(p), tipo }); setTimeout(() => audios.delete(id), 12e5).unref();
      return json(r, { url: '/api/audio/' + id });
    }
    if (u.pathname.startsWith('/api/audio/')) {
      const a = audios.get(u.pathname.slice(11)); if (!a) return json(r, {}, 404);
      const m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ''); const i = m ? +m[1] : 0, f = m && m[2] ? Math.min(+m[2], a.b.length - 1) : a.b.length - 1;
      r.writeHead(m ? 206 : 200, { 'content-type': a.tipo, 'accept-ranges': 'bytes', 'content-length': f - i + 1, ...(m && { 'content-range': `bytes ${i}-${f}/${a.b.length}` }) }); return r.end(a.b.subarray(i, f + 1));
    }
    let f = decodeURIComponent(u.pathname); if (f === '/') f = '/index.html'; if (/^\/[A-Za-z]{4}$/.test(f)) { r.writeHead(302, { location: '/cel.html?sala=' + f.slice(1).toUpperCase() }); return r.end(); }
    const abs = path.normalize(path.join(DIR, f)); if (!abs.startsWith(DIR + path.sep)) return json(r, {}, 403);
    const rel = path.relative(DIR, abs).split(path.sep).join('/'), ext = path.extname(abs).slice(1), acepta = q.headers['accept-encoding'] || '', enc = /\bbr\b/.test(acepta) ? 'br' : /gzip/.test(acepta) ? 'gz' : '';
    const prueba = SELLO ? [...(enc ? [[path.join(LISTO, rel + '.' + enc), enc]] : []), [path.join(LISTO, rel), ''], [abs, '']] : [[abs, '']];
    for (const [arch, c] of prueba) {
      const st = await fs.promises.stat(arch).catch(() => null); if (!st?.isFile()) continue;
      const fija = /^js\/p-/.test(rel) || /^assets\//.test(rel) && u.searchParams.has('v'), marca = `"${(arch.startsWith(LISTO) ? SELLO : Math.round(st.mtimeMs)).toString(36)}-${st.size.toString(36)}"`;
      const cab = { 'cache-control': fija ? 'public, max-age=31536000, immutable' : /vendor|assets|fuentes/.test(f) ? 'public, max-age=86400' : 'no-cache', etag: marca, vary: 'accept-encoding', 'referrer-policy': 'strict-origin-when-cross-origin', 'content-type': MIME[ext] || 'application/octet-stream' };
      if ((q.headers['if-none-match'] || '').replace(/^W\//, '') === marca) { r.writeHead(304, cab); return r.end(); }
      if (!c && !arch.startsWith(LISTO) && enc && /^(js|json|glb|css)$/.test(ext)) { const k = arch + st.mtimeMs; if (!comprimidos.has(k)) comprimidos.set(k, zlib.gzipSync(fs.readFileSync(arch))); const b = comprimidos.get(k); r.writeHead(200, { ...cab, 'content-encoding': 'gzip', 'content-length': b.length }); return r.end(b); }
      r.writeHead(200, { ...cab, ...(c && { 'content-encoding': c === 'br' ? 'br' : 'gzip' }), 'content-length': st.size }); return fs.createReadStream(arch).pipe(r);
    }
    return json(r, { error: 'no existe' }, 404);
  } catch (e) { if (!r.headersSent) json(r, { error: 'servidor' }, 502); }
});

const wss = new WebSocketServer({ server: srv, maxPayload: 256 * 1024 });
const manda = (ws, o) => ws?.readyState === 1 && ws.send(JSON.stringify(o));
const LETRAS = 'BCDFGHJKLMNPQRSTVWXZ'; // sin vocales: evita que el azar escriba groserías
const codigoNuevo = () => { let c; do c = Array.from({ length: 4 }, () => LETRAS[crypto.randomInt(LETRAS.length)]).join(''); while (salas.has(c) || cerradas.has(c)); return c; };

wss.on('connection', ws => {
  ws.faltas = 0; ws.on('pong', () => ws.faltas = 0); ws.on('error', () => {});
  ws.on('message', d => {
    let m; try { m = JSON.parse(d); } catch { return; } if (!m || typeof m !== 'object') return;
    if (m.t === 'crear') { // la pantalla abre (o recupera) una sala
      let s = salas.get(m.codigo); if (!s || s.clave !== m.clave) { const pide = String(m.codigo || ''), codigo = /^[B-Z]{4}$/.test(pide) && !salas.has(pide) && !cerradas.has(pide) ? pide : codigoNuevo(); /* si el hosting se reinició, la sala vuelve con el mismo código */ s = { codigo, clave: crypto.randomUUID(), cels: new Map() }; salas.set(codigo, s); }
      clearTimeout(s.cierre); s.tv = ws; ws.sala = s; ws.tv = true; manda(ws, { t: 'sala', codigo: s.codigo, clave: s.clave }); for (const id of s.cels.keys()) manda(ws, { t: 'conecta', de: id }); return;
    }
    if (m.t === 'vivo') return; // latido: mantiene despierto un hosting gratis mientras hay sala
    if (m.t === 'unir') {
      const cod = String(m.codigo || '').toUpperCase(), s = salas.get(cod); if (!s && cerradas.has(cod)) return manda(ws, { t: 'cerrada' }); if (!s) return manda(ws, { t: 'error', e: 'No existe esa sala. Fijate el código en la pantalla.' });
      const id = String(m.id || '').slice(0, 40); if (!id) return; const viejo = s.cels.get(id); if (viejo && viejo !== ws) { viejo.sala = null; viejo.close(); }
      if (s.cels.size >= 24 && !viejo) return manda(ws, { t: 'error', e: 'La sala está llena.' });
      ws.sala = s; ws.cid = id; s.cels.set(id, ws); manda(ws, { t: 'dentro', codigo: s.codigo }); manda(s.tv, { t: 'conecta', de: id }); return;
    }
    const s = ws.sala; if (!s) return;
    if (m.t === 'cerrar' && ws.tv) { clearTimeout(s.cierre); salas.delete(s.codigo); cerradas.set(s.codigo, 1); setTimeout(() => cerradas.delete(s.codigo), 6 * 36e5).unref(); for (const c of s.cels.values()) { c.sala = null; manda(c, { t: 'cerrada' }); c.close(); } ws.sala = null; return; }
    if (ws.tv) { if (m.a === '*') for (const c of s.cels.values()) manda(c, m.m); else manda(s.cels.get(m.a), m.m); }
    else manda(s.tv, { t: 'msg', de: ws.cid, m: m.m });
  });
  ws.on('close', () => {
    const s = ws.sala; if (!s) return;
    if (ws.tv) { if (s.tv === ws) { s.tv = null; for (const c of s.cels.values()) manda(c, { t: 'sinpantalla' }); s.cierre = setTimeout(() => { if (!s.tv) { for (const c of s.cels.values()) c.close(); salas.delete(s.codigo); } }, 5 * 60e3); } }
    else if (s.cels.get(ws.cid) === ws) { s.cels.delete(ws.cid); manda(s.tv, { t: 'desconecta', de: ws.cid }); }
  });
});
setInterval(() => { for (const c of wss.clients) { if (++c.faltas > 3) { c.terminate(); continue; } c.ping(); } }, 15000);
srv.listen(PUERTO, () => { const ip = ipLocal(); console.log(`\n  🍿  ¡NO ME SPOILEES!\n\n  En la tele o compu abrí:   http://localhost:${PUERTO}\n  Los celulares entran con el QR${ip ? ` (misma wifi: http://${ip}:${PUERTO})` : ''}\n`); });
