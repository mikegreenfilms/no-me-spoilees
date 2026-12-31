// Lo que les falta a los navegadores de las teles y celulares de hace unos años. En uno actual no hace nada.
const pon = (o, k, f) => { if (o && !o[k]) Object.defineProperty(o, k, { value: f, writable: true, configurable: true }); };
for (const C of [Array, String, Object.getPrototypeOf(Int8Array)]) pon(C.prototype, 'at', function (i) { i = Math.trunc(i) || 0; if (i < 0) i += this.length; return this[i]; });
pon(Array.prototype, 'flat', function (n = 1) { return this.reduce((l, x) => l.concat(Array.isArray(x) && n > 0 ? x.flat(n - 1) : [x]), []); });
pon(Array.prototype, 'flatMap', function (f, t) { return this.map(f, t).flat(); });
pon(Object, 'fromEntries', l => { const o = {}; for (const [k, v] of l) o[k] = v; return o; });
pon(Object, 'hasOwn', (o, k) => Object.prototype.hasOwnProperty.call(o, k));
pon(Promise, 'allSettled', l => Promise.all([...l].map(p => Promise.resolve(p).then(value => ({ status: 'fulfilled', value }), reason => ({ status: 'rejected', reason })))));
pon(String.prototype, 'replaceAll', function (a, b) { return a instanceof RegExp ? this.replace(a, b) : this.split(a).join(b); });
if (!window.globalThis) window.globalThis = window;
if (!window.structuredClone) window.structuredClone = o => JSON.parse(JSON.stringify(o));
if (window.AbortSignal && !AbortSignal.timeout) AbortSignal.timeout = ms => { const c = new AbortController(); setTimeout(() => c.abort(), ms); return c.signal; };
if (!window.WeakRef) window.WeakRef = class { constructor(o) { this.o = o; } deref() { return this.o; } };
if (!window.FinalizationRegistry) window.FinalizationRegistry = class { register() {} unregister() {} };
if (!window.queueMicrotask) window.queueMicrotask = f => Promise.resolve().then(f);
for (const C of [window.Path2D, window.CanvasRenderingContext2D, window.OffscreenCanvasRenderingContext2D]) if (C) pon(C.prototype, 'roundRect', function (x, y, w, h, r = 0) { r = Math.min(Math.abs(w) / 2, Math.abs(h) / 2, Array.isArray(r) ? r[0] : r); this.moveTo(x + r, y); this.lineTo(x + w - r, y); this.arc(x + w - r, y + r, r, -Math.PI / 2, 0); this.lineTo(x + w, y + h - r); this.arc(x + w - r, y + h - r, r, 0, Math.PI / 2); this.lineTo(x + r, y + h); this.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI); this.lineTo(x, y + r); this.arc(x + r, y + r, r, Math.PI, Math.PI * 1.5); this.closePath(); });
if (window.Element) { pon(Element.prototype, 'replaceChildren', function (...l) { this.innerHTML = ''; this.append(...l); }); pon(Element.prototype, 'setPointerCapture', () => {}); pon(Element.prototype, 'animate', () => ({ cancel() {}, pause() {}, play() {}, finished: Promise.resolve() })); }
if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) { const P = window.HTMLDialogElement?.prototype || HTMLElement.prototype; document.documentElement.classList.add('sindialogo'); pon(P, 'showModal', function () { this.setAttribute('open', ''); }); pon(P, 'close', function () { this.removeAttribute('open'); this.dispatchEvent(new Event('close')); }); if (!('open' in P)) Object.defineProperty(P, 'open', { get() { return this.hasAttribute('open'); }, set(v) { this.toggleAttribute('open', v); }, configurable: true }); }
if (!window.ResizeObserver) window.ResizeObserver = class { constructor(f) { this.f = f; this.l = []; } observe(e) { this.l.push(e); const g = () => { const k = this.l.map(x => x.clientWidth + 'x' + x.clientHeight).join(); if (k !== this.k) { this.k = k; this.f([]); } }; g(); this.t ||= setInterval(g, 400); } disconnect() { clearInterval(this.t); } unobserve() {} };
// separación entre elementos en fila: antes de 2021 no existía
{ const d = document.createElement('div'); d.style.cssText = 'display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden'; d.append(document.createElement('div'), document.createElement('div')); document.documentElement.append(d); if (d.scrollHeight !== 1) document.documentElement.classList.add('singap'); d.remove(); }
if (!window.CSS || !CSS.supports('aspect-ratio', '1')) document.documentElement.classList.add('sinaspecto'); // proporciones fijas: antes de 2021 no existían
// el borde de las letras por detrás del relleno: Chrome recién lo hace desde la versión 123; antes, el borde se come el texto
{ const v = +(/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent) || [])[1]; if (v && v < 123) document.documentElement.classList.add('sinborde'); }
export {};
