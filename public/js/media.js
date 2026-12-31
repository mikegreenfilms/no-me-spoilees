// Video (reproductor oficial de YouTube) y audio en la pantalla grande.
import { buscarCanciones } from './buscar.js';
import { pon as setTimeout, saca as clearTimeout } from './tiempo.js';
let api, player, listo, caja, volumen = 85; export let hayVideo = true;
export const sinVideo = () => { hayVideo = false; };
const espera = ms => new Promise(r => setTimeout(r, ms));
function cargarApi() {
  return api ||= new Promise((ok, mal) => {
    if (!hayVideo) return mal(new Error('sin video')); if (window.YT?.Player) return ok();
    window.onYouTubeIframeAPIReady = () => ok(); const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { hayVideo = false; mal(new Error('sin YouTube')); }; document.head.append(s); setTimeout(() => { if (!window.YT?.Player) { hayVideo = false; mal(new Error('YouTube no responde')); } }, 9000);
  });
}
export async function prepararVideo(el) {
  caja = el; try { await cargarApi(); } catch { return false; }
  if (player) return true; const d = document.createElement('div'); el.append(d);
  listo = new Promise(ok => { player = new YT.Player(d, { width: '100%', height: '100%', host: 'https://www.youtube.com', playerVars: { controls: 0, disablekb: 1, fs: 0, iv_load_policy: 3, modestbranding: 1, rel: 0, playsinline: 1, autoplay: 1, mute: 1, cc_load_policy: 0, hl: 'es-419', cc_lang_pref: 'es-419', origin: location.origin }, events: { onReady: () => ok(true), onStateChange: e => { if (quieto && e.data === 1) { seguia = true; player.pauseVideo(); return; } cambios.forEach(f => f(e.data)); }, onError: e => errores.forEach(f => f(e.data)) } }); setTimeout(() => ok(false), 12000); });
  return listo;
}
const cambios = new Set(), errores = new Set();
// Pone un video en un segundo dado y resuelve cuando YA se ve en movimiento. false = no se pudo (bloqueado, borrado, sin conexión)
export async function poner(id, { desde = 0, mudo = true, vel = 1 } = {}) {
  if (!hayVideo || !player || !await listo) return false; subtitulos(false);
  return new Promise(ok => {
    let hecho = false; const fin = v => { if (hecho) return; hecho = true; cambios.delete(c); errores.delete(x); clearTimeout(t); ok(v); }, c = s => { if (s === 1) { player.setPlaybackRate(vel); mudo ? player.mute() : (player.unMute(), player.setVolume(volumen)); setTimeout(() => fin(true), 120); } }, x = () => fin(false), t = setTimeout(() => fin(false), 11000);
    cambios.add(c); errores.add(x); player.mute(); player.loadVideoById({ videoId: id, startSeconds: Math.max(0, desde) });
  });
}
// Pausa del juego: frena video y audio, y después sigue solo lo que estaba sonando
let quieto = false, seguia = false, sonaba = false;
export function congelar(si) { quieto = si; if (si) { seguia = [1, 3].includes(player?.getPlayerState?.()); if (seguia) player.pauseVideo(); sonaba = !!au && !au.paused; au?.pause(); } else { if (seguia) player.playVideo(); if (sonaba) au?.play().catch(() => {}); } }
// Luz de una escena, de 0 (negro) a 255. YouTube no deja leer el video, así que se mide el fotograma de muestra más cercano. null = no se pudo
export async function luz(id, s) {
  if (window.DEMO) return null; const k = s / (duracion() || 120), n = k < .375 ? 1 : k < .625 ? 2 : 3;
  return Promise.race([espera(2500).then(() => null), (async () => { const i = new Image(); i.src = `/api/cuadro/${id}/${n}`; await i.decode(); const c = document.createElement('canvas'), W = c.width = 64, H = c.height = 36, x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0, W, H); const d = x.getImageData(0, 0, W, H).data, F = [];
    for (let y = 0; y < H; y++) { let f = 0; for (let a = 0; a < W; a++) { const p = (y * W + a) * 4; f += d[p] * .2126 + d[p + 1] * .7152 + d[p + 2] * .0722; } F.push(f / W); }
    while (F.length > 12 && F[0] < 6) F.shift(); while (F.length > 12 && F.at(-1) < 6) F.pop(); /* sin las barras negras del cine */ const m = F.reduce((a, b) => a + b, 0) / F.length; return m < 3 ? null : m; /* negro total: YouTube no dio la muestra */ })().catch(() => null)]);
}
// Pone un tráiler con sonido. Primero el doblado al español latino; si ese no anda, el original con subtítulos. Se arranca mudo para saber cuánto dura: algunos son cortitos
export async function ponerHablado(p, desde = 38) {
  for (const id of [p.la, p.yt]) {
    if (!id || !await poner(id, { desde: 0, mudo: true })) continue; const d = duracion() || 120; ir(Math.min(desde, d * .35)); await espera(350); sonar(true); if (id !== p.la && !p.es) subtitulos(true); return true;
  } return false;
}
// Subtítulos en español para los videos que están en inglés: los propios del video o, si no tiene, la traducción automática de YouTube
let conSub = 0;
export async function subtitulos(si) {
  const v = si ? ++conSub || 1 : 0; try {
    if (!si) { if (conSub) { conSub = 0; player.setOption('captions', 'track', {}); player.unloadModule('captions'); } return; }
    player.loadModule('captions'); let l; for (let i = 0; i < 12 && !(l = player.getOption('captions', 'tracklist'))?.length; i++) { await espera(250); if (conSub !== v) return; }
    if (!l?.length) return; const es = l.find(x => /^es/.test(x.languageCode)); player.setOption('captions', 'track', es ? { languageCode: es.languageCode } : { ...(l.find(x => /^en/.test(x.languageCode)) || l[0]), translationLanguage: { languageCode: 'es', languageName: 'Español' } });
  } catch { /* si YouTube no deja, se ve sin subtítulos */ }
}
export const duracion = () => player?.getDuration?.() || 0;
export const ir = s => player?.seekTo?.(s, true);
export const velocidad = v => player?.setPlaybackRate?.(v);
export const sonar = s => { if (player) s ? (player.unMute(), player.setVolume(volumen)) : player.mute(); };
export const parar = () => { bucle(null); try { player?.stopVideo?.(); } catch {} pararAudio(); };
let bu; export function bucle(a, largo) { clearInterval(bu); if (a == null) return; bu = setInterval(() => { const t = player.getCurrentTime?.() || 0; if (t > a + largo || t < a - 1.5) player.seekTo(a, true); }, 150); }
// Arranca en un minuto al azar: carga, mira cuánto dura y salta lejos de placas y créditos
export async function ponerAlAzar(id, op = {}) { const ok = await poner(id, { ...op, desde: 25 }); if (!ok) return null; const d = duracion() || 120, s = Math.floor(d * (.16 + Math.random() * .46)) /* algunos cierran con una placa del canal desde el 65 % */; ir(s); await espera(500); return s; }

let au; export function pararAudio() { if (au) { au.pause(); au.src = ''; au = null; } }
export function cargarAudio(url) { pararAudio(); const a = au = new Audio(); a.preload = 'auto'; a.src = url; return new Promise(ok => { const t = setTimeout(() => ok(null), 8000); a.oncanplay = () => { clearTimeout(t); ok(a); }; a.onerror = () => { clearTimeout(t); ok(null); }; a.load(); }); }
export async function sonarAudio(a, desde = 0) { if (!a) return false; if (quieto) { sonaba = true; return true; } try { if (desde && isFinite(a.duration)) a.currentTime = Math.min(desde, Math.max(0, a.duration - 1)); await a.play(); return true; } catch { return false; } }
export const buscarMusica = q => buscarCanciones(q).catch(() => []);
