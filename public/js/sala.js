// Salas sin servidor propio, para la versión en línea: tele y celulares se hablan por el canal en vivo de la página.
// Cada uno publica su estado: lo que tiene para decir y hasta dónde leyó. Un mensaje queda publicado hasta que el otro confirma, así que no se pierde.
const LETRAS = 'bcdfghjklmnpqrstvwxz', al = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => LETRAS[b % 20]).join('');
const TOPE = 3700, mide = o => new Blob([JSON.stringify(o)]).size + 1; // el canal admite 4 KB por participante
async function abrirCanalVivo() { const r = window.claude?.use ? await Promise.race([window.claude.use('room'), new Promise(ok => setTimeout(() => ok(null), 25000))]).catch(() => null) : null; if (!r) throw new Error('sin sala'); return r; }
class Buzon { // mensajes numerados para un destinatario
  constructor() { this.q = []; this.n = 0; this.ult = 0; }
  pon(m) { if (m.t === 'vista') this.q = this.q.filter(x => x[1].t !== 'vista'); this.q.push([++this.n, m]); } // de las vistas solo importa la última
  confirma(a) { const l = this.q.length; if (Number.isFinite(a)) this.q = this.q.filter(m => m[0] > a); return l !== this.q.length; }
  lee(q, f) { let hubo = false; for (const m of Array.isArray(q) ? q : []) if (Array.isArray(m) && m[0] > this.ult) { this.ult = m[0]; hubo = true; try { f(m[1]); } catch (e) { console.error(e); } } return hubo; }
}

export class SalaTV {
  constructor(h) { this.h = h; this.cel = new Map(); this.vuelta = 0; }
  async abrir() {
    const r = this.r = await abrirCanalVivo(); let c = null; try { c = sessionStorage.getItem('nms-cod'); } catch {} if (!/^[b-z]{4}$/.test(c || '')) c = al(4); try { sessionStorage.setItem('nms-cod', c); } catch {}
    this.cod = c; await r.presence({ rol: 'tv', sala: c }); this.h.alSala(c.toUpperCase());
    r.onPeers(({ peers }) => this.mira(peers), () => this.h.alEstado?.(false)); r.onConnection(ok => { clearTimeout(this.tc); if (ok) { if (this.caida) this.h.alEstado?.(true); this.caida = false; } else this.tc = setTimeout(() => { this.caida = true; this.h.alEstado?.(false); }, 4000); }, () => {});
  }
  mira(peers) {
    const hay = new Set(); let cambio = false;
    for (const { presence: x } of peers) {
      if (x.rol !== 'cel' || x.sala !== this.cod || !/^[a-z]{8}$/.test(x.ses) || typeof x.id !== 'string' || !x.id || x.id.length > 40) continue; hay.add(x.ses); let y = this.cel.get(x.ses);
      if (!y) { if (this.cel.size >= 12) continue; for (const [k, v] of this.cel) if (v.id === x.id) { clearTimeout(v.t); this.cel.delete(k); } y = { id: x.id, b: new Buzon() }; this.cel.set(x.ses, y); y.b.pon({ t: 'dentro' }); this.h.alConecta(x.id); cambio = true; }
      if (y.t) { clearTimeout(y.t); y.t = null; } if (y.b.confirma(x.ack)) cambio = true; if (y.b.lee(x.q, m => this.h.alMsg(x.id, m))) cambio = true;
    }
    for (const [k, y] of this.cel) if (!hay.has(k) && !y.t) y.t = setTimeout(() => { if (this.cel.get(k) !== y) return; this.cel.delete(k); this.h.alDesconecta(y.id); this.envia(); }, 3500); // tolera parpadeos de la conexión
    if (cambio) this.envia();
  }
  manda(a, m) { if (m.t === 'estado') { const { yo, ...d } = m; this.est = d; } else for (const y of this.cel.values()) if (a === '*' || y.id === a) y.b.pon(m); this.envia(); } // el marcador es igual para todos: va una sola vez
  envia() { if (this.va) return; this.va = true; queueMicrotask(() => { this.va = false; const L = [...this.cel], ack = {}, q = {}; for (const [k, y] of L) ack[k] = y.b.ult; let tam = 90 + mide(ack) + mide(this.est || 0); this.vuelta++; // si no entra todo, rota a quién le toca primero
    for (let i = 0; i < L.length; i++) { const [k, y] = L[(i + this.vuelta) % L.length]; for (const m of y.b.q) { const t = mide(m) + (q[k] ? 0 : 14); if (tam + t > TOPE) break; tam += t; (q[k] ||= []).push(m); } } this.r.presence({ ack, q, est: this.est || null }).catch(e => console.warn('canal', e?.message || e)); }); }
}

// En el celular la página de afuera sostiene la conexión y se la pasa al mando, que vive en un iframe.
export function puenteCelular(marco) {
  let S = null; const a = m => marco.contentWindow?.postMessage({ nms: 1, m }, '*');
  addEventListener('message', async e => {
    if (e.source !== marco.contentWindow || e.data?.nms !== 1) return; const m = e.data.m; if (m.t !== 'unir') { if (S?.b && m.t === 'x') { S.b.pon(m.m); S.envia(); } return; }
    S?.fin(); const cod = String(m.codigo || '').toLowerCase(); if (!/^[a-z]{4}$/.test(cod)) return a({ t: 'error', e: 'El código son 4 letras.' }); const s = S = { fin() { this.muerto = true; this.baja?.(); clearTimeout(this.reloj); clearTimeout(this.nom); if (this.ses) r?.presence({ rol: null, sala: null, ses: null, q: null }).catch(() => {}); } }; let r;
    try { r = await abrirCanalVivo(); } catch { return !s.muerto && a({ t: 'error', e: 'Para entrar, abrí este link con tu cuenta de Claude iniciada. Si el juego es de otra persona, tiene que invitarte desde Compartir.' }); } if (s.muerto) return;
    const id = String(m.id), nueva = () => { s.ses = al(8); s.b = new Buzon(); s.est = ''; s.envia(); };
    s.envia = () => { const q = []; let tam = 160; for (const x of s.b.q) { tam += mide(x); if (tam > TOPE) break; q.push(x); } r.presence({ rol: 'cel', sala: cod, id, ses: s.ses, ack: s.b.ult, q }).catch(e => console.warn('canal', e?.message || e)); };
    s.reloj = setTimeout(() => { if (!s.tv) { s.fin(); S = null; a({ t: 'error', e: 'No existe esa sala. Fijate el código en la pantalla.' }); } }, 14000);
    s.baja = r.onPeers(({ peers }) => {
      const p = peers.find(p => p.presence.rol === 'tv' && p.presence.sala === cod); if (!p) { if (s.tv && !s.nom) s.nom = setTimeout(() => { s.tv = null; a({ t: 'sinpantalla' }); }, 3500); return; } clearTimeout(s.nom); s.nom = null; clearTimeout(s.reloj);
      if (s.tv !== p.peer) { s.tv = p.peer; nueva(); try { location.hash = 'sala-' + cod; } catch {} return; } const t = p.presence; if (!t.ack || !(s.ses in t.ack)) return; const c = s.b.confirma(t.ack[s.ses]), l = s.b.lee(t.q?.[s.ses], a), j = t.est ? JSON.stringify(t.est) : ''; if (j && j !== s.est) { s.est = j; a({ ...t.est, yo: id }); } if (c || l) s.envia();
    }, () => a({ t: 'error', e: 'Se cortó el acceso a la sala. Volvé a entrar.' }));
  });
}
