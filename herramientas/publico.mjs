// Abre un túnel https temporal para que los celulares entren desde cualquier red (y con micrófono).
import { spawn } from 'child_process';
const s = spawn(process.execPath, ['server.js'], { stdio: 'inherit' }), w = process.platform === 'win32';
const t = spawn(w ? 'npx.cmd' : 'npx', ['--yes', 'cloudflared@latest', 'tunnel', '--url', 'http://localhost:' + (process.env.PORT || 3000)], { shell: w });
const mira = d => { const m = /https:\/\/[\w-]+\.trycloudflare\.com/.exec(d); if (m && !mira.ok) { mira.ok = 1; console.log(`\n  🌍  Abrí ESTA dirección en la tele o compu:  ${m[0]}\n      El QR que aparezca ya sirve para cualquier celular, con wifi o datos.\n`); } };
t.stdout.on('data', mira); t.stderr.on('data', mira); t.on('exit', c => !mira.ok && console.log(`\n  No se pudo abrir el túnel (código ${c}). Igual podés jugar en la misma wifi con http://localhost:${process.env.PORT || 3000}\n`));
const fin = () => { s.kill(); t.kill(); process.exit(); }; process.on('SIGINT', fin); process.on('SIGTERM', fin);
