// Conexión. Dos modos con la misma interfaz: servidor (celulares de verdad) o local (celular simulado en un iframe).
export class RedPantalla { // lado de la tele
  constructor({ alSala, alMsg, alConecta, alDesconecta, alEstado }) { Object.assign(this, { alSala, alMsg, alConecta, alDesconecta, alEstado }); }
  servidor() {
    let g = {}; try { g = JSON.parse(sessionStorage.getItem('sala') || '{}'); } catch {}
    const abre = () => {
      const w = this.ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host);
      w.onopen = () => { w.send(JSON.stringify({ t: 'crear', codigo: g.codigo, clave: g.clave })); this.alEstado?.(true); };
      w.onmessage = e => { const m = JSON.parse(e.data); if (m.t === 'sala') { g = m; this.codigo = m.codigo; try { sessionStorage.setItem('sala', JSON.stringify(m)); } catch {} this.alSala(m.codigo); } else if (m.t === 'msg') this.alMsg(m.de, m.m); else if (m.t === 'conecta') this.alConecta(m.de); else if (m.t === 'desconecta') this.alDesconecta(m.de); };
      w.onclose = () => { if (this.fin) return; this.alEstado?.(false); setTimeout(abre, 1500); };
    }; abre(); setInterval(() => this.ws.readyState === 1 && this.ws.send('{"t":"vivo"}'), 4 * 60e3);
  }
  local(marco, id = 'yo') { // el "celular" vive en un iframe de esta misma página
    this.marco = marco; this.idLocal = id; addEventListener('message', e => { if (e.source !== marco.contentWindow || e.data?.nms !== 1) return; if (e.data.m.t === 'unir') this.alConecta(id); else this.alMsg(id, e.data.m.m); });
  }
  cerrar() { this.fin = true; try { ['sala', 'partida', 'nms-cod'].forEach(k => sessionStorage.removeItem(k)); } catch {} if (this.vivo) this.manda('*', { t: 'cerrada' }); else if (this.ws?.readyState === 1) this.ws.send('{"t":"cerrar"}'); } // la sala deja de existir
  enlinea(SalaTV) { this.vivo = new SalaTV(this); return this.vivo.abrir(); } // sin servidor propio
  manda(a, m) { if (this.vivo) return this.vivo.manda(a, m); if (this.marco) { if (a === '*' || a === this.idLocal) this.marco.contentWindow?.postMessage({ nms: 1, m }, '*'); return; } if (this.ws?.readyState === 1) this.ws.send(JSON.stringify({ a, m })); }
}
export function redCelular({ codigo, id, alMsg, alEstado, local, puente }) { // lado del celular
  if (puente) { const p = m => parent.postMessage({ nms: 1, m }, '*'); redCelular.oye?.(); const f = e => { if (e.source !== parent || e.data?.nms !== 1) return; const m = e.data.m; if (m.t === 'dentro') alEstado(true); else if (m.t === 'error') alEstado(false, m.e, true); else if (m.t === 'sinpantalla') alEstado(false, 'La pantalla se desconectó. Esperando que vuelva…'); else alMsg(m); }; addEventListener('message', f); redCelular.oye = () => removeEventListener('message', f); p({ t: 'unir', codigo, id }); return { manda: m => p({ t: 'x', m }) }; }
  if (local) { addEventListener('message', e => { if (e.source === parent && e.data?.nms === 1) alMsg(e.data.m); }); const manda = m => parent.postMessage({ nms: 1, m: { t: 'x', m } }, '*'); parent.postMessage({ nms: 1, m: { t: 'unir' } }, '*'); setTimeout(() => alEstado(true)); return { manda }; }
  let w, cola = [], fin = false, estuve = false, vueltas = 0; const abre = () => {
    w = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host);
    w.onopen = () => w.send(JSON.stringify({ t: 'unir', codigo, id }));
    w.onmessage = e => { const m = JSON.parse(e.data); if (m.t === 'dentro') { estuve = true; vueltas = 0; alEstado(true); cola.splice(0).forEach(x => w.send(x)); } else if (m.t === 'cerrada') { fin = true; w.close(); alMsg(m); } else if (m.t === 'error' && estuve && vueltas++ < 25) { w.close(); } else if (m.t === 'error') { fin = true; alEstado(false, m.e, true); w.close(); } else if (m.t === 'sinpantalla') alEstado(false, 'La pantalla se desconectó. Esperando que vuelva…'); else alMsg(m); };
    w.onclose = () => { if (!fin) { alEstado(false); setTimeout(abre, 1200); } };
  }; abre(); document.addEventListener('visibilitychange', () => { if (!document.hidden && !fin && w.readyState > 1) abre(); });
  return { manda: m => { const s = JSON.stringify({ t: 'x', m }); w.readyState === 1 ? w.send(s) : cola.push(s); }, cerrar() { fin = true; w.close(); } };
}
