// Efectos y música sintetizados: no hay archivos de audio.
let ac, maestro, ruido, musica, volMus = .5, silencio = false;
export function activarSonido() { if (ac) { ac.resume(); return; } ac = new (window.AudioContext || window.webkitAudioContext)(); maestro = ac.createGain(); maestro.gain.value = silencio ? 0 : .5; maestro.connect(ac.destination); ruido = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
export const congelarSonido = si => { if (ac) si ? ac.suspend() : ac.resume(); };
export const silenciar = s => { silencio = s; if (maestro) maestro.gain.value = s ? 0 : .5; };
function n(f, t, d, tipo = 'triangle', v = .3, f2, sal = maestro) { const o = ac.createOscillator(), g = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(sal); o.start(t); o.stop(t + d + .02); }
function r(t, d, v, f, q = 1, tipo = 'bandpass', sal = maestro) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = ruido; b.type = tipo; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(b).connect(g).connect(sal); s.start(t, Math.random() * .5, d + .05); }
const S = {
  paso: (t, i = 0) => { n(330 * 2 ** ([0, 2, 4, 7, 9][i % 5] / 12 + (i / 25 | 0) * .5), t, .13, 'square', .09); r(t, .05, .25, 900); },
  cae: t => { n(160, t, .28, 'sine', .7, 50); r(t, .16, .4, 500); }, pum: t => { n(120, t, .45, 'sine', .9, 38); r(t, .3, .6, 300, .5); }, pop: t => n(500, t, .09, 'sine', .5, 1300),
  dado: (t, f = .5) => { r(t, .05, .9 * f, 2600, 3); n(240 + Math.random() * 130, t, .05, 'square', .13 * f); }, ding: t => { n(1046, t, .5, 'sine', .3); n(1568, t + .07, .6, 'sine', .25); },
  gana: t => [523, 659, 784, 1046, 784, 1046].forEach((f, i) => { n(f, t + i * .1, .22, 'square', .13); n(f / 2, t + i * .1, .22, 'triangle', .25); }), pierde: t => [392, 370, 349, 311].forEach((f, i) => n(f, t + i * .24, i === 3 ? .8 : .22, 'sawtooth', .12, f * .94)),
  castigo: t => { n(220, t, .5, 'sawtooth', .16, 90); n(207, t, .5, 'sawtooth', .16, 85); }, premio: t => [659, 880, 1174].forEach((f, i) => n(f, t + i * .07, .25, 'triangle', .3)),
  fiu: t => n(280, t, .7, 'sine', .25, 1500), tic: t => n(1500, t, .04, 'square', .08), clic: t => n(740, t, .05, 'square', .1, 500), claqueta: t => { r(t, .07, 1, 1800, 2); r(t, .13, .6, 700); }, telon: t => r(t, .9, .22, 420, .8), voto: t => n(620, t, .09, 'triangle', .3, 900),
  victoria: t => [[523, 0], [523, .15], [523, .3], [698, .45], [880, .9], [784, 1.1], [698, 1.3], [1046, 1.5]].forEach(([f, d]) => { n(f, t + d, .36, 'square', .13); n(f / 2, t + d, .36, 'sawtooth', .09); n(f * 1.26, t + d, .36, 'triangle', .13); }),
};
export function son(k, a) { if (ac && !silencio) S[k]?.(ac.currentTime + .005, a); }
// Bucle de "ambigú de cine": bajo caminante, chasquidos y un organito
export function musicaOn(on) {
  if (!ac || on === !!musica) return; if (!on) { clearInterval(musica.id); musica.g.gain.linearRampToValueAtTime(0, ac.currentTime + .5); musica = null; return; }
  const g = ac.createGain(); g.gain.value = 0; g.gain.linearRampToValueAtTime(volMus, ac.currentTime + 1.2); g.connect(maestro); const AC = [[0, 4, 7, 9], [9, 12, 16, 19], [2, 5, 9, 12], [7, 11, 14, 17]], mel = [12, null, 16, 19, null, 21, 19, 16, 14, null, 12, null, 16, null, 14, null]; let sig = ac.currentTime + .1, p = 0; const c = 60 / 126 / 2;
  const id = setInterval(() => { while (sig < ac.currentTime + .4) { const t = sig + (p % 2 ? c * .28 : 0), a = AC[(p >> 3) % 4], f = s => 130.8 * 2 ** (s / 12); if (p % 2 === 0) n(f(a[(p >> 1) % 4] - 12), t, .26, 'triangle', .34, null, g); if (p % 4 === 2) { r(t, .05, .3, 2300, 2, 'bandpass', g); for (const s of a.slice(1)) n(f(s), t, .09, 'square', .025, null, g); } r(t, .03, .06, 8000, 1, 'highpass', g); const m = mel[(p + (p >> 4) * 3) % 16]; if ((p >> 5) % 2 && m != null) n(f(m), t, .16, 'square', .045, null, g); sig += c; p++; } }, 90); musica = { id, g };
}
export const bajarMusica = b => { volMus = b ? .08 : .5; if (musica) musica.g.gain.linearRampToValueAtTime(volMus, ac.currentTime + .4); };
