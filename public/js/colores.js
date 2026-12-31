// Se Destiñó en el Lavarropas: personajes y objetos con un color inconfundible, al que el juego se lo borra.
// Las imágenes no están en el proyecto: se piden en el momento a Wikipedia y Wikimedia Commons.
export const PALETA = { rojo: [0, '#e5322d'], naranja: [24, '#ff8a1f'], amarillo: [50, '#ffd21f'], verde: [115, '#35ae49'], turquesa: [176, '#1fc0b4'], celeste: [200, '#62c6f7'], azul: [225, '#2b50d6'], violeta: [272, '#8b45d8'], rosa: [330, '#ff7fbf'], marrón: [25, '#8a5530'] };
// cuánto se abre cada color a los costados del suyo (en grados): lo que cae adentro se destiñe
const RANGO = { rojo: [-22, 17], naranja: [-19, 19], amarillo: [-17, 18], verde: [-48, 45], turquesa: [-26, 22], celeste: [-25, 28], azul: [-32, 32], violeta: [-35, 34], rosa: [-38, 26] };
// colores que se confunden entre sí: no salen juntos entre las cuatro opciones
const PARECIDO = { rojo: ['naranja', 'marrón'], naranja: ['rojo', 'amarillo', 'marrón'], amarillo: ['naranja'], verde: ['turquesa'], turquesa: ['verde', 'celeste', 'azul'], celeste: ['turquesa', 'azul'], azul: ['celeste', 'turquesa'], violeta: [], rosa: [], marrón: ['rojo', 'naranja'] };
export function opciones(color, mezcla) { const no = new Set([color, ...PARECIDO[color], 'marrón']), l = []; for (const c of mezcla(Object.keys(PALETA))) if (l.length < 3 && !no.has(c)) l.push(c); return mezcla([color, ...l]); }

const rampa = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// Devuelve { gris, color, parte }: dos lienzos iguales salvo por el color borrado, y qué porción de la figura se destiñó
export function destiñe(img, color, ajuste = '') {
  const [centro, ancho, piso] = ajuste.split('/').map(x => x === '' ? NaN : +x), h0 = Number.isFinite(centro) ? centro : PALETA[color][0], [a0, b0] = Number.isFinite(ancho) ? [-ancho, ancho] : RANGO[color], smin = Number.isFinite(piso) ? piso / 100 : .2;
  const k = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight)), w = Math.round(img.naturalWidth * k), h = Math.round(img.naturalHeight * k), nuevo = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const C = nuevo(), x = C.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h); const D = x.getImageData(0, 0, w, h), d = D.data, N = w * h, m = new Float32Array(N); let fig = 0, sum = 0;
  for (let i = 0; i < N; i++) {
    const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2], al = d[i * 4 + 3]; if (al < 20) continue; const M = Math.max(r, g, b), c = M - Math.min(r, g, b); if (M < 242 || c > 12) fig++; if (c < 6) continue;
    let H = M === r ? ((g - b) / c) % 6 : M === g ? (b - r) / c + 2 : (r - g) / c + 4; H = H * 60; let q = ((H - h0) % 360 + 540) % 360 - 180; const S = c / M;
    m[i] = rampa(a0 - 9, a0, q) * (1 - rampa(b0, b0 + 9, q)) * rampa(smin * .55, smin, S) * rampa(14, 34, M); sum += m[i] > .5 ? 1 : 0;
  }
  // se ensancha un par de píxeles para que no quede un filo de color delatando la respuesta
  const R = Math.max(1, Math.round(Math.max(w, h) / 260)), p = new Float32Array(N), q = new Float32Array(N);
  for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { let v = 0; for (let e = -R; e <= R; e++) { const j = i + e; if (j >= 0 && j < w) v = Math.max(v, m[y * w + j]); } p[y * w + i] = v; }
  for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { let v = 0; for (let e = -R; e <= R; e++) { const j = y + e; if (j >= 0 && j < h) v = Math.max(v, p[j * w + i]); } q[y * w + i] = v; }
  const G = nuevo(), E = x.createImageData(w, h), g = E.data;
  for (let i = 0; i < N; i++) { const r = d[i * 4], v = d[i * 4 + 1], b = d[i * 4 + 2], l = r * .3 + v * .59 + b * .11, t = q[i]; let o = l; if (m[i] > .3) { const M = Math.max(r, v, b); o = l * .55 + (l * .5 + M * .5) * .45; } g[i * 4] = r + (o - r) * t; g[i * 4 + 1] = v + (o - v) * t; g[i * 4 + 2] = b + (o - b) * t; g[i * 4 + 3] = d[i * 4 + 3]; }
  G.getContext('2d').putImageData(E, 0, 0); return { color: C, gris: G, parte: sum / Math.max(1, fig) };
}
