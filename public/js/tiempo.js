// Reloj del juego: todos los tiempos pasan por acá, así una pausa congela la partida entera y después sigue donde estaba.
const real = window.setTimeout.bind(window), quita = window.clearTimeout.bind(window), L = new Map(); let n = 0, desde = 0, perdido = 0;
export const ahora = () => (desde || Date.now()) - perdido;
const arma = (id, x) => { x.t0 = Date.now(); x.h = real(() => { L.delete(id); x.f(); }, x.ms); };
export function pon(f, ms = 0) { const id = ++n, x = { f, ms }; L.set(id, x); if (!desde) arma(id, x); return id; }
export function saca(id) { const x = L.get(id); if (x) { quita(x.h); L.delete(id); } }
export function congela(si) {
  if (si === !!desde) return; if (si) { desde = Date.now(); for (const x of L.values()) if (x.h) { quita(x.h); x.h = 0; x.ms = Math.max(0, x.ms - (desde - x.t0)); } }
  else { perdido += Date.now() - desde; desde = 0; for (const [id, x] of L) arma(id, x); }
}
