// El locutor: habla por partes y avisa cuándo termina, así el juego lo espera en vez de taparlo.
import { pon, saca } from './tiempo.js';
const S = window.speechSynthesis, CLAVE = 'nms-voz'; let on = false, fin = null, suena;
try { on = localStorage.getItem(CLAVE) === '1'; } catch {}
export const hablaOn = () => on && !!S;
export function prender(si) { on = si; try { localStorage.setItem(CLAVE, si ? '1' : '0'); } catch {} if (!si) callar(); }
export function callar() { const f = fin; fin = null; try { S?.cancel(); } catch {} f?.(); }
const puntos = v => (/^es.(UY|AR)/i.test(v.lang) ? 4 : /^es.(419|MX|US|CL|CO|PE)/i.test(v.lang) ? 2 : 0) + (/natural|google|online/i.test(v.name) ? 3 : 0); // la voz más rioplatense y menos robótica que tenga el equipo
const voz = () => S.getVoices().filter(v => /^es/i.test(v.lang)).sort((a, b) => puntos(b) - puntos(a))[0] || null; try { S?.getVoices(); } catch {} // el primer pedido solo despierta la lista
// t: un texto o una lista. al(i): avisa qué parte está diciendo (-1 al terminar). Cumple con true si llegó a decir todo
export function decir(t, al) {
  callar(); const P = [].concat(t).filter(Boolean); if (!on || !S || !P.length || document.body.classList.contains('cortando')) return Promise.resolve(false);
  return new Promise(ok => {
    let i = -1, h; const cierra = r => { saca(h); if (fin === corta) fin = null; al?.(-1); ok(r); }, corta = () => cierra(false); fin = corta;
    const sigue = () => {
      saca(h); if (fin !== corta) return; if (++i >= P.length) return cierra(true); const k = i, u = suena = new SpeechSynthesisUtterance(P[i]); let empezo = false; al?.(i); // «suena» la mantiene viva: hay navegadores que la descartan y nunca avisan que terminó
      const va = () => { if (fin === corta && k === i) sigue(); }; u.voice = voz(); u.lang = u.voice?.lang || 'es'; u.rate = 1.08; u.onend = va; u.onstart = () => { empezo = true; };
      u.onerror = () => { if (fin === corta && k === i) cierra(false); }; h = pon(() => { if (fin !== corta || k !== i) return; if (!empezo) return callar(); h = pon(va, 1000 + P[k].length * 130); }, 4000); S.speak(u); // por si la voz nunca arranca o no avisa
    }; try { S.resume(); } catch {} sigue();
  });
}
