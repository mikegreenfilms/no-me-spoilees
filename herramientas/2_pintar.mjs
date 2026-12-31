// Pinta la lámina del tablero en Chrome y la guarda como webp/png
import http from 'http'; import fs from 'fs'; import path from 'path'; import {createRequire} from 'module';
const req=createRequire(process.env.NM||import.meta.url); const {chromium}=req('playwright-core');
const raiz=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const tipos={js:'text/javascript',html:'text/html',json:'application/json',woff2:'font/woff2'};
const s=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u=='/pintor.html'?raiz+'/herramientas/pintor.html':raiz+'/public'+u;try{r.setHeader('content-type',tipos[f.split('.').pop()]||'application/octet-stream');r.end(fs.readFileSync(f))}catch{r.statusCode=404;r.end()}}).listen(8099);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));
const sal=process.argv[2]||'/tmp';
for(const [q,n] of [['?hoja','hoja'],['','tablero']]){await p.goto('http://localhost:8099/pintor.html'+q);await p.waitForFunction(()=>document.title=='ok',null,{timeout:120000});
 const d=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/png'));fs.writeFileSync(`${sal}/${n}.png`,Buffer.from(d.split(',')[1],'base64'));
 if(n=='tablero'){const w=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/webp',.9));fs.writeFileSync(raiz+'/public/assets/tablero.webp',Buffer.from(w.split(',')[1],'base64'));const m=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=2048;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(document.querySelector('canvas'),0,0,2048,2048);return c.toDataURL('image/webp',.9)});fs.writeFileSync(raiz+'/public/assets/tablero-m.webp',Buffer.from(m.split(',')[1],'base64'))}}
await b.close();s.close();
