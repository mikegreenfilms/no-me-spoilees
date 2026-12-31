// Deja el juego listo para publicar: un código más chico y compatible con navegadores viejos (teles y celulares de 2018 en adelante), y todo ya comprimido.
// Corre solo al hacer «npm install». Escribe en .listo/; si falta o quedó viejo, el servidor usa los archivos de public/ tal cual.
import fs from 'fs'; import path from 'path'; import zlib from 'zlib'; import { promisify } from 'util'; import { fileURLToPath } from 'url';
const AQUI = path.dirname(fileURLToPath(import.meta.url)), PUB = path.join(AQUI, 'public'), SAL = path.join(AQUI, '.listo'), br = promisify(zlib.brotliCompress), B = zlib.constants;
const META = ['chrome64', 'firefox69', 'safari13', 'ios13', 'edge79'];
const lista = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? lista(path.join(d, e.name)) : [path.join(d, e.name)]);
export const huella = () => { let h = 7; for (const f of [...lista(PUB), fileURLToPath(import.meta.url)].sort()) { const s = fs.statSync(f).size + path.relative(AQUI, f).split(path.sep).join('/'); let k = h; for (const c of /\.(js|css|html|json)$/.test(f) ? s + fs.readFileSync(f, 'latin1') : s) k = (k * 31 + c.charCodeAt(0)) | 0; h = k; } return String(h >>> 0); }; // cambia si cambia cualquier archivo

// Los navegadores sin clamp/min/max/dvh leen antes una versión simple de la misma regla
const parte = s => { const l = []; let n = 0, a = ''; for (const c of s) { if (c === '(') n++; if (c === ')') n--; if (c === ',' && !n) { l.push(a); a = ''; } else a += c; } return [...l, a]; };
let menor = false; // en las hojas de los celulares, clamp(a,b,c) se simplifica a su mínimo; en las de la tele, al valor que crece con la pantalla
function simple(v) { for (;;) { const m = /(^|[^\w-])(clamp|min|max)\(/.exec(v); if (!m) return v.replace(/(\d)d(vh|vw)\b/g, '$1$2'); const i = m.index + m[0].length; let n = 1, k = i; while (n && k < v.length) { if (v[k] === '(') n++; if (v[k] === ')') n--; k++; } const p = parte(v.slice(i, k - 1)), e = m[2] === 'clamp' ? p[menor ? 0 : 1] : m[2] === 'max' ? p[0] : p.find(x => /v[wh]/.test(x)) || p[0]; v = v.slice(0, m.index) + m[1] + (/[-+*/]/.test(e.trim().slice(1)) && !/^\w+\(/.test(e.trim()) ? `calc(${e.trim()})` : e.trim()) + v.slice(k); } }
const variables = css => { const l = []; css = css.replace(/([{;])(--[\w-]+):([^;{}]*(?:clamp|min|max)\([^;{}]*)(?=[;}])/g, (t, a, p, v) => { l.push(`${p}:${v}`); return `${a}${p}:${simple(v)}`; }); return l.length ? `${css}@supports(width:max(1px,2px)){:root{${l.join(';')}}}` : css; }; // una variable no admite dos versiones seguidas
const lados = css => css.replace(/([{;])inset:([^;{}!]+)(?=[;}])/g, (t, a, v) => { const l = []; let n = 0, k = ''; for (const c of v.trim() + ' ') { if (c === '(') n++; if (c === ')') n--; if (c === ' ' && !n) { if (k) l.push(k); k = ''; } else k += c; } const [A, B = A, C = A, D = B] = l; return `${a}top:${A};right:${B};bottom:${C};left:${D}`; });
export const paraViejos = css => variables(lados(css)).replace(/([{;])((?!--)[\w-]+):([^;{}]*(?:clamp\(|min\(|max\(|\ddv[hw])[^;{}]*)(?=[;}])/g, (t, a, p, v) => { const s = simple(v); return s === v || /minmax\(/.test(v) && !/(^|[^n])(clamp|min|max)\(|dv[hw]/.test(v.replace(/minmax\(/g, 'mm(')) ? t : `${a}${p}:${s};${p}:${v}`; });

export async function compila() {
  const t0 = Date.now(), { build, stop } = await import('esbuild'); fs.rmSync(SAL, { recursive: true, force: true });
  const V = path.join(PUB, 'vendor/three'), tres = { name: 'tres', setup(b) { b.onResolve({ filter: /^three($|\/addons\/)/ }, a => ({ path: a.path === 'three' ? path.join(V, 'three.module.js') : path.join(V, a.path.slice(6)) })); } };
  const { metafile: { outputs: O } } = await build({ metafile: true, absWorkingDir: AQUI, entryPoints: ['pantalla', 'celular', 'personaje'].map(f => path.join(PUB, 'js', f + '.js')), outdir: path.join(SAL, 'js'), bundle: true, splitting: true, format: 'esm', minify: true, target: META, supported: { destructuring: true }, logLimit: 5, plugins: [tres], chunkNames: 'p-[hash]', legalComments: 'none', charset: 'utf8', logLevel: 'error' });
  await build({ entryPoints: ['estilo', 'pantalla', 'cel', 'personaje'].map(f => path.join(PUB, f + '.css')), outdir: SAL, minify: true, target: META, logLevel: 'error', charset: 'utf8' });
  for (const f of fs.readdirSync(SAL)) if (f.endsWith('.css')) { menor = f !== 'pantalla.css'; fs.writeFileSync(path.join(SAL, f), paraViejos(fs.readFileSync(path.join(SAL, f), 'utf8'))); }
  stop?.();
  for (const [h, js] of [['index', 'pantalla'], ['cel', 'celular'], ['personaje', 'personaje']]) { // la página ya sabe qué pedazos va a necesitar y los pide todos juntos
    const ya = new Set(), junta = k => { for (const i of O[k].imports) if (i.kind === 'import-statement' && !ya.has(i.path)) { ya.add(i.path); junta(i.path); } }; junta(`.listo/js/${js}.js`);
    fs.writeFileSync(path.join(SAL, h + '.html'), fs.readFileSync(path.join(PUB, h + '.html'), 'utf8').replace(/<script type="importmap">.*?<\/script>/s, [...ya].map(p => `<link rel="modulepreload" href="${path.basename(path.dirname(p))}/${path.basename(p)}">`).join('')));
  }
  const pesados = [...lista(SAL).map(f => [f, path.relative(SAL, f)]), ...lista(path.join(PUB, 'assets')).filter(f => /\.(glb|json|hdr)$/.test(f)).map(f => [f, path.relative(PUB, f)])];
  await Promise.all(pesados.map(async ([f, r]) => { const b = fs.readFileSync(f), s = path.join(SAL, r); fs.mkdirSync(path.dirname(s), { recursive: true }); fs.writeFileSync(s + '.br', await br(b, { params: { [B.BROTLI_PARAM_QUALITY]: 10, [B.BROTLI_PARAM_SIZE_HINT]: b.length } })); fs.writeFileSync(s + '.gz', zlib.gzipSync(b, { level: 9 })); }));
  fs.writeFileSync(path.join(SAL, 'huella'), huella()); console.log(`Juego compilado en ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) compila().catch(e => { console.warn('No se pudo compilar; el juego funciona igual con el código original:', e.message); fs.rmSync(SAL, { recursive: true, force: true }); });
